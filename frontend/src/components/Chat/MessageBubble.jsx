import { formatDate } from '../../utils/format';

function MessageBubble({ message }) {
    const isUser = message.role === 'user';

    return (
        <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-3xl ${isUser ? 'ml-12' : 'mr-12'}`}>
                <div
                    className={`rounded-lg p-4 ${isUser
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white'
                        }`}
                >
                    <div className="whitespace-pre-wrap break-words">
                        {message.content}
                    </div>
                    {message.metadata?.model && !isUser && (
                        <div className="mt-2 text-xs opacity-70">
                            Model: {message.metadata.model}
                        </div>
                    )}
                </div>
                <div className={`mt-1 text-xs text-gray-500 dark:text-gray-400 ${isUser ? 'text-right' : 'text-left'}`}>
                    {formatDate(message.timestamp)}
                </div>
            </div>
        </div>
    );
}

export default MessageBubble;
