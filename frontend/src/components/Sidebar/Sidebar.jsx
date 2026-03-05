import SidebarHeader from './SidebarHeader';
import ChatList from './ChatList';
import SidebarFooter from './SidebarFooter';

function Sidebar({ isOpen, onToggle, onNewChat }) {
    return (
        <>
            {/* Mobile overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-20 md:hidden"
                    onClick={onToggle}
                />
            )}

            {/* Sidebar */}
            <div
                className={`
          fixed md:static inset-y-0 left-0 z-30
          w-80 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
          flex flex-col
        `}
            >
                <SidebarHeader onNewChat={onNewChat} onToggle={onToggle} />
                <ChatList />
                <SidebarFooter />
            </div>
        </>
    );
}

export default Sidebar;
