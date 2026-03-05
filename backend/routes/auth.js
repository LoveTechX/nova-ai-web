import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import prisma from '../lib/prisma.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

function signToken(userId) {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        throw new Error('JWT_SECRET is not configured');
    }

    return jwt.sign(
        { sub: userId },
        secret,
        { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );
}

/**
 * POST /api/auth/register
 */
router.post('/register', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || typeof email !== 'string') {
            return res.status(400).json({
                success: false,
                error: { message: 'Email is required', code: 'INVALID_EMAIL' }
            });
        }

        if (!password || typeof password !== 'string' || password.length < 8) {
            return res.status(400).json({
                success: false,
                error: { message: 'Password must be at least 8 characters', code: 'INVALID_PASSWORD' }
            });
        }

        const normalizedEmail = email.trim().toLowerCase();
        const existing = await prisma.user.findUnique({ where: { email: normalizedEmail } });

        if (existing) {
            return res.status(409).json({
                success: false,
                error: { message: 'Email is already registered', code: 'EMAIL_IN_USE' }
            });
        }

        const passwordHash = await bcrypt.hash(password, 12);
        const user = await prisma.user.create({
            data: {
                email: normalizedEmail,
                passwordHash
            }
        });

        const token = signToken(user.id);

        return res.status(201).json({
            success: true,
            data: {
                token,
                user: {
                    id: user.id,
                    email: user.email,
                    createdAt: user.createdAt.toISOString()
                }
            }
        });
    } catch (error) {
        console.error('Register error:', error);
        return res.status(500).json({
            success: false,
            error: { message: 'Failed to register user', code: 'REGISTER_ERROR' }
        });
    }
});

/**
 * POST /api/auth/login
 */
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || typeof email !== 'string' || !password || typeof password !== 'string') {
            return res.status(400).json({
                success: false,
                error: { message: 'Email and password are required', code: 'INVALID_CREDENTIALS' }
            });
        }

        const normalizedEmail = email.trim().toLowerCase();
        const user = await prisma.user.findUnique({ where: { email: normalizedEmail } });

        if (!user) {
            return res.status(401).json({
                success: false,
                error: { message: 'Invalid email or password', code: 'AUTH_FAILED' }
            });
        }

        const passwordMatch = await bcrypt.compare(password, user.passwordHash);
        if (!passwordMatch) {
            return res.status(401).json({
                success: false,
                error: { message: 'Invalid email or password', code: 'AUTH_FAILED' }
            });
        }

        const token = signToken(user.id);

        return res.status(200).json({
            success: true,
            data: {
                token,
                user: {
                    id: user.id,
                    email: user.email,
                    createdAt: user.createdAt.toISOString()
                }
            }
        });
    } catch (error) {
        console.error('Login error:', error);
        return res.status(500).json({
            success: false,
            error: { message: 'Failed to log in', code: 'LOGIN_ERROR' }
        });
    }
});

/**
 * GET /api/auth/me
 */
router.get('/me', authenticate, async (req, res) => {
    try {
        const user = await prisma.user.findUnique({
            where: { id: req.userId },
            select: {
                id: true,
                email: true,
                createdAt: true
            }
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                error: { message: 'User not found', code: 'USER_NOT_FOUND' }
            });
        }

        return res.status(200).json({
            success: true,
            data: {
                id: user.id,
                email: user.email,
                createdAt: user.createdAt.toISOString()
            }
        });
    } catch (error) {
        console.error('Get current user error:', error);
        return res.status(500).json({
            success: false,
            error: { message: 'Failed to load profile', code: 'ME_ERROR' }
        });
    }
});

export default router;
