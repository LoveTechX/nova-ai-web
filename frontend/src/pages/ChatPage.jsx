import { useEffect, useState } from 'react';
import { useChat } from '../context/ChatContext';
import Sidebar from '../components/Sidebar/Sidebar';
import Chat from '../components/Chat/Chat';
import { AI_PROVIDERS, DEFAULT_PROVIDER } from '../utils/constants';

function ChatPage() {
    const { fetchConversations, createConversation, currentConversation } = useChat();
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [selectedProvider, setSelectedProvider] = useState(DEFAULT_PROVIDER);
    const [selectedModel, setSelectedModel] = useState(
        AI_PROVIDERS[DEFAULT_PROVIDER].defaultModel
    );

    useEffect(() => {
        fetchConversations();
    }, [fetchConversations]);

    const handleNewChat = async () => {
        try {
            await createConversation({
                title: 'New Conversation',
                model: selectedModel,
                provider: selectedProvider
            });
        } catch (error) {
            console.error('Failed to create conversation:', error);
        }
    };

    return (
        <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
            <Sidebar
                isOpen={sidebarOpen}
                onToggle={() => setSidebarOpen(!sidebarOpen)}
                onNewChat={handleNewChat}
            />

            <div className="flex-1 flex flex-col overflow-hidden">
                <Chat
                    provider={selectedProvider}
                    model={selectedModel}
                    onProviderChange={setSelectedProvider}
                    onModelChange={setSelectedModel}
                />
            </div>
        </div>
    );
}

export default ChatPage;
