import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Link } from 'react-router-dom';

function Settings() {
    const { theme, toggleTheme } = useTheme();
    const [apiKeys, setApiKeys] = useState({
        openai: '',
        anthropic: '',
        google: ''
    });

    const handleSaveApiKeys = (e) => {
        e.preventDefault();
        // TODO: Implement secure API key storage
        console.log('Saving API keys:', apiKeys);
        alert('API keys saved successfully! (This is a demo)');
    };

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-8">
            <div className="max-w-4xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                        Settings
                    </h1>
                    <Link
                        to="/chat"
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        Back to Chat
                    </Link>
                </div>

                <div className="space-y-6">
                    {/* Theme Settings */}
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                            Appearance
                        </h2>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-gray-900 dark:text-white">Theme</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Choose your preferred theme
                                </p>
                            </div>
                            <button
                                onClick={toggleTheme}
                                className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                            >
                                {theme === 'dark' ? '🌙 Dark' : '☀️ Light'}
                            </button>
                        </div>
                    </div>

                    {/* API Keys Settings */}
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                            API Keys
                        </h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
                            Note: In production, API keys should be managed on the backend. This is for demonstration only.
                        </p>
                        <form onSubmit={handleSaveApiKeys} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    OpenAI API Key
                                </label>
                                <input
                                    type="password"
                                    value={apiKeys.openai}
                                    onChange={(e) => setApiKeys({ ...apiKeys, openai: e.target.value })}
                                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                                    placeholder="sk-..."
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Anthropic API Key
                                </label>
                                <input
                                    type="password"
                                    value={apiKeys.anthropic}
                                    onChange={(e) => setApiKeys({ ...apiKeys, anthropic: e.target.value })}
                                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                                    placeholder="sk-ant-..."
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Google AI API Key
                                </label>
                                <input
                                    type="password"
                                    value={apiKeys.google}
                                    onChange={(e) => setApiKeys({ ...apiKeys, google: e.target.value })}
                                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                                    placeholder="AIza..."
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
                            >
                                Save API Keys
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Settings;
