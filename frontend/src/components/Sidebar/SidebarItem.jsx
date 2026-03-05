import { truncate, formatDate } from '../../utils/format';
import { useChat } from '../../context/ChatContext';

function SidebarItem({ conversation, isActive, onClick }) {
    const { deleteConversation } = useChat();

    const handleDelete = (e) => {
        e.stopPropagation();
        if (window.confirm('Are you sure you want to delete this conversation?')) {
            deleteConversation(conversation.id);
        }
    };

    return (
        <div
            onClick={onClick}
            className={`
        group relative p-3 rounded-lg cursor-pointer transition-colors
        ${isActive
                    ? 'bg-blue-100 dark:bg-blue-900/30'
                    : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                }
      `}
        >
            <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                    <h3 className={`
            text-sm font-medium truncate
            ${isActive
                            ? 'text-blue-900 dark:text-blue-100'
                            : 'text-gray-900 dark:text-white'
                        }
          `}>
                        {conversation.title}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        {formatDate(conversation.updatedAt)}
                    </p>
                </div>
                <button
                    onClick={handleDelete}
                    className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-opacity"
                    title="Delete conversation"
                >
                    🗑️
                </button>
            </div>
        </div>
    );
}

export default SidebarItem;
