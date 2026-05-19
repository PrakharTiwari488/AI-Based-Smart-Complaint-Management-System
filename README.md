# AI-Based Smart Complaint Management System

A complete beginner-friendly MERN Stack project integrating Google Gemini AI to analyze user complaints, determine priority, recommend departments, and generate automatic responses.

## Tech Stack
- **Frontend**: React.js, React Router DOM, Axios, Vanilla CSS (Vite setup)
- **Backend**: Node.js, Express.js, MongoDB, Mongoose
- **AI Integration**: Google Gemini API (@google/generative-ai)
- **Authentication**: JWT (JSON Web Tokens), bcryptjs

## Prerequisites
- Node.js installed on your machine
- MongoDB instance (local or Atlas URI)
- Google Gemini API Key

## Setup Instructions

### 1. Backend Setup
1. Open a terminal and navigate to the `backend` directory.
2. Install dependencies: `npm install`
3. Configure environment variables: Copy `.env.example` to `.env` and set variables.
4. Start server: `npm run dev`

### 2. Frontend Setup
1. Open terminal in `frontend` directory.
2. Install dependencies: `npm install`
3. Start Vite server: `npm run dev`

## Deployment (Render)
1. Push to GitHub.
2. Backend: New Web Service, build command `npm install`, start `node server.js`.
3. Frontend: New Static Site, build `npm run build`, publish `dist`.
