# Angular CRUD App

A full-stack Angular CRUD application with authentication, role-based access, and Express.js backend.

---

## Tech Stack

### Frontend

- Angular
- TypeScript
- RxJS

### Backend

- Node.js
- Express.js
- MongoDB
- JWT Authentication

---

# Setup

## 1. Install frontend dependencies

```bash
npm install
```

---

## 2. Build the Angular app

```bash
npm run build
```

---

## 3. Install backend dependencies

```bash
cd backend
npm install
```

---

# Environment Variables

Create a `.env` file inside the `root` folder.

Example:

```env
MONGODB_URI=mongodb://localhost:27017/angular-crud
PORT=9000
JWT_SECRET="VERY-VERY-VERY-SECRET-TOKEN"
```

---

# Start the Application

From the project root:

```bash
npm start
```

---

# Features

- User Authentication
- JWT Authorization
- Role-based Access Control
- CRUD Operations
- Admin Dashboard
- Pagination
- Angular + Express Integration

---

# Default Backend Port

```txt
9000
```

---

# Project Structure

```txt
.
├── src/                 # Angular frontend
├── backend/             # Express backend
├── .env.sample          # sample .env file
├── package.json
└── README.md
```

---

# Development Notes

- Make sure a valid MongoDB URI is present in the .env file before starting the server.
- The Angular app must be built before running the Express server.
- The backend serves the Angular production build from the `dist` folder.

---

# License

MIT
