<<<<<<< HEAD
# MERN Task Management Web Application

Full-stack Task Manager built with React, Vite, Node.js, Express, MongoDB, JWT authentication, and modern responsive styling.

## Project Structure

```
backend/
  package.json
  .env.example
  server.js
  config/
    db.js
  controllers/
    authController.js
    taskController.js
  middleware/
    authMiddleware.js
  models/
    User.js
    Task.js
  routes/
    authRoutes.js
    taskRoutes.js
  .gitignore

frontend/
  package.json
  vite.config.js
  index.html
  .env.example
  .gitignore
  src/
    main.jsx
    App.jsx
    assets/
      styles.css
    services/
      api.js
    context/
      AuthContext.jsx
      TaskContext.jsx
    pages/
      Login.jsx
      Register.jsx
      Dashboard.jsx
    components/
      Navbar.jsx
      TaskForm.jsx
      TaskCard.jsx
README.md
.gitignore
```

## Features

- User registration and login
- Secure password hashing with `bcryptjs`
- JWT authentication and protected task routes
- CRUD for tasks: create, read, update, delete
- Toggle task status between pending and completed
- Task search and filter
- Pagination support
- Responsive modern UI with toast notifications

## Backend Setup

1. Open terminal in `backend/`
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create `.env` based on `.env.example`
   ```bash
   cp .env.example .env
   ```
4. Update `.env` with your MongoDB connection string and JWT secret.
5. Start backend server:
   ```bash
   npm run dev
   ```

### Backend Environment Variables

```env
MONGO_URI=mongodb://127.0.0.1:27017/task-AVQUINT

JWT_SECRET=efgnbgfdasdfvgbnnfdfgvbn
PORT=5000

```

## Frontend Setup

1. Open terminal in `frontend/`
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create `.env` based on `.env.example`
   ```bash
   cp .env.example .env
   ```
4. Start frontend server:
   ```bash
   npm run dev
   ```

### Frontend Environment Variables

```env
VITE_API_BASE=http://localhost:5000/api
```

## API Documentation

### Auth

- `POST /api/auth/register`
  - Request body: `{ name, email, password }`
  - Response: success message and user details

- `POST /api/auth/login`
  - Request body: `{ email, password }`
  - Response: `{ token, user }`

### Tasks

All task routes are protected. Provide `Authorization: Bearer <token>` header.

- `GET /api/tasks`
  - Query params: `search`, `filter`, `page`, `limit`
  - Response: `{ tasks, total, page, pages }`

- `POST /api/tasks`
  - Request body: `{ title, description }`
  - Response: created task

- `PUT /api/tasks/:id`
  - Request body: `{ title, description, status }`
  - Response: updated task

- `DELETE /api/tasks/:id`
  - Response: deletion message

- `PATCH /api/tasks/:id/status`
  - Response: toggled task status

## Notes

- Use `localStorage` for token persistence.
- Frontend automatically attaches the JWT token to API requests.
- Make sure backend server is running before using the frontend.
=======
# AvQuint-task
>>>>>>> c164894b2684069b82216c6cf34a31d3a7aaeb6b
