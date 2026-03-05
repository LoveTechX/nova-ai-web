import { useChat } from '../../context/ChatContext';
import SidebarItem from './SidebarItem';

function ChatList() {
    const { conversations, currentConversation, selectConversation } = useChat();

    return (
        <div className="flex-1 overflow-y-auto p-2">
            {conversations.length === 0 ? (
                <div className="text-center text-gray-500 dark:text-gray-400 text-sm py-8">
                    No conversations yet
                </div>
            ) : (
                <div className="space-y-1">
                    {conversations.map((conversation) => (
                        <SidebarItem
                            key={conversation.id}
                            conversation={conversation}
                            isActive={currentConversation?.id === conversation.id}
                            onClick={() => selectConversation(conversation.id)}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default ChatList;
