function ChatEmptyState() {
    return (
        <div className="flex-1 flex items-center justify-center p-8">
            <div className="text-center max-w-md">
                <div className="text-6xl mb-4">💬</div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    Start a New Conversation
                </h3>
                <p className="text-gray-500 dark:text-gray-400">
                    Ask me anything! I'm here to help with your questions and tasks.
                </p>
                <div className="mt-8 grid grid-cols-1 gap-3">
                    <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded-lg text-left">
                        <p className="text-sm text-gray-700 dark:text-gray-300">
                            💡 "Explain quantum computing in simple terms"
                        </p>
                    </div>
                    <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded-lg text-left">
                        <p className="text-sm text-gray-700 dark:text-gray-300">
                            🚀 "Help me write a product description"
                        </p>
                    </div>
                    <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded-lg text-left">
                        <p className="text-sm text-gray-700 dark:text-gray-300">
                            📊 "Analyze this data and find trends"
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ChatEmptyState;
