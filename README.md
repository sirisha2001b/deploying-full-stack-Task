# 📝 Task Manager App (Full Stack)

A full-stack Task Manager application built using:

* **Frontend:** React (React Router v6)
* **Backend:** Node.js + Express
* **Database:** SQLite
* **Authentication:** JWT (JSON Web Token)

---

# 🚀 Features

## 🔐 Authentication

* User Login
* JWT Token-based Authentication
* Protected Routes

## ✅ Tasks

* Add Task
* View Tasks
* Delete Task

---

# 🏗️ Project Structure

## 📁 Frontend

```
src/
 ├── components/
 │    ├── Header/
 │    ├── Home/
 │    ├── LoginForm/
 │    ├── Tasks/
 ├── App.js
 ├── index.js
```

## 📁 Backend

```
server.js
taskManager.db
```

---

# ⚙️ Installation & Setup

## 🔹 1. Clone the repository

```
git clone <your-repo-url>
cd task-manager
```

---

## 🔹 2. Backend Setup

### Install dependencies

```
npm install express sqlite3 sqlite bcrypt jsonwebtoken
```

### Run backend server

```
node server.js
```

👉 Server runs at:

```
http://localhost:3000
```

---

## 🔹 3. Frontend Setup

### Install dependencies

```
npm install react-router-dom js-cookie
```

### Run frontend

```
npm start
```

👉 Frontend runs at:

```
http://localhost:3000 (or 3001 if busy)
```

---

# 🔗 API Endpoints

## 🔐 Authentication

### Login

```
POST /login/
```

**Request Body:**

```
{
  "username": "user",
  "password": "password"
}
```

**Response:**

```
{
  "jwtToken": "token"
}
```

---

## 📌 Tasks APIs

### Get All Tasks

```
GET /tasks/
```

### Create Task

```
POST /tasks/
```

**Body:**

```
{
  "title": "New Task"
}
```

### Delete Task

```
DELETE /tasks/:id/
```

---

# 🔒 Authentication Flow

1. User logs in
2. Server returns JWT token
3. Token stored in browser cookies
4. Token sent in every request:

```
Authorization: Bearer <jwt_token>
```

---

# ⚠️ Important Notes

* Always include `/` at end of API routes
* Backend must be running before frontend
* JWT token expires when browser is cleared (cookie-based)

---

# 🛠️ Technologies Used

* React
* React Router DOM (v6)
* Node.js
* Express.js
* SQLite
* JWT
* bcrypt

---

# 📸 Screens

* Login Page
* Home Page
* Tasks Page

---

# 🔥 Future Improvements

* ✏️ Edit Task
* ✅ Mark Task Completed
* 🧑‍💻 Register Page
* 🎨 UI Styling
* 🌐 Deployment

---

# 🙌 Author

Developed as a full-stack practice project.

---
