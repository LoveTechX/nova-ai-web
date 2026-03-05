import { Link } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

function SidebarFooter() {
    return (
        <div className="p-4 border-t border-gray-200 dark:border-gray-700 space-y-2">
            <ThemeToggle />
            <div className="flex gap-2">
                <Link
                    to="/dashboard"
                    className="flex-1 px-3 py-2 text-sm text-center text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                    Dashboard
                </Link>
                <Link
                    to="/settings"
                    className="flex-1 px-3 py-2 text-sm text-center text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                    Settings
                </Link>
            </div>
        </div>
    );
}

export default SidebarFooter;
