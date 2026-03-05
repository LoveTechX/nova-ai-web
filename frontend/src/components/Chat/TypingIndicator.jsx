function TypingIndicator() {
    return (
        <div className="flex justify-start">
            <div className="max-w-3xl mr-12">
                <div className="rounded-lg p-4 bg-gray-100 dark:bg-gray-800">
                    <div className="flex gap-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default TypingIndicator;
