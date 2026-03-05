import { createContext, useContext, useState, useCallback, useRef } from 'react';
import { chatApi, conversationsApi } from '../utils/api';

const ChatContext = createContext();

export function ChatProvider({ children }) {
    const [conversations, setConversations] = useState([]);
    const [currentConversation, setCurrentConversation] = useState(null);
    const [messages, setMessages] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isStreaming, setIsStreaming] = useState(false);
    const [error, setError] = useState(null);
    const streamAbortControllerRef = useRef(null);

    const isAbortError = (err) => err?.name === 'AbortError' || err?.name === 'CanceledError';

    const cancelStreaming = useCallback(() => {
        if (streamAbortControllerRef.current) {
            streamAbortControllerRef.current.abort();
            streamAbortControllerRef.current = null;
        }
    }, []);

    // Fetch all conversations
    const fetchConversations = useCallback(async () => {
        try {
            setIsLoading(true);
            const response = await conversationsApi.getAll();
            setConversations(response.data.conversations);
            setError(null);
        } catch (err) {
            setError(err.message);
            console.error('Error fetching conversations:', err);
        } finally {
            setIsLoading(false);
        }
    }, []);

    // Create new conversation
    const createConversation = useCallback(async ({ title, model, provider }) => {
        try {
            setIsLoading(true);
            const response = await conversationsApi.create({ title, model, provider });
            const newConversation = response.data;
            setConversations(prev => [newConversation, ...prev]);
            setCurrentConversation(newConversation);
            setMessages([]);
            setError(null);
            return newConversation;
        } catch (err) {
            setError(err.message);
            console.error('Error creating conversation:', err);
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    // Select conversation
    const selectConversation = useCallback(async (conversationId) => {
        try {
            setIsLoading(true);
            const response = await conversationsApi.getById(conversationId);
            const conversation = response.data;
            setCurrentConversation(conversation);
            setMessages(conversation.messages || []);
            setError(null);
        } catch (err) {
            setError(err.message);
            console.error('Error selecting conversation:', err);
        } finally {
            setIsLoading(false);
        }
    }, []);

    // Send message
    const sendMessage = useCallback(async (message, options = {}) => {
        if (!message.trim()) return;

        try {
            setIsLoading(true);
            setIsStreaming(true);
            setError(null);

            // Add user message optimistically
            const userMessage = {
                id: Date.now().toString(),
                role: 'user',
                content: message,
                timestamp: new Date().toISOString()
            };
            const assistantMessageId = `${Date.now()}-assistant`;
            const assistantMessage = {
                id: assistantMessageId,
                role: 'assistant',
                content: '',
                timestamp: new Date().toISOString(),
                metadata: {
                    model: options.model,
                    provider: options.provider,
                    streaming: true
                }
            };

            setMessages(prev => [...prev, userMessage, assistantMessage]);

            const abortController = new AbortController();
            streamAbortControllerRef.current = abortController;

            await chatApi.streamMessage({
                message,
                conversationId: currentConversation?.id,
                provider: options.provider,
                model: options.model,
                signal: abortController.signal,
                onChunk: (chunk) => {
                    setMessages((prev) => prev.map((msg) => {
                        if (msg.id !== assistantMessageId) {
                            return msg;
                        }

                        return {
                            ...msg,
                            content: msg.content + (chunk.content || '')
                        };
                    }));
                },
                onComplete: (data) => {
                    setMessages((prev) => prev.map((msg) => {
                        if (msg.id !== assistantMessageId) {
                            return msg;
                        }

                        return {
                            ...msg,
                            content: data.message,
                            timestamp: data.timestamp || msg.timestamp,
                            metadata: {
                                model: data.model,
                                provider: data.provider,
                                streaming: false
                            }
                        };
                    }));

                    if (!currentConversation?.id && data.conversationId) {
                        setCurrentConversation((prev) => ({
                            ...(prev || {}),
                            id: data.conversationId,
                            title: message.slice(0, 60) || 'New Conversation'
                        }));
                        fetchConversations();
                    }

                    streamAbortControllerRef.current = null;
                },
                onError: () => { }
            });

        } catch (err) {
            if (isAbortError(err)) {
                setMessages((prev) => prev.map((msg) => {
                    if (msg.id !== assistantMessageId) {
                        return msg;
                    }

                    return {
                        ...msg,
                        metadata: {
                            ...(msg.metadata || {}),
                            streaming: false,
                            cancelled: true
                        }
                    };
                }));
                return;
            }

            setError(err.message);
            console.error('Error sending message:', err);
            // Remove optimistic user + assistant messages on error
            setMessages(prev => prev.slice(0, -2));
            throw err;
        } finally {
            streamAbortControllerRef.current = null;
            setIsStreaming(false);
            setIsLoading(false);
        }
    }, [currentConversation, fetchConversations]);

    // Delete conversation
    const deleteConversation = useCallback(async (conversationId) => {
        try {
            await conversationsApi.delete(conversationId);
            setConversations(prev => prev.filter(c => c.id !== conversationId));
            if (currentConversation?.id === conversationId) {
                setCurrentConversation(null);
                setMessages([]);
            }
            setError(null);
        } catch (err) {
            setError(err.message);
            console.error('Error deleting conversation:', err);
            throw err;
        }
    }, [currentConversation]);

    const value = {
        conversations,
        currentConversation,
        messages,
        isLoading,
        isStreaming,
        error,
        fetchConversations,
        createConversation,
        selectConversation,
        sendMessage,
        cancelStreaming,
        deleteConversation
    };

    return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function useChat() {
    const context = useContext(ChatContext);
    if (!context) {
        throw new Error('useChat must be used within ChatProvider');
    }
    return context;
}
