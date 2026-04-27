# TaskHub - Mini SaaS Task Manager

A full-stack task management application that allows users to manage tasks efficiently with authentication and persistent cloud storage.

---

##  Features

* User authentication using JWT
* Create, update, and delete tasks
* Persistent storage using PostgreSQL (Neon)
* Responsive UI with React

---

##  Tech Stack

* **Frontend:** React, Axios
* **Backend:** Node.js, Express, JWT, Bcrypt
* **Database:** PostgreSQL (Neon.tech)

---
## Screenshots
![Login Screen](./screenshots/login.png)
![Dashboard](./screenshots/dashboard.png)

##  Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/Rishita-Paliwal/mini-saas-task-manager.git
cd mini-saas-task-manager
```

---

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example`

Run backend:

```bash
node src/index.js
```

---

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

##  Environment Variables

Create a `.env` file inside the backend folder:

```
PORT=5000
DATABASE_URL=your_neon_database_url
JWT_SECRET=your_secret_key
```

---

##  Design Decisions

* **Security:** Passwords are hashed using Bcrypt before storing in the database.
* **Authentication:** JWT-based authentication for stateless session management.
* **Database Choice:** PostgreSQL (Neon) chosen for reliability and cloud persistence.
* **Frontend Simplicity:** Used React Hooks for lightweight and efficient state management.

---

##  Limitations

* No role-based access control (single user type)
* Basic UI (can be enhanced with better design)
* No pagination or advanced filtering for tasks
