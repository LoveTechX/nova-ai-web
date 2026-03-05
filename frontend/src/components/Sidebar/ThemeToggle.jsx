import { useTheme } from '../../context/ThemeContext';

function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            className="w-full px-3 py-2 text-sm text-left text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors flex items-center justify-between"
        >
            <span>Theme</span>
            <span>{theme === 'dark' ? '🌙' : '☀️'}</span>
        </button>
    );
}

export default ThemeToggle;
