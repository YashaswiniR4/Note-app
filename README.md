# Notely - Full-Stack Notes Application

A production-ready notes application built with the MERN stack (MongoDB, Express, React, Node.js).

## Features

- **Authentication**: JWT-based auth with secure password hashing.
- **CRUD Operations**: Create, Read, Update, and Delete notes.
- **Organization**: Pin important notes and archive old ones.
- **Search & Filter**: Instant search by title/content and filter by tags.
- **Productivity**: Auto-save, pagination, and toast notifications.
- **Design**: Premium glassmorphism UI with smooth animations and Dark Mode.
- **Responsive**: Fully optimized for mobile, tablet, and desktop.

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS, Axios, Lucide React, React Toastify.
- **Backend**: Node.js, Express, MongoDB (Mongoose), JWT, Bcrypt.

## Prerequisites

- Node.js installed
- MongoDB (Local or Atlas)

## Getting Started

### 1. Clone the project
```bash
cd notes-app
```

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file in the `backend` directory (vairables defined in `.env.example`).

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```

### 4. Running the Application
Open two terminals:

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

The application will be running at `http://localhost:5173`.

## Folder Structure

```
notes-app/
├── backend/            # Express Server
│   ├── config/         # DB Connection
│   ├── controllers/    # API Logic
│   ├── models/         # Mongoose Schemas
│   ├── routes/         # Express Routes
│   └── middleware/     # Auth Middleware
└── frontend/           # React App
    ├── src/
    │   ├── components/ # UI Components
    │   ├── pages/      # Route Pages
    │   └── context/    # Auth & Theme State
```
