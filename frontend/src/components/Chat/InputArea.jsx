import { useState } from 'react';
import LoadingDots from '../Common/LoadingDots';

function InputArea({ onSendMessage, onStopGenerating, isLoading, isStreaming = false, disabled }) {
    const [message, setMessage] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!message.trim() || isLoading || disabled) return;

        onSendMessage(message);
        setMessage('');
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(e);
        }
    };

    return (
        <div className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 p-4">
            <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
                <div className="flex gap-2">
                    <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder={disabled ? 'Create a new conversation to start chatting...' : 'Type your message... (Shift+Enter for new line)'}
                        disabled={disabled || isLoading}
                        rows={1}
                        className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white disabled:opacity-50 disabled:cursor-not-allowed"
                        style={{ minHeight: '42px', maxHeight: '200px' }}
                    />
                    <button
                        type={isStreaming ? 'button' : 'submit'}
                        onClick={isStreaming ? onStopGenerating : undefined}
                        disabled={isStreaming ? false : (!message.trim() || isLoading || disabled)}
                        className={`px-6 py-2 text-white rounded-lg transition-colors font-semibold ${isStreaming
                                ? 'bg-red-600 hover:bg-red-700'
                                : 'bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed'
                            }`}
                    >
                        {isStreaming ? 'Stop generating' : (isLoading ? <LoadingDots /> : 'Send')}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default InputArea;
