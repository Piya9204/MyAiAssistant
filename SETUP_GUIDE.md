# Quick Setup Guide

## Step-by-Step Setup Instructions

### 1. Backend Setup

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create .env file (create a new file named .env in the backend folder)
# Add these lines:
MONGO_URI=mongodb://127.0.0.1:27017/my-ai-assistant
JWT_SECRET=my-super-secret-jwt-key-12345
PORT=5000

# Start the server
npm start
```

**Note**: If you see "MongoDB Connected" and "Server running on port 5000", your backend is ready!

### 2. Frontend Setup

Open a **NEW terminal window** (keep backend running):

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start the React app
npm start
```

The app will automatically open in your browser at `http://localhost:3000`

### 3. First Time Use

1. Click "Sign up here" on the login page
2. Create an account with your name, email, and password
3. You'll be automatically logged in and redirected to the dashboard
4. Start chatting with your AI assistant or add routine tasks!

## Troubleshooting

**Backend Error: "JWT_SECRET is not defined"**
- Make sure you created the `.env` file in the `backend` folder
- Make sure the file is named exactly `.env` (not `.env.txt`)

**MongoDB Connection Error**
- Make sure MongoDB is installed and running
- Or use MongoDB Atlas (free cloud database) and update MONGO_URI

**Frontend can't connect to backend**
- Make sure backend is running on port 5000
- Check that you see "Server running on port 5000" in backend terminal

## What Each Part Does

- **Login/Register**: Creates your account and logs you in
- **Chat Tab**: Talk to your AI assistant about anything
- **Routine Tab**: Add daily tasks and track your progress
- **Logout**: Safely logs you out

Enjoy your AI Assistant! 🎉


