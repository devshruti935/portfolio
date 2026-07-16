# Portfolio Full-Stack Application

This is a full-stack portfolio built with a React (Vite) frontend and a Node.js (Express) backend. It features a unique editorial/print-magazine aesthetic, a custom cursor, scroll animations, and dynamic project fetching.

## Folder Structure

- `/frontend` - The React application built with Vite.
- `/backend` - The Node.js Express server that serves projects and handles contact form submissions.

## Prerequisites

**Important Node.js Version Note:**
Your current environment is running Node v6.10.1. 
- The backend (`express@4.18.2`) will work with Node v6, but the frontend (`vite` and `react@18`) **requires Node.js version 18.0.0 or higher**.
- Please install and use a modern version of Node.js (e.g. Node 18 or 20) to run the frontend server locally. You can use NVM (Node Version Manager) for Windows to easily switch Node versions.

## Setup & Running Locally

### 1. Backend

The backend runs on port `3000` and serves the projects data from `projects.json`, and saves contact submissions to `submissions.json`.

```bash
cd backend
npm install
npm run dev
# Server will start on http://localhost:3000
```

### 2. Frontend

The frontend uses Vite and runs on port `5173`. Make sure you are using Node 18+ for this step.

```bash
cd frontend
npm install
npm run dev
# Dev server will start on http://localhost:5173
```

## Customization & Placeholders

- **Projects:** Open `backend/projects.json` to swap out placeholder projects with your actual case studies.
- **Content:** The text, bio, and social links in `frontend/src/components/About.jsx`, `Hero.jsx`, and `Contact.jsx` are marked with placeholders. Simply edit these files to add your real content.
- **Styles:** Adjust the variables in `:root` at the top of `frontend/src/index.css` to tweak colors or fonts.

## Deployment

To build the frontend for production:
```bash
cd frontend
npm run build
```
This will generate a `dist/` folder which can be deployed to Vercel, Netlify, or any static hosting service. The backend can be deployed to Render, Railway, or Heroku. Remember to configure CORS on the backend to accept requests from your production frontend URL.
