/**
 * Validation Middleware
 */

/**
 * Validate chat request
 */
export function validateChatRequest(req, res, next) {
    const { message } = req.body;

    if (!message || typeof message !== 'string' || message.trim().length === 0) {
        return res.status(400).json({
            success: false,
            error: {
                message: 'Message is required and must be a non-empty string',
                code: 'INVALID_MESSAGE'
            }
        });
    }

    if (message.length > 10000) {
        return res.status(400).json({
            success: false,
            error: {
                message: 'Message exceeds maximum length of 10000 characters',
                code: 'MESSAGE_TOO_LONG'
            }
        });
    }

    next();
}

/**
 * Validate API key presence
 */
export function validateApiKey(req, res, next) {
    const apiKey = req.headers['x-api-key'];

    if (!apiKey) {
        return res.status(401).json({
            success: false,
            error: {
                message: 'API key is required',
                code: 'MISSING_API_KEY'
            }
        });
    }

    // In production, validate against database
    // For now, just check if it exists
    next();
}

/**
 * Rate limiting middleware (basic implementation)
 */
const rateLimitMap = new Map();

export function rateLimit(maxRequests = 100, windowMs = 60000) {
    return (req, res, next) => {
        const clientId = req.ip || req.connection.remoteAddress;
        const now = Date.now();

        if (!rateLimitMap.has(clientId)) {
            rateLimitMap.set(clientId, { count: 1, resetTime: now + windowMs });
            return next();
        }

        const clientData = rateLimitMap.get(clientId);

        if (now > clientData.resetTime) {
            clientData.count = 1;
            clientData.resetTime = now + windowMs;
            return next();
        }

        if (clientData.count >= maxRequests) {
            return res.status(429).json({
                success: false,
                error: {
                    message: 'Too many requests. Please try again later.',
                    code: 'RATE_LIMIT_EXCEEDED',
                    retryAfter: Math.ceil((clientData.resetTime - now) / 1000)
                }
            });
        }

        clientData.count++;
        next();
    };
}
