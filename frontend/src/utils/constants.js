/**
 * AI Provider Models Configuration
 */
export const AI_PROVIDERS = {
    openai: {
        name: 'OpenAI',
        models: [
            { id: 'gpt-4-turbo-preview', name: 'GPT-4 Turbo', description: 'Most capable model' },
            { id: 'gpt-4', name: 'GPT-4', description: 'High intelligence' },
            { id: 'gpt-3.5-turbo', name: 'GPT-3.5 Turbo', description: 'Fast and efficient' },
        ],
        defaultModel: 'gpt-4-turbo-preview'
    },
    anthropic: {
        name: 'Anthropic',
        models: [
            { id: 'claude-3-opus-20240229', name: 'Claude 3 Opus', description: 'Most powerful' },
            { id: 'claude-3-sonnet-20240229', name: 'Claude 3 Sonnet', description: 'Balanced' },
            { id: 'claude-3-haiku-20240307', name: 'Claude 3 Haiku', description: 'Fast' },
        ],
        defaultModel: 'claude-3-sonnet-20240229'
    },
    google: {
        name: 'Google',
        models: [
            { id: 'gemini-pro', name: 'Gemini Pro', description: 'Powerful and versatile' },
        ],
        defaultModel: 'gemini-pro'
    }
};

export const DEFAULT_PROVIDER = 'openai';
export const MAX_MESSAGE_LENGTH = 10000;
export const API_TIMEOUT = 30000; // 30 seconds
