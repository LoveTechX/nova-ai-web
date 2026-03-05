# Nova AI Frontend

Modern React frontend for Nova AI chat application built with Vite and Tailwind CSS.

## Features

- ⚡ Fast development with Vite
- 🎨 Styled with Tailwind CSS
- 🌗 Dark mode support
- 📱 Responsive design
- 💬 Real-time chat interface
- 🔄 Multiple AI provider selection
- 📊 Conversation management

## Setup

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from example:
```bash
cp .env.example .env
```

4. Configure your environment variables in `.env`:
```env
VITE_API_BASE_URL=http://localhost:5000
```

### Running the App

Development mode:
```bash
npm run dev
```

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

The app will be available at `http://localhost:5173`

## Project Structure

```
frontend/
├── src/
│   ├── components/        # React components
│   │   ├── Chat/         # Chat-related components
│   │   ├── Sidebar/      # Sidebar components
│   │   └── Common/       # Reusable components
│   ├── context/          # React context providers
│   ├── pages/            # Page components
│   ├── utils/            # Utility functions
│   ├── App.jsx           # Main app component
│   ├── main.jsx          # Entry point
│   └── index.css         # Global styles
├── public/               # Static assets
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

## Available Routes

- `/` - Landing page
- `/login` - Login page
- `/signup` - Signup page
- `/chat` - Main chat interface
- `/dashboard` - User dashboard
- `/settings` - Settings page

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router** - Routing
- **Axios** - HTTP client
- **Context API** - State management

## Key Features

### Chat Interface
- Real-time message display
- Multiple AI provider support
- Conversation history
- Message streaming (coming soon)

### Dark Mode
- Persistent theme preference
- Smooth transitions
- System preference detection

### Responsive Design
- Mobile-first approach
- Tablet and desktop optimized
- Touch-friendly interface

## TODO

- [ ] Add message markdown rendering
- [ ] Implement code syntax highlighting
- [ ] Add file upload support
- [ ] Implement voice input
- [ ] Add export conversation feature
- [ ] Implement search functionality
- [ ] Add user preferences
- [ ] Write component tests

## License

MIT
