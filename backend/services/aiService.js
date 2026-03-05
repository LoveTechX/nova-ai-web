import axios from 'axios';
import {
    addMessageToConversation,
    createConversation,
    getConversationById,
    getConversationMessages
} from './conversationService.js';

/**
 * AI Service - Handles communication with various AI providers
 */

const AI_PROVIDERS = {
    openai: {
        apiUrl: 'https://api.openai.com/v1/chat/completions',
        defaultModel: 'gpt-4-turbo-preview',
        formatRequest: (message, conversationHistory, model) => ({
            model: model || 'gpt-4-turbo-preview',
            messages: [
                ...conversationHistory,
                { role: 'user', content: message }
            ],
            temperature: 0.7,
            max_tokens: 2000
        }),
        getHeaders: () => ({
            'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
            'Content-Type': 'application/json'
        }),
        parseResponse: (data) => ({
            message: data.choices[0].message.content,
            model: data.model,
            usage: data.usage
        })
    },
    anthropic: {
        apiUrl: 'https://api.anthropic.com/v1/messages',
        defaultModel: 'claude-3-sonnet-20240229',
        formatRequest: (message, conversationHistory, model) => ({
            model: model || 'claude-3-sonnet-20240229',
            messages: [
                ...conversationHistory,
                { role: 'user', content: message }
            ],
            max_tokens: 2000
        }),
        getHeaders: () => ({
            'x-api-key': process.env.ANTHROPIC_API_KEY,
            'anthropic-version': '2023-06-01',
            'Content-Type': 'application/json'
        }),
        parseResponse: (data) => ({
            message: data.content[0].text,
            model: data.model,
            usage: data.usage
        })
    },
    google: {
        apiUrl: 'https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent',
        defaultModel: 'gemini-pro',
        formatRequest: (message, conversationHistory, model) => ({
            contents: [
                ...conversationHistory.map(msg => ({
                    role: msg.role === 'assistant' ? 'model' : 'user',
                    parts: [{ text: msg.content }]
                })),
                {
                    role: 'user',
                    parts: [{ text: message }]
                }
            ]
        }),
        getHeaders: () => ({
            'Content-Type': 'application/json'
        }),
        getApiUrl: () => `${AI_PROVIDERS.google.apiUrl}?key=${process.env.GOOGLE_AI_API_KEY}`,
        parseResponse: (data) => ({
            message: data.candidates[0].content.parts[0].text,
            model: 'gemini-pro',
            usage: data.usageMetadata
        })
    }
};

function delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

class StreamCancelledError extends Error {
    constructor(message = 'Stream cancelled') {
        super(message);
        this.name = 'StreamCancelledError';
        this.code = 'STREAM_CANCELLED';
    }
}

function isCancelledError(error) {
    return error?.code === 'STREAM_CANCELLED' || error?.name === 'AbortError' || error?.name === 'CanceledError';
}

function throwIfAborted(abortSignal) {
    if (abortSignal?.aborted) {
        throw new StreamCancelledError();
    }
}

/**
 * Send a chat message to the AI provider
 */
export async function sendChatMessage({ message, conversationId, provider, model, userId }) {
    try {
        const selectedProvider = provider || process.env.DEFAULT_AI_PROVIDER || 'openai';
        const aiProvider = AI_PROVIDERS[selectedProvider];

        if (!aiProvider) {
            throw new Error(`Unsupported AI provider: ${selectedProvider}`);
        }

        const activeConversationId = await resolveConversationId({
            conversationId,
            firstMessage: message,
            userId
        });

        // Get conversation history from database
        const conversationHistory = await getConversationHistory({
            conversationId: activeConversationId,
            userId
        });

        const requestBody = aiProvider.formatRequest(message, conversationHistory, model);
        const headers = aiProvider.getHeaders();
        const apiUrl = aiProvider.getApiUrl ? aiProvider.getApiUrl() : aiProvider.apiUrl;

        const response = await axios.post(apiUrl, requestBody, { headers });
        const parsedResponse = aiProvider.parseResponse(response.data);

        // Save both user and assistant messages.
        await saveMessageToConversation({
            conversationId: activeConversationId,
            userId,
            messageData: {
                role: 'user',
                content: message
            }
        });
        await saveMessageToConversation({
            conversationId: activeConversationId,
            userId,
            messageData: {
                role: 'assistant',
                content: parsedResponse.message
            }
        });

        return {
            message: parsedResponse.message,
            conversationId: activeConversationId,
            model: parsedResponse.model,
            provider: selectedProvider,
            usage: parsedResponse.usage,
            timestamp: new Date().toISOString()
        };
    } catch (error) {
        console.error('AI Service Error:', error.response?.data || error.message);
        throw new Error(error.response?.data?.error?.message || error.message || 'AI service error');
    }
}

/**
 * Stream chat message (placeholder for SSE implementation)
 */
