import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

// Create axios instance with default config
const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 30000, // 30 seconds
});

// Request interceptor for adding auth tokens
apiClient.interceptors.request.use(
    (config) => {
        // Add auth token if available
        const token = localStorage.getItem('authToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Handle unauthorized access
            localStorage.removeItem('authToken');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

/**
 * Chat API
 */
export const chatApi = {
    /**
     * Send a message to the AI
     */
    sendMessage: async ({ message, conversationId, provider, model, stream = false }) => {
        try {
            const response = await apiClient.post('/api/chat', {
                message,
                conversationId,
                provider,
                model,
                stream
            });
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.error?.message || 'Failed to send message');
        }
    },

    /**
     * Stream a message (for future implementation)
     */
    streamMessage: async ({ message, conversationId, provider, model, signal, onChunk, onComplete, onError }) => {
        try {
            const token = localStorage.getItem('authToken');
            const response = await fetch(`${API_BASE_URL}/api/chat/stream`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
                },
                signal,
                body: JSON.stringify({
                    message,
                    conversationId,
                    provider,
                    model
                })
            });

            if (!response.ok) {
                throw new Error(`Stream request failed with status ${response.status}`);
            }

            if (!response.body) {
                throw new Error('Streaming is not supported by this browser');
            }

            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let buffer = '';

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;

                buffer += decoder.decode(value, { stream: true });
                const events = buffer.split('\n\n');
                buffer = events.pop() || '';

                for (const event of events) {
                    const lines = event.split('\n');
                    for (const line of lines) {
                        if (!line.startsWith('data: ')) {
                            continue;
                        }

                        const payload = line.slice(6).trim();
                        if (!payload) {
                            continue;
                        }

                        const data = JSON.parse(payload);
                        if (data.type === 'chunk') {
                            onChunk(data);
                        } else if (data.type === 'done') {
                            onComplete(data.data);
                        } else if (data.type === 'error') {
                            throw new Error(data.error || 'Streaming failed');
                        }
                    }
                }
            }
        } catch (error) {
            onError(error);
            throw error;
        }
    }
};

/**
 * Conversations API
 */
export const conversationsApi = {
    /**
     * Get all conversations
     */
    getAll: async (limit = 50, offset = 0) => {
        try {
            const response = await apiClient.get('/api/conversations', {
                params: { limit, offset }
            });
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.error?.message || 'Failed to fetch conversations');
        }
    },

    /**
     * Create a new conversation
     */
    create: async ({ title, model, provider }) => {
        try {
            const response = await apiClient.post('/api/conversations', {
                title,
                model,
                provider
            });
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.error?.message || 'Failed to create conversation');
        }
    },

    /**
     * Get a specific conversation
     */
    getById: async (id) => {
        try {
            const response = await apiClient.get(`/api/conversations/${id}`);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.error?.message || 'Failed to fetch conversation');
        }
    },

    /**
     * Update a conversation
     */
    update: async (id, updates) => {
        try {
            const response = await apiClient.put(`/api/conversations/${id}`, updates);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.error?.message || 'Failed to update conversation');
        }
    },

    /**
     * Delete a conversation
     */
    delete: async (id) => {
        try {
            const response = await apiClient.delete(`/api/conversations/${id}`);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.error?.message || 'Failed to delete conversation');
        }
    }
};

export default apiClient;
