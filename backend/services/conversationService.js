import prisma from '../lib/prisma.js';

function normalizeConversationRecord(conversation) {
    const lastMessageAt = conversation.messages?.[conversation.messages.length - 1]?.createdAt;

    return {
        id: conversation.id,
        userId: conversation.userId,
        title: conversation.title,
        createdAt: conversation.createdAt.toISOString(),
        updatedAt: (lastMessageAt || conversation.createdAt).toISOString(),
        messages: (conversation.messages || []).map((message) => ({
            id: message.id,
            conversationId: message.conversationId,
            role: message.role,
            content: message.content,
            timestamp: message.createdAt.toISOString()
        }))
    };
}

/**
 * Create a new conversation
 */
export async function createConversation({ userId, title }) {
    const conversation = await prisma.conversation.create({
        data: {
            userId,
            title: title || 'New Conversation'
        },
        include: {
            messages: {
                orderBy: { createdAt: 'asc' }
            }
        }
    });

    return normalizeConversationRecord(conversation);
}

/**
 * Get all conversations
 */
export async function getConversations({ userId, limit = 50, offset = 0 }) {

    const [items, total] = await Promise.all([
        prisma.conversation.findMany({
            where: { userId },
            include: {
                messages: {
                    orderBy: { createdAt: 'asc' }
                }
            },
            orderBy: { createdAt: 'desc' },
            skip: offset,
            take: limit
        }),
        prisma.conversation.count({ where: { userId } })
    ]);

    return {
        conversations: items.map(normalizeConversationRecord),
        total,
        limit,
        offset
    };
}

/**
 * Get a conversation by ID
 */
export async function getConversationById({ conversationId, userId }) {
    const conversation = await prisma.conversation.findFirst({
        where: {
            id: conversationId,
            userId
        },
        include: {
            messages: {
                orderBy: { createdAt: 'asc' }
            }
        }
    });

    return conversation ? normalizeConversationRecord(conversation) : null;
}

/**
 * Update a conversation
 */
export async function updateConversation({ conversationId, userId, updates }) {
    const existing = await prisma.conversation.findFirst({
        where: {
            id: conversationId,
            userId
        }
    });

    if (!existing) {
        return null;
    }

    const updated = await prisma.conversation.update({
        where: { id: existing.id },
        data: {
            title: typeof updates.title === 'string' && updates.title.trim() ? updates.title.trim() : existing.title
        },
        include: {
            messages: {
                orderBy: { createdAt: 'asc' }
            }
        }
    });

    return normalizeConversationRecord(updated);
}

/**
 * Delete a conversation
 */
export async function deleteConversation({ conversationId, userId }) {
    const result = await prisma.conversation.deleteMany({
        where: {
            id: conversationId,
            userId
        }
    });
    return result.count > 0;
}

/**
 * Add a message to a conversation
 */
export async function addMessageToConversation({ conversationId, userId, message }) {
    const existing = await prisma.conversation.findFirst({
        where: {
            id: conversationId,
            userId
        }
    });

    if (!existing) {
        throw new Error('Conversation not found');
    }

    const created = await prisma.message.create({
        data: {
            conversationId,
            role: message.role,
            content: message.content
        }
    });

    return {
        id: created.id,
        conversationId: created.conversationId,
        role: created.role,
        content: created.content,
        timestamp: created.createdAt.toISOString()
    };
}

/**
 * Get conversation messages
 */
export async function getConversationMessages({ conversationId, userId }) {
    const existing = await prisma.conversation.findFirst({
        where: {
            id: conversationId,
            userId
        },
        select: { id: true }
    });

    if (!existing) {
        return [];
    }

    const messages = await prisma.message.findMany({
        where: { conversationId },
        orderBy: { createdAt: 'asc' }
    });

    return messages.map((message) => ({
        role: message.role,
        content: message.content,
        createdAt: message.createdAt.toISOString()
    }));
}
