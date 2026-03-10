# Notely - Full-Stack Notes Application

Notely is a modern full-stack notes management application that allows users to securely create, organize, and manage personal notes with authentication and persistent database storage.

## 🚀 Features

### Authentication

* Secure user registration and login
* Password hashing using **bcrypt**
* **JWT authentication** for protected routes

### Notes Management

* Create notes
* Edit notes
* Delete notes
* Pin important notes
* Archive notes

### Organization & Productivity

* Search notes by title or content
* Add tags to notes
* Pagination for large note collections
* Auto-save while typing

### User Experience

* Toast notifications
* Smooth animations
* Dark mode support
* Glassmorphism modern UI
* Fully responsive design

---

## 🛠 Tech Stack

### Frontend

* React
* Vite
* Tailwind CSS
* Axios
* React Router
* React Toastify
* Lucide Icons

### Backend

* Node.js
* Express.js
* JWT Authentication
* Bcrypt

### Database

* **MySQL**

---

## ⚙️ Prerequisites

Make sure the following are installed:

* Node.js
* MySQL Server
* npm

---

## 📦 Getting Started

### 1. Clone the Repository

```
git clone https://github.com/YashaswiniR4/Note-app.git
cd Note-app
```

---

### 2. Backend Setup

```
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=notes_app
JWT_SECRET=your_secret_key
```

Start backend server:

```
npm run dev
```

---

### 3. Frontend Setup

Open another terminal:

```
cd frontend
npm install
npm run dev
```

Frontend will run at:

```
http://localhost:5173
```

---

## 📁 Project Structure

```
Note-app
│
├── backend
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   └── server.js
│
└── frontend
    ├── src
    │   ├── components
    │   ├── pages
    │   ├── context
    │   └── services
```

---

## 📌 Key Highlights

* Secure authentication system
* Full CRUD functionality
* User-specific notes
* Clean modular backend architecture
* Modern responsive UI

---

## 👩‍💻 Author

**Yashaswini R**

GitHub:
https://github.com/YashaswiniR4
