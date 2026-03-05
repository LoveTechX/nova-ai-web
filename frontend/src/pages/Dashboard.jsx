import { useChat } from '../context/ChatContext';
import { Link } from 'react-router-dom';

function Dashboard() {
    const { conversations } = useChat();

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-8">
            <div className="max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                        Dashboard
                    </h1>
                    <Link
                        to="/chat"
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        Go to Chat
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                            Total Conversations
                        </h3>
                        <p className="text-3xl font-bold text-blue-600">{conversations.length}</p>
                    </div>
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                            AI Providers
                        </h3>
                        <p className="text-3xl font-bold text-green-600">3</p>
                    </div>
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                            Status
                        </h3>
                        <p className="text-3xl font-bold text-purple-600">Active</p>
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
                    <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                            Recent Conversations
                        </h2>
                    </div>
                    <div className="divide-y divide-gray-200 dark:divide-gray-700">
                        {conversations.length === 0 ? (
                            <div className="p-6 text-center text-gray-500 dark:text-gray-400">
                                No conversations yet. Start chatting to see them here!
                            </div>
                        ) : (
                            conversations.slice(0, 10).map((conv) => (
                                <div key={conv.id} className="p-6 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                                        {conv.title}
                                    </h3>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                        {conv.provider} • {conv.model}
                                    </p>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