export async function streamChatMessage({ message, conversationId, provider, model, userId, abortSignal, onChunk, onComplete, onCancelled, onError }) {
    try {
        throwIfAborted(abortSignal);

        const selectedProvider = provider || process.env.DEFAULT_AI_PROVIDER || 'openai';
        const aiProvider = AI_PROVIDERS[selectedProvider];

        if (!aiProvider) {
            throw new Error(`Unsupported AI provider: ${selectedProvider}`);
        }

        const activeConversationId = await resolveConversationId({
            conversationId,
            firstMessage: message,
            userId
        });

        const conversationHistory = await getConversationHistory({
            conversationId: activeConversationId,
            userId
        });

        let fullText = '';
        let chunkIndex = 0;
        const effectiveModel = model || aiProvider.defaultModel;

        if (selectedProvider === 'openai') {
            const requestBody = {
                ...aiProvider.formatRequest(message, conversationHistory, model),
                stream: true
            };
            const response = await axios.post(aiProvider.apiUrl, requestBody, {
                headers: aiProvider.getHeaders(),
                responseType: 'stream',
                signal: abortSignal
            });

            if (abortSignal) {
                abortSignal.addEventListener('abort', () => {
                    response.data.destroy(new StreamCancelledError());
                }, { once: true });
            }

            let streamBuffer = '';
            for await (const rawChunk of response.data) {
                throwIfAborted(abortSignal);

                streamBuffer += rawChunk.toString('utf8');
                const parts = streamBuffer.split('\n');
                streamBuffer = parts.pop() || '';

                const lines = parts.filter((line) => line.startsWith('data: '));
                for (const line of lines) {
                    const payload = line.replace('data: ', '').trim();
                    if (!payload || payload === '[DONE]') {
                        continue;
                    }

                    let parsed;
                    try {
                        parsed = JSON.parse(payload);
                    } catch {
                        continue;
                    }

                    const token = parsed.choices?.[0]?.delta?.content;
                    if (typeof token === 'string' && token.length > 0) {
                        fullText += token;
                        onChunk({
                            content: token,
                            index: chunkIndex++
                        });
                    }
                }
            }
        } else if (selectedProvider === 'anthropic') {
            const requestBody = {
                ...aiProvider.formatRequest(message, conversationHistory, model),
                stream: true
            };
            const response = await axios.post(aiProvider.apiUrl, requestBody, {
                headers: aiProvider.getHeaders(),
                responseType: 'stream',
                signal: abortSignal
            });

            if (abortSignal) {
                abortSignal.addEventListener('abort', () => {
                    response.data.destroy(new StreamCancelledError());
                }, { once: true });
            }

            let streamBuffer = '';
            for await (const rawChunk of response.data) {
                throwIfAborted(abortSignal);

                streamBuffer += rawChunk.toString('utf8');
                const parts = streamBuffer.split('\n');
                streamBuffer = parts.pop() || '';

                const lines = parts.filter((line) => line.startsWith('data: '));
                for (const line of lines) {
                    const payload = line.replace('data: ', '').trim();
                    if (!payload) {
                        continue;
                    }

                    let parsed;
                    try {
                        parsed = JSON.parse(payload);
                    } catch {
                        continue;
                    }

                    const token = parsed.delta?.text || parsed.content_block?.text || '';
                    if (typeof token === 'string' && token.length > 0) {
                        fullText += token;
                        onChunk({
                            content: token,
                            index: chunkIndex++
                        });
                    }
                }
            }
        } else {
            // Google: fallback to full response then emit tokenized chunks.
            const requestBody = aiProvider.formatRequest(message, conversationHistory, model);
            const apiUrl = aiProvider.getApiUrl ? aiProvider.getApiUrl() : aiProvider.apiUrl;
            const response = await axios.post(apiUrl, requestBody, {
                headers: aiProvider.getHeaders(),
                signal: abortSignal
            });
            const parsed = aiProvider.parseResponse(response.data);
            const tokens = parsed.message.split(/(\s+)/).filter(Boolean);

            for (const token of tokens) {
                throwIfAborted(abortSignal);

                fullText += token;
                onChunk({
                    content: token,
                    index: chunkIndex++
                });
                await delay(20);
            }
        }

        throwIfAborted(abortSignal);

        await saveMessageToConversation({
            conversationId: activeConversationId,
            userId,
            messageData: {
                role: 'user',
                content: message
            }
        });

        await saveMessageToConversation({
            conversationId: activeConversationId,
            userId,
            messageData: {
                role: 'assistant',
                content: fullText
            }
        });

        onComplete({
            message: fullText,
            conversationId: activeConversationId,
            provider: selectedProvider,
            model: effectiveModel,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        if (isCancelledError(error)) {
            onCancelled?.();
            return;
        }

        onError(error);
    }
}

/**
 * Get conversation history for prompt context.
 */
async function getConversationHistory({ conversationId, userId }) {
    if (!conversationId) {
        return [];
    }

    const messages = await getConversationMessages({ conversationId, userId });
    return messages.map((message) => ({
        role: message.role,
        content: message.content
    }));
}

/**
 * Save message to conversation.
 */
async function saveMessageToConversation({ conversationId, userId, messageData }) {
    if (!conversationId) {
        throw new Error('conversationId is required to save message');
    }

    await addMessageToConversation({ conversationId, userId, message: messageData });
}

async function resolveConversationId({ conversationId, firstMessage, userId }) {
    if (conversationId) {
        const existingConversation = await getConversationById({
            conversationId,
            userId
        });
        if (existingConversation) {
            return conversationId;
        }
    }

    const title = firstMessage.trim().slice(0, 60) || 'New Conversation';
    const createdConversation = await createConversation({ userId, title });
    return createdConversation.id;
}
