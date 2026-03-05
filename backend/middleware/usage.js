import prisma from '../lib/prisma.js';

const FREE_DAILY_MESSAGE_LIMIT = Number.parseInt(process.env.FREE_DAILY_MESSAGE_LIMIT || '20', 10);

class UsageLimitError extends Error {
    constructor(message = 'Daily AI limit reached') {
        super(message);
        this.name = 'UsageLimitError';
        this.code = 'USAGE_LIMIT_REACHED';
    }
}

function getTodayUtcDate() {
    const now = new Date();
    return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
}

export async function checkUsageLimit(req, res, next) {
    if (!req.userId) {
        return res.status(401).json({
            success: false,
            error: {
                message: 'Authentication required',
                code: 'UNAUTHORIZED'
            }
        });
    }

    try {
        // Get user plan
        const user = await prisma.user.findUnique({
            where: { id: req.userId }
        });

        // Pro users bypass limits
        if (user?.plan === 'pro') {
            return next();
        }

        const today = getTodayUtcDate();

        await prisma.$transaction(async (tx) => {
            const existingUsage = await tx.usage.findUnique({
                where: {
                    userId_date: {
                        userId: req.userId,
                        date: today
                    }
                }
            });

            if (existingUsage && existingUsage.requestCount >= FREE_DAILY_MESSAGE_LIMIT) {
                throw new UsageLimitError();
            }

            await tx.usage.upsert({
                where: {
                    userId_date: {
                        userId: req.userId,
                        date: today
                    }
                },
                create: {
                    userId: req.userId,
                    date: today,
                    requestCount: 1
                },
                update: {
                    requestCount: {
                        increment: 1
                    }
                }
            });
        });

        return next();
    } catch (error) {
        if (error instanceof UsageLimitError || error?.code === 'USAGE_LIMIT_REACHED') {
            return res.status(429).json({ error: 'Daily AI limit reached' });
        }

        console.error('Usage limit check error:', error);
        return res.status(500).json({
            success: false,
            error: {
                message: 'Failed to validate usage limit',
                code: 'USAGE_LIMIT_CHECK_FAILED'
            }
        });
    }
}
