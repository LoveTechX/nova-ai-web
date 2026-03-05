import express from 'express';
import { sendChatMessage, streamChatMessage } from '../services/aiService.js';
import { validateChatRequest } from '../middleware/validation.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

/**
 * POST /api/chat
 * Send a message to the AI and get a response
 */
router.post('/', authenticate, validateChatRequest, async (req, res) => {
    try {
        const { message, conversationId, provider, model } = req.body;

        const response = await sendChatMessage({
            message,
            conversationId,
            provider,
            model,
            userId: req.userId
        });

        res.status(200).json({
            success: true,
            data: response
        });
    } catch (error) {
        console.error('Chat error:', error);
        res.status(500).json({
            success: false,
            error: {
                message: error.message || 'Failed to process chat message',
                code: error.code || 'CHAT_ERROR'
            }
        });
    }
});

/**
 * POST /api/chat/stream
 * Stream AI response token-by-token using SSE
 */
router.post('/stream', authenticate, validateChatRequest, async (req, res) => {
    try {
        const { message, conversationId, provider, model } = req.body;

        res.setHeader('Content-Type', 'text/event-stream');
        res.setHeader('Cache-Control', 'no-cache, no-transform');
        res.setHeader('Connection', 'keep-alive');
        res.setHeader('X-Accel-Buffering', 'no');
        res.flushHeaders?.();

        const sendEvent = (payload) => {
            res.write(`data: ${JSON.stringify(payload)}\n\n`);
        };

        await streamChatMessage({
            message,
            conversationId,
            provider,
            model,
            userId: req.userId,
            onChunk: (chunk) => sendEvent({ type: 'chunk', ...chunk }),
            onComplete: (fullResponse) => {
                sendEvent({ type: 'done', data: fullResponse });
                res.end();
            },
            onError: (streamError) => {
                sendEvent({ type: 'error', error: streamError.message || 'Streaming failed' });
                res.end();
            }
        });
    } catch (error) {
        console.error('Chat stream error:', error);
        if (res.headersSent) {
            res.write(`data: ${JSON.stringify({ type: 'error', error: error.message || 'Streaming failed' })}\n\n`);
            res.end();
            return;
        }

        res.status(500).json({
            success: false,
            error: {
                message: error.message || 'Failed to process streamed chat message',
                code: 'CHAT_STREAM_ERROR'
            }
        });
    }
});

export default router;
