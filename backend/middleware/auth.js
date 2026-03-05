/**
 * Authentication Middleware
 * JWT-based auth middleware
 */
import jwt from 'jsonwebtoken';

export function authenticate(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            success: false,
            error: {
                message: 'Authentication required',
                code: 'UNAUTHORIZED'
            }
        });
    }

    const [scheme, token] = authHeader.split(' ');
    if (scheme !== 'Bearer' || !token) {
        return res.status(401).json({
            success: false,
            error: {
                message: 'Invalid authorization header format',
                code: 'INVALID_AUTH_HEADER'
            }
        });
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
        return res.status(500).json({
            success: false,
            error: {
                message: 'JWT secret is not configured',
                code: 'JWT_CONFIG_ERROR'
            }
        });
    }

    try {
        const payload = jwt.verify(token, secret);
        req.userId = payload.sub;
        return next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            error: {
                message: 'Invalid or expired token',
                code: 'INVALID_TOKEN'
            }
        });
    }
}

export function authorize(roles = []) {
    return (req, res, next) => {
        // Placeholder for authorization logic
        // Check if user has required roles
        next();
    };
}
