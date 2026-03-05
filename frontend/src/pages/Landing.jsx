import { Link } from 'react-router-dom';

function Landing() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 flex items-center justify-center px-4">
            <div className="max-w-4xl mx-auto text-center text-white">
                <h1 className="text-6xl font-bold mb-6 animate-pulse-slow">
                    Nova AI
                </h1>
                <p className="text-2xl mb-8 text-blue-100">
                    Your Intelligent Chat Assistant
                </p>
                <p className="text-lg mb-12 text-blue-50 max-w-2xl mx-auto">
                    Experience the power of advanced AI with support for multiple providers including
                    OpenAI, Anthropic, and Google. Get started with intelligent conversations today.
                </p>
                <div className="flex gap-4 justify-center">
                    <Link
                        to="/signup"
                        className="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
                    >
                        Get Started
                    </Link>
                    <Link
                        to="/login"
                        className="px-8 py-3 bg-transparent border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-colors"
                    >
                        Sign In
                    </Link>
                </div>
                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="p-6 bg-white/10 backdrop-blur-sm rounded-lg">
                        <div className="text-4xl mb-4">🚀</div>
                        <h3 className="text-xl font-semibold mb-2">Multiple AI Providers</h3>
                        <p className="text-blue-50">Choose from OpenAI, Anthropic, or Google AI</p>
                    </div>
                    <div className="p-6 bg-white/10 backdrop-blur-sm rounded-lg">
                        <div className="text-4xl mb-4">💬</div>
                        <h3 className="text-xl font-semibold mb-2">Smart Conversations</h3>
                        <p className="text-blue-50">Context-aware chat with conversation history</p>
                    </div>
                    <div className="p-6 bg-white/10 backdrop-blur-sm rounded-lg">
                        <div className="text-4xl mb-4">⚡</div>
                        <h3 className="text-xl font-semibold mb-2">Fast & Secure</h3>
                        <p className="text-blue-50">Lightning-fast responses with secure API</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Landing;
