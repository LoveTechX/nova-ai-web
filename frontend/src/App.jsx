import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ChatProvider } from './context/ChatContext'
import { ThemeProvider } from './context/ThemeContext'
import ChatPage from './pages/ChatPage'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Settings from './pages/Settings'
import Dashboard from './pages/Dashboard'

function App() {
    return (
        <ThemeProvider>
            <ChatProvider>
                <Router>
                    <Routes>
                        <Route path="/" element={<Landing />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/signup" element={<Signup />} />
                        <Route path="/chat" element={<ChatPage />} />
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/settings" element={<Settings />} />
                    </Routes>
                </Router>
            </ChatProvider>
        </ThemeProvider>
    )
}

export default App
