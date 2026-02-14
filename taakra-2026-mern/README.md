# Taakra 2026 MERN (Marketing + User Dashboard + Admin Dashboard)

This repo implements the **Taakra Web Application** requirements:
- Marketing website
- User dashboard
- Admin dashboard
- JWT + OAuth (Google) authentication
- Role-based access control (user, admin, support)
- Competitions + categories (CRUD via admin)
- Sorting (Most Registrations, Trending, New), search, filters (category, date)
- Competition details, registration, and user "My Competitions" dashboard
- Calendar / agenda view
- Real-time support chat (Socket.IO)
- AI chatbot endpoint (OpenAI) + UI

## Tech
- Backend: Node.js, Express, MongoDB (Mongoose), JWT, Passport Google OAuth2
- Frontend: React (Vite), TailwindCSS, React Router, Axios, Socket.IO client

---

## 1) Setup

### Prereqs
- Node 18+
- MongoDB (local or Atlas)

### Env
Create **server/.env**:

```env
PORT=5000
CLIENT_URL=http://localhost:5173
MONGO_URI=mongodb://127.0.0.1:27017/taakra2026

JWT_ACCESS_SECRET=change_me_access
JWT_REFRESH_SECRET=change_me_refresh
ACCESS_TOKEN_EXPIRES_IN=15m
REFRESH_TOKEN_EXPIRES_IN=7d

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback

# Optional: OpenAI for chatbot
OPENAI_API_KEY=your_openai_key
OPENAI_MODEL=gpt-4.1-mini
```

### Install
From repo root:

```bash
cd server && npm install
cd ../client && npm install
```

### Run (dev)
In 2 terminals:

```bash
cd server && npm run dev
```

```bash
cd client && npm run dev
```

Open: http://localhost:5173

---

## 2) Default admin
Create an admin from API (one time):

```bash
curl -X POST http://localhost:5000/api/admin/bootstrap   -H "Content-Type: application/json"   -d '{"name":"Admin","email":"admin@taakra.test","password":"Admin@12345"}'
```

Then login from the same login page as users. Role is determined from DB.

---

## 3) Notes on security
- Passwords are hashed with bcrypt.
- Access token returned in JSON; refresh token stored in **httpOnly cookie**.
- Protected APIs require `Authorization: Bearer <token>`.
- Role checks are enforced on server routes.

---

## 4) Deployment
- Deploy server to Render/Railway/Fly/EC2.
- Deploy client to Vercel/Netlify.
- Set env vars in the platform.
- Ensure `CLIENT_URL` points to the deployed frontend.
- Use HTTPS.

---

## Folder structure
- `server/` API, auth, socket chat
- `client/` marketing + dashboards (role-based routes)

