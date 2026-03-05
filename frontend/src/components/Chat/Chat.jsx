import { useChat } from '../../context/ChatContext';
import ChatHeader from './ChatHeader';
import MessageList from './MessageList';
import InputArea from './InputArea';
import ChatEmptyState from './ChatEmptyState';

function Chat({ provider, model, onProviderChange, onModelChange }) {
    const { messages, sendMessage, cancelStreaming, isLoading, isStreaming, currentConversation } = useChat();

    const handleSendMessage = async (message) => {
        await sendMessage(message, { provider, model });
    };

    return (
        <div className="flex flex-col h-full">
            <ChatHeader
                provider={provider}
                model={model}
                onProviderChange={onProviderChange}
                onModelChange={onModelChange}
            />

            {messages.length === 0 ? (
                <ChatEmptyState />
            ) : (
                <MessageList messages={messages} showTypingIndicator={isStreaming} />
            )}

            <InputArea
                onSendMessage={handleSendMessage}
                onStopGenerating={cancelStreaming}
                isLoading={isLoading}
                isStreaming={isStreaming}
                disabled={!currentConversation}
            />
        </div>
    );
}

export default Chat;
