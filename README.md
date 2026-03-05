# Nova AI - SaaS Chat Application

A modern, full-stack SaaS application that provides an intelligent AI chat interface with support for multiple AI providers (OpenAI, Anthropic, Google AI).

## 🌟 Features

- **Multiple AI Providers**: Choose between OpenAI, Anthropic Claude, and Google Gemini
- **Modern UI**: Beautiful, responsive interface built with React and Tailwind CSS
- **Dark Mode**: Full dark mode support with persistent preferences
- **Conversation Management**: Create, view, and manage multiple conversations
- **RESTful API**: Clean backend architecture with Express.js
- **Real-time Chat**: Fast and responsive chat experience
- **Environment-based Configuration**: Secure API key management

## 📁 Project Structure

```
nova-ai-web/
├── backend/                 # Node.js + Express backend
│   ├── routes/             # API route handlers
│   ├── services/           # Business logic
│   ├── models/             # Data models
│   ├── middleware/         # Express middleware
│   ├── server.js           # Server entry point
│   └── package.json
│
├── frontend/               # React + Vite frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── context/       # Context providers
│   │   ├── pages/         # Page components
│   │   ├── utils/         # Utilities
│   │   └── App.jsx
│   ├── public/            # Static assets
│   └── package.json
│
└── README.md              # This file
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18 or higher
- npm or yarn
- API keys for at least one AI provider:
  - OpenAI API key
  - Anthropic API key
  - Google AI API key

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd nova-ai-web
```

2. **Setup Backend**
```bash
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env` and add your API keys:
```env
PORT=5000
FRONTEND_URL=http://localhost:5173
OPENAI_API_KEY=your_openai_api_key_here
ANTHROPIC_API_KEY=your_anthropic_api_key_here
GOOGLE_AI_API_KEY=your_google_ai_api_key_here
DEFAULT_AI_PROVIDER=openai
```

3. **Setup Frontend**
```bash
cd ../frontend
npm install
cp .env.example .env
```

Edit `frontend/.env`:
```env
VITE_API_BASE_URL=http://localhost:5000
```

### Running the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Backend will run on http://localhost:5000

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Frontend will run on http://localhost:5173

Open your browser and navigate to http://localhost:5173

## 📚 API Documentation

### Backend API Endpoints

#### Chat
- `POST /api/chat` - Send message to AI
  - Body: `{ message, conversationId?, provider?, model?, stream? }`
  - Response: `{ success, data: { message, model, provider, usage } }`

#### Conversations
- `GET /api/conversations` - Get all conversations
- `POST /api/conversations` - Create new conversation
  - Body: `{ title, model?, provider? }`
- `GET /api/conversations/:id` - Get specific conversation
- `PUT /api/conversations/:id` - Update conversation
- `DELETE /api/conversations/:id` - Delete conversation

#### Health Check
- `GET /health` - Server health status

## 🔧 Development

### Backend Development
```bash
cd backend
npm run dev  # Runs with nodemon for auto-reload
```

### Frontend Development
```bash
cd frontend
npm run dev  # Runs Vite dev server with HMR
```

### Building for Production

**Backend:**
```bash
cd backend
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
npm run preview
```

## 🎨 Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Context API** - State management

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Axios** - HTTP client for AI APIs
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

## 🔐 Security Notes

- **Never commit `.env` files** to version control
- API keys are stored only on the backend
- Frontend communicates only with your backend API
- In production, implement proper authentication (JWT recommended)
- Add rate limiting for production deployments

## 🌐 Deployment

### Backend Deployment (e.g., Railway, Render, Heroku)

1. Set environment variables on your platform
2. Deploy the `backend` directory
3. Update `FRONTEND_URL` to your frontend domain

### Frontend Deployment (e.g., Vercel, Netlify)

1. Set `VITE_API_BASE_URL` to your backend URL
2. Deploy the `frontend` directory
3. Build command: `npm run build`
4. Output directory: `dist`

## 📝 TODO / Roadmap

### Backend
- [ ] Add database integration (PostgreSQL/MongoDB)
- [ ] Implement user authentication (JWT)
- [ ] Add user management
- [ ] Implement request rate limiting
- [ ] Add comprehensive logging
- [ ] Write API tests
- [ ] Add Swagger/OpenAPI documentation
- [ ] Implement WebSocket for streaming

### Frontend
- [ ] Add markdown rendering for messages
- [ ] Implement code syntax highlighting
- [ ] Add file upload capability
- [ ] Implement voice input
- [ ] Add export conversation feature
- [ ] Implement search in conversations
- [ ] Add keyboard shortcuts
- [ ] Write component tests
- [ ] Add PWA support

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the documentation
2. Review the API endpoint responses for error messages
3. Ensure all environment variables are correctly set
4. Verify API keys are valid and have sufficient credits

## 🙏 Acknowledgments

- OpenAI for GPT models
- Anthropic for Claude models
- Google for Gemini models
- React and Vite communities
- Tailwind CSS team

---

Built with ❤️ using React, Node.js, and AI
