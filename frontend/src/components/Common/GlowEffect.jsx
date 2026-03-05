function GlowEffect({ children, color = 'blue' }) {
    const glowColors = {
        blue: 'shadow-blue-500/50',
        purple: 'shadow-purple-500/50',
        pink: 'shadow-pink-500/50',
        green: 'shadow-green-500/50',
    };

    return (
        <div className={`relative group`}>
            <div className={`absolute -inset-0.5 bg-gradient-to-r from-${color}-600 to-${color}-400 rounded-lg blur opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-200`} />
            <div className="relative">
                {children}
            </div>
        </div>
    );
}

export default GlowEffect;
