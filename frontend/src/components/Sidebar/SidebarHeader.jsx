import Button from '../Common/Button';

function SidebarHeader({ onNewChat, onToggle }) {
    return (
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-3">
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                    Nova AI
                </h1>
                <button
                    onClick={onToggle}
                    className="md:hidden p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                >
                    ✕
                </button>
            </div>
            <Button
                onClick={onNewChat}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
            >
                + New Chat
            </Button>
        </div>
    );
}

export default SidebarHeader;
