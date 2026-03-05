import { AI_PROVIDERS } from '../../utils/constants';

function ChatHeader({ provider, model, onProviderChange, onModelChange }) {
    const currentProvider = AI_PROVIDERS[provider];

    return (
        <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-4">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                        Chat
                    </h2>
                </div>

                <div className="flex items-center gap-3">
                    {/* Provider Selector */}
                    <select
                        value={provider}
                        onChange={(e) => {
                            onProviderChange(e.target.value);
                            onModelChange(AI_PROVIDERS[e.target.value].defaultModel);
                        }}
                        className="px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                    >
                        {Object.entries(AI_PROVIDERS).map(([key, value]) => (
                            <option key={key} value={key}>
                                {value.name}
                            </option>
                        ))}
                    </select>

                    {/* Model Selector */}
                    <select
                        value={model}
                        onChange={(e) => onModelChange(e.target.value)}
                        className="px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                    >
                        {currentProvider.models.map((m) => (
                            <option key={m.id} value={m.id}>
                                {m.name}
                            </option>
                        ))}
                    </select>
                </div>
            </div>
        </div>
    );
}

export default ChatHeader;
