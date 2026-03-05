# Nova AI Backend

RESTful API backend for Nova AI chat application built with Node.js and Express.

## Features

- 🚀 RESTful API endpoints for AI chat
- 🔌 Multiple AI provider support (OpenAI, Anthropic, Google)
- 🔐 Environment-based configuration
- 📝 Conversation management
- 🗄️ PostgreSQL persistence with Prisma ORM
- ⚡ Fast and scalable architecture

## API Endpoints

### Auth

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and get JWT
- `GET /api/auth/me` - Get current user profile (Bearer token required)

### Chat

- `POST /api/chat` - Send a message to AI and get response (Bearer token required)

Request body:
```json
{
  "message": "Your message here",
  "conversationId": "optional-conversation-id",
  "provider": "openai",
  "model": "gpt-4-turbo-preview",
  "stream": false
}
```

### Conversations

- `GET /api/conversations` - Get all conversations for current user (Bearer token required)
- `POST /api/conversations` - Create a new conversation for current user (Bearer token required)
- `GET /api/conversations/:id` - Get specific conversation owned by current user (Bearer token required)
- `PUT /api/conversations/:id` - Update conversation owned by current user (Bearer token required)
- `DELETE /api/conversations/:id` - Delete conversation owned by current user (Bearer token required)

## Setup

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Navigate to backend directory:
```bash
cd backend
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
PORT=5000
OPENAI_API_KEY=your_openai_api_key
ANTHROPIC_API_KEY=your_anthropic_api_key
GOOGLE_AI_API_KEY=your_google_ai_api_key
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/nova_ai?schema=public
JWT_SECRET=change_this_to_a_strong_secret
JWT_EXPIRES_IN=7d
```

5. Generate Prisma client and run migrations:
```bash
npm run prisma:generate
npm run prisma:migrate -- --name init
```

### Running the Server

Development mode:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

The server will start on `http://localhost:5000`

## Project Structure

```
backend/
├── server.js              # Express server setup
├── prisma/                # Prisma schema and migrations
│   └── schema.prisma
├── routes/                # API route handlers
│   ├── auth.js
│   ├── chat.js
│   └── conversations.js
├── services/              # Business logic
│   ├── aiService.js
│   └── conversationService.js
├── models/                # Data models
│   └── Conversation.js
├── middleware/            # Express middleware
│   ├── auth.js
│   └── validation.js
├── lib/                   # Shared infrastructure clients
│   └── prisma.js
└── package.json
```

## AI Providers

### OpenAI
- Models: GPT-4 Turbo, GPT-4, GPT-3.5 Turbo
- Requires: OPENAI_API_KEY

### Anthropic
- Models: Claude 3 Opus, Sonnet, Haiku
- Requires: ANTHROPIC_API_KEY

### Google AI
- Models: Gemini Pro
- Requires: GOOGLE_AI_API_KEY

## TODO

- [ ] Add rate limiting per user
- [ ] Implement WebSocket for real-time chat
- [ ] Add comprehensive error logging
- [ ] Write unit and integration tests
- [ ] Add API documentation with Swagger

## License

MIT
