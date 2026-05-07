# My AI Assistant

A full-stack personal assistant app with secure authentication, AI chat UI, and a daily routine tracker.

## Features

- User registration and login with JWT auth
- Protected dashboard routes
- Chat interface (currently mock AI responses)
- Daily routine tracker with progress stats
- Clean, responsive dark UI

## Tech Stack

- Frontend: React, React Router, Axios
- Backend: Node.js, Express, MongoDB, Mongoose
- Auth: JWT, bcryptjs

## Quick Start

### 1) Backend

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
MONGO_URI=mongodb://127.0.0.1:27017/my-ai-assistant
JWT_SECRET=your-secret-key
PORT=5000
```

Run backend:

```bash
npm start
```

### 2) Frontend

```bash
cd frontend
npm install
npm start
```

App runs at `http://localhost:3000`.

## API (Core)

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/users/profile` (protected)
- `PUT /api/users/profile` (protected)

## Project Structure

```text
MyAiAssistant/
|-- backend/
|-- frontend/
`-- docs/screenshots/
```

## Project Output Screenshots

### Dashboard Chat

![Dashboard Chat](docs/screenshots/dashboard-chat.png)

### Login Page

![Login Page](docs/screenshots/login.png)

### Register Page

![Register Page](docs/screenshots/register.png)

### Routine Tracker (Empty)

![Routine Empty](docs/screenshots/routine-empty.png)

### Routine Tracker (Tasks)

![Routine Tasks](docs/screenshots/routine-list.png)

### Routine Tracker (Progress)

![Routine Progress](docs/screenshots/routine-progress.png)

## Notes

- Chat responses are mock data for now (ready for AI API integration).
- Routine data is currently stored in browser local storage.
