# Taskly - Mini SaaS Task Manager

A full-stack task management application with user authentication and persistent cloud storage.

## Tech Stack
- **Frontend:** React, Axios
- **Backend:** Node.js, Express, JWT, Bcrypt
- **Database:** PostgreSQL (Neon.tech)

## Setup Instructions
1. **Clone the repo:** `git clone <your-repo-link>`
2. **Backend Setup:**
   - `cd backend`
   - `npm install`
   - Create a `.env` file based on `.env.example` and add your Neon DB string.
   - `node src/index.js`
3. **Frontend Setup:**
   - `cd front`
   - `npm install`
   - `npm run dev`

##  Design Decisions
- **Security:** Passwords are hashed using Bcrypt before saving to Neon.
- **State Management:** Used React Hooks (`useState`, `useEffect`) for a lightweight, responsive UI.
- **Cloud-First:** Integrated Neon PostgreSQL to ensure data persists across sessions.