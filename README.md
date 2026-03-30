# Fullstack Note Application

A modern fullstack application with Express, React (Vite), MongoDB, and Docker.

## Project Structure
- `backend/`: Node.js Express server with Mongoose.
- `frontend/`: React application using Vite and CSS-in-JS logic.
- `docker-compose.yml`: Orchestration for backend, frontend, and database.

## Prerequisites
- Docker & Docker Compose installed.

## How to Run
1. Open your terminal in the project root.
2. Run the following command:
   ```bash
   docker-compose up --build
   ```
3. Access the application:
   - **Frontend**: http://localhost:3000
   - **Backend API**: http://localhost:5000
   - **Health Check**: http://localhost:5000/health

## Features
- **Create Notes**: Add title and content to store notes in MongoDB.
- **View Notes**: Responsive grid of saved notes.
- **About Page**: Information about the student/developer.
- **Health Endpoint**: Standard `{ status: "ok" }` response.

## Environment Variables
Defined in `backend/.env` and `docker-compose.yml`:
- `PORT`: Server port (default 5000).
- `DB_URL`: MongoDB connection string.
- `APP_NAME`: Application name.
