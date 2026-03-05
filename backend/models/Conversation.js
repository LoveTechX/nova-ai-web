/**
 * Conversation Model
 * Defines the structure for conversation data
 */

export class Conversation {
    constructor(data = {}) {
        this.id = data.id || null;
        this.title = data.title || 'New Conversation';
        this.model = data.model || 'gpt-4-turbo-preview';
        this.provider = data.provider || 'openai';
        this.messages = data.messages || [];
        this.createdAt = data.createdAt || new Date().toISOString();
        this.updatedAt = data.updatedAt || new Date().toISOString();
        this.metadata = data.metadata || {};
    }

    /**
     * Validate conversation data
     */
    validate() {
        const errors = [];

        if (!this.title || typeof this.title !== 'string') {
            errors.push('Title must be a non-empty string');
        }

        if (!this.model || typeof this.model !== 'string') {
            errors.push('Model must be a non-empty string');
        }

        if (!this.provider || typeof this.provider !== 'string') {
            errors.push('Provider must be a non-empty string');
        }

        if (!Array.isArray(this.messages)) {
            errors.push('Messages must be an array');
        }

        return {
            isValid: errors.length === 0,
            errors
        };
    }

    /**
     * Convert to JSON
     */
    toJSON() {
        return {
            id: this.id,
            title: this.title,
            model: this.model,
            provider: this.provider,
            messages: this.messages,
            createdAt: this.createdAt,
            updatedAt: this.updatedAt,
            metadata: this.metadata
        };
    }
}

/**
 * Message Model
 */
export class Message {
    constructor(data = {}) {
        this.id = data.id || null;
        this.conversationId = data.conversationId || null;
        this.role = data.role || 'user'; // 'user' or 'assistant'
        this.content = data.content || '';
        this.timestamp = data.timestamp || new Date().toISOString();
        this.metadata = data.metadata || {};
    }

    /**
     * Validate message data
     */
    validate() {
        const errors = [];

        if (!['user', 'assistant', 'system'].includes(this.role)) {
            errors.push('Role must be "user", "assistant", or "system"');
        }

        if (!this.content || typeof this.content !== 'string') {
            errors.push('Content must be a non-empty string');
        }

        return {
            isValid: errors.length === 0,
            errors
        };
    }

    /**
     * Convert to JSON
     */
    toJSON() {
        return {
            id: this.id,
            conversationId: this.conversationId,
            role: this.role,
            content: this.content,
            timestamp: this.timestamp,
            metadata: this.metadata
        };
    }
}
