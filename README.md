# FlowSpace App

## Tech Stack

### Frontend
- React (with Vite)
- Tailwind CSS

### Backend
- Node.js
- Express.js

### Database
- PostgreSQL
- Prisma ORM

### Authentication
- JWT (JSON Web Tokens)

### AI Service
- OpenAI API (GPT-4-turbo)

### Deployment
- Frontend: Vercel
- Backend & Database: Railway

### Version Control
- Git
- GitHub

## Features

- Pomodoro Timer: A customizable timer following the Pomodoro Technique to boost productivity

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- PostgreSQL (for local development)

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/yourusername/flowspace-app.git
   cd flowspace-app
   ```

2. Install dependencies
   ```bash
   npm install
   # or
   yarn install
   ```

3. Set up environment variables
   Create a `.env` file in the root directory and add the following:
   ```
   DATABASE_URL="postgresql://username:password@localhost:5432/flowspace"
   JWT_SECRET="your-secret-key"
   OPENAI_API_KEY="your-openai-api-key"
   ```

4. Run the development server
   ```bash
   npm run dev
   # or
   yarn dev
   ```

## Project Structure

```
flowspace/
├── backend/
│   ├── src/
│   │   ├── controllers/    # Route logic (e.g., taskController.js)
│   │   ├── middleware/     # Auth, error handling
│   │   ├── models/         # Prisma schema and client
│   │   ├── routes/         # API endpoint definitions
│   │   ├── utils/          # Helper functions, AI service calls
│   │   └── app.js          # Express app setup
│   ├── .env
│   ├── package.json
│   └── prisma/
│       └── schema.prisma   # Database schema
├── frontend/
│   ├── src/
│   │   ├── components/     # Reusable React components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── pages/          # Page-level components
│   │   ├── services/       # API calling functions
│   │   └── styles/         # Tailwind/global CSS
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── docs/                   # Project documentation, planning, API specs
└── README.md
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request
