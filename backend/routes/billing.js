import express from 'express';
import Stripe from 'stripe';
import { authenticate } from '../middleware/auth.js';
import prisma from '../lib/prisma.js';

const router = express.Router();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

// Stripe product IDs (these should be configured in Stripe dashboard)
const STRIPE_PRICE_IDS = {
    free: null, // Free plan has no price ID
    pro: process.env.STRIPE_PRICE_ID_PRO
};

/**
 * Create Checkout Session
 * POST /api/billing/create-checkout-session
 * Required body: { plan: 'pro' }
 */
router.post('/create-checkout-session', authenticate, async (req, res) => {
    try {
        const { plan } = req.body;

        if (!plan || !['pro'].includes(plan)) {
            return res.status(400).json({
                success: false,
                error: { message: 'Invalid plan', code: 'INVALID_PLAN' }
            });
        }

        const user = await prisma.user.findUnique({
            where: { id: req.userId }
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                error: { message: 'User not found', code: 'USER_NOT_FOUND' }
            });
        }

        // Get or create Stripe customer
        let stripeCustomerId = user.stripeCustomerId;
        if (!stripeCustomerId) {
            const customer = await stripe.customers.create({
                email: user.email,
                metadata: {
                    userId: user.id
                }
            });
            stripeCustomerId = customer.id;

            // Update user with Stripe customer ID
            await prisma.user.update({
                where: { id: user.id },
                data: { stripeCustomerId: customer.id }
            });
        }

        // Create checkout session
        const session = await stripe.checkout.sessions.create({
            customer: stripeCustomerId,
            mode: 'subscription',
            payment_method_types: ['card'],
            line_items: [
                {
                    price: STRIPE_PRICE_IDS[plan],
                    quantity: 1
                }
            ],
            success_url: `${process.env.FRONTEND_URL || 'http://localhost:5173'}/settings?payment=success`,
            cancel_url: `${process.env.FRONTEND_URL || 'http://localhost:5173'}/settings?payment=cancelled`,
            metadata: {
                userId: user.id,
                plan: plan
            }
        });

        return res.status(200).json({
            success: true,
            sessionId: session.id,
            url: session.url
        });
    } catch (error) {
        console.error('Checkout session error:', error);
        return res.status(500).json({
            success: false,
            error: {
                message: error.message || 'Failed to create checkout session',
                code: 'CHECKOUT_ERROR'
            }
        });
    }
});

/**
 * Webhook Handler for Stripe Events
 * POST /api/billing/webhook
 */
router.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
    const signature = req.headers['stripe-signature'];

    let event;
    try {
        event = stripe.webhooks.constructEvent(req.body, signature, webhookSecret);
    } catch (error) {
        console.error('Webhook signature verification error:', error);
        return res.status(400).json({
            success: false,
            error: { message: 'Invalid webhook signature', code: 'INVALID_SIGNATURE' }
        });
    }

    try {
        // Handle events
        switch (event.type) {
            case 'checkout.session.completed': {
                const session = event.data.object;

                if (session.mode === 'subscription' && session.metadata?.plan) {
                    const userId = session.metadata.userId;
                    const plan = session.metadata.plan;
                    const subscriptionId = session.subscription;

                    // Update user with pro plan and subscription ID
                    await prisma.user.update({
                        where: { id: userId },
                        data: {
                            plan: 'pro',
                            stripeSubscriptionId: subscriptionId
                        }
                    });

                    console.log(`User ${userId} upgraded to ${plan} plan`);
                }
                break;
            }

            case 'customer.subscription.updated': {
                const subscription = event.data.object;
                const customerId = subscription.customer;

                // Find user by Stripe customer ID
                const user = await prisma.user.findUnique({
                    where: { stripeCustomerId: customerId }
                });

                if (user) {
                    // Update subscription ID
                    await prisma.user.update({
                        where: { id: user.id },
                        data: { stripeSubscriptionId: subscription.id }
                    });

                    console.log(`Subscription ${subscription.id} updated for user ${user.id}`);
                }
                break;
            }

            case 'customer.subscription.deleted': {
                const subscription = event.data.object;
                const customerId = subscription.customer;

                // Find user by Stripe customer ID
                const user = await prisma.user.findUnique({
                    where: { stripeCustomerId: customerId }
                });

                if (user) {
                    // Downgrade to free plan
                    await prisma.user.update({
                        where: { id: user.id },
                        data: {
                            plan: 'free',
                            stripeSubscriptionId: null
                        }
                    });

                    console.log(`User ${user.id} downgraded to free plan`);
                }
                break;
            }

            case 'invoice.payment_failed': {
                const invoice = event.data.object;
                const customerId = invoice.customer;

                // Find user by Stripe customer ID
                const user = await prisma.user.findUnique({
                    where: { stripeCustomerId: customerId }
                });

                if (user) {
                    console.warn(`Payment failed for user ${user.id}. Invoice: ${invoice.id}`);
                    // You could optionally downgrade the user here or send a notification
                }
                break;
            }

            default:
                console.log(`Unhandled event type: ${event.type}`);
        }

        return res.status(200).json({ received: true });
    } catch (error) {
        console.error('Webhook processing error:', error);
        return res.status(500).json({
            success: false,
            error: {
                message: 'Failed to process webhook',
                code: 'WEBHOOK_ERROR'
            }
        });
    }
});

/**
 * Get current subscription status
 * GET /api/billing/subscription
 */
router.get('/subscription', authenticate, async (req, res) => {
    try {
        const user = await prisma.user.findUnique({
            where: { id: req.userId },
            select: {
                id: true,
                email: true,
                plan: true,
                stripeCustomerId: true,
                stripeSubscriptionId: true
            }
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                error: { message: 'User not found', code: 'USER_NOT_FOUND' }
            });
        }

        let subscriptionDetails = null;
        if (user.stripeSubscriptionId) {
            subscriptionDetails = await stripe.subscriptions.retrieve(
                user.stripeSubscriptionId
            );
        }

        return res.status(200).json({
            success: true,
            subscription: {
                plan: user.plan,
                stripeCustomerId: user.stripeCustomerId,
                subscriptionId: user.stripeSubscriptionId,
                details: subscriptionDetails
            }
        });
    } catch (error) {
        console.error('Subscription retrieval error:', error);
        return res.status(500).json({
            success: false,
            error: {
                message: 'Failed to retrieve subscription',
                code: 'SUBSCRIPTION_ERROR'
            }
        });
    }
});

export default router;
