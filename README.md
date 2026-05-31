# AI-Resume-Builder

A complete MERN stack resume builder with React + Vite, Node.js, Express, MongoDB, JWT authentication, resume CRUD, GSAP animations, and AI-assisted resume summary generation.

## What Gets Built

1. **Frontend**: React + Vite app with login/register screens, dashboard, resume editor, live preview, responsive CSS, and GSAP transitions.
2. **Backend**: Node.js + Express REST API with auth routes, protected resume routes, MongoDB models, JWT middleware, and centralized error handling.
3. **Database**: MongoDB stores users and resumes through Mongoose schemas.
4. **Authentication**: Users register/login with hashed passwords and receive a JWT used for protected API requests.
5. **Resume CRUD**: Authenticated users can create, read, update, and delete only their own resumes.
6. **AI Summary**: The server uses `OPENAI_API_KEY` when present. If no key is configured, it returns a deterministic local summary so the app still works.
7. **Responsive UI**: The editor moves from a two-column layout on desktop to a single-column layout on smaller screens.

## Folder Structure

```text
AI-Resume-Builder/
  package.json
  README.md
  client/
    package.json
    .env.example
    index.html
    src/
      main.jsx
      App.jsx
      api/
        client.js
      components/
        Header.jsx
        ResumeForm.jsx
        ResumePreview.jsx
      context/
        AuthContext.jsx
      pages/
        Dashboard.jsx
        Login.jsx
        ResumeEditor.jsx
      styles.css
  server/
    package.json
    .env.example
    src/
      server.js
      config/
        db.js
      controllers/
        authController.js
        resumeController.js
      middleware/
        auth.js
      models/
        Resume.js
        User.js
      routes/
        authRoutes.js
        resumeRoutes.js
      utils/
        aiSummary.js
        createToken.js
```

## Installation Commands

From this project folder:

```bash
cd AI-Resume-Builder
npm run install:all
```

Create environment files:

```bash
copy server\.env.example server\.env
copy client\.env.example client\.env
```

Update `server/.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/ai_resume_builder
JWT_SECRET=replace-with-a-long-random-secret
CLIENT_URL=http://localhost:5173
OPENAI_API_KEY=
```

Set `OPENAI_API_KEY` only if you want OpenAI-powered summaries. Without it, the app uses a built-in fallback generator.

## Run The App

Start MongoDB locally, then open two terminals:

```bash
cd AI-Resume-Builder
npm run dev:server
```

```bash
cd AI-Resume-Builder
npm run dev:client
```

Open:

```text
http://localhost:5173
```

## API Routes

```text
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/me

GET    /api/resumes
POST   /api/resumes
GET    /api/resumes/:id
PUT    /api/resumes/:id
DELETE /api/resumes/:id
POST   /api/resumes/:id/generate-summary
```

Protected routes require:

```text
Authorization: Bearer <jwt-token>
```

## Production Build

```bash
cd AI-Resume-Builder
npm run build
npm start
```

For deployment, host `client/dist` on a static host and deploy `server` to a Node-capable host with MongoDB configured.
