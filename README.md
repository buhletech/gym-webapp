# GYM/Club Membership Website

A gym/club website built with React (Vite) on the frontend and an Express backend, using a JSON file as a lightweight database for now.

https://gym-webapp-sfvb.onrender.com/

## Status:
The homepage, navigation, email subscription, Membership, class schedule, clubs, blog, and sign-up pages are built and are functional, The login page is in progress

## Tech Stack
- Frontend: React 19, Vite, Axios, React Toastify
- Backend: Node.js, Express 5, CORS
- Database: JSON file (src/server/data/emailDB.json) — a real database (e.g. MongoDB or PostgreSQL) is planned later

## Getting Started

# Frontend
  1. npm install
  2. npm run dev

# Backend
  1. cd src/server
  2. npm install
  3. npm run dev

Runs the Express API on http://localhost:3001.
Both need to be running at the same time for the subscription form to work.
