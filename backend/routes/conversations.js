import express from 'express';
import {
    createConversation,
    getConversations,
    getConversationById,
    deleteConversation,
    updateConversation
} from '../services/conversationService.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticate);

/**
 * GET /api/conversations
 * Get all conversations
 */
router.get('/', async (req, res) => {
    try {
        const { limit = 50, offset = 0 } = req.query;
        const conversations = await getConversations({
            userId: req.userId,
            limit: parseInt(limit),
            offset: parseInt(offset)
        });

        res.status(200).json({
            success: true,
            data: conversations
        });
    } catch (error) {
        console.error('Get conversations error:', error);
        res.status(500).json({
            success: false,
            error: {
                message: error.message || 'Failed to retrieve conversations',
                code: 'GET_CONVERSATIONS_ERROR'
            }
        });
    }
});

/**
 * POST /api/conversations
 * Create a new conversation
 */
router.post('/', async (req, res) => {
    try {
        const { title, model, provider } = req.body;
        const conversation = await createConversation({
            userId: req.userId,
            title,
            model,
            provider
        });

        res.status(201).json({
            success: true,
            data: conversation
        });
    } catch (error) {
        console.error('Create conversation error:', error);
        res.status(500).json({
            success: false,
            error: {
                message: error.message || 'Failed to create conversation',
                code: 'CREATE_CONVERSATION_ERROR'
            }
        });
    }
});

/**
 * GET /api/conversations/:id
 * Get a specific conversation by ID
 */
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const conversation = await getConversationById({
            conversationId: id,
            userId: req.userId
        });

        if (!conversation) {
            return res.status(404).json({
                success: false,
                error: {
                    message: 'Conversation not found',
                    code: 'CONVERSATION_NOT_FOUND'
                }
            });
        }

        res.status(200).json({
            success: true,
            data: conversation
        });
    } catch (error) {
        console.error('Get conversation error:', error);
        res.status(500).json({
            success: false,
            error: {
                message: error.message || 'Failed to retrieve conversation',
                code: 'GET_CONVERSATION_ERROR'
            }
        });
    }
});

/**
 * PUT /api/conversations/:id
 * Update a conversation
 */
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;
        const conversation = await updateConversation({
            conversationId: id,
            userId: req.userId,
            updates
        });

        if (!conversation) {
            return res.status(404).json({
                success: false,
                error: {
                    message: 'Conversation not found',
                    code: 'CONVERSATION_NOT_FOUND'
                }
            });
        }

        res.status(200).json({
            success: true,
            data: conversation
        });
    } catch (error) {
        console.error('Update conversation error:', error);
        res.status(500).json({
            success: false,
            error: {
                message: error.message || 'Failed to update conversation',
                code: 'UPDATE_CONVERSATION_ERROR'
            }
        });
    }
});

/**
 * DELETE /api/conversations/:id
 * Delete a conversation
 */
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await deleteConversation({
            conversationId: id,
            userId: req.userId
        });

        if (!deleted) {
            return res.status(404).json({
                success: false,
                error: {
                    message: 'Conversation not found',
                    code: 'CONVERSATION_NOT_FOUND'
                }
            });
        }

        res.status(200).json({
            success: true,
            message: 'Conversation deleted successfully'
        });
    } catch (error) {
        console.error('Delete conversation error:', error);
        res.status(500).json({
            success: false,
            error: {
                message: error.message || 'Failed to delete conversation',
                code: 'DELETE_CONVERSATION_ERROR'
            }
        });
    }
});

export default router;
