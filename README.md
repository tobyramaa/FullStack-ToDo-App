# TaskFlow — Full-Stack To-Do App

A production-ready React To-Do app with authentication, search, filtering, sorting, and pagination.

---

## 📁 Folder Structure

```
src/
├── components/
│   ├── ErrorBoundary.jsx   # React error boundary
│   ├── FilterBar.jsx       # Search + filter + sort controls
│   ├── InputField.jsx      # Reusable input component
│   ├── Navbar.jsx          # Top navigation bar
│   ├── StatsBar.jsx        # Task progress stats
│   └── TaskCard.jsx        # Individual task row
├── pages/
│   ├── LoginPage.jsx       # Auth page
│   └── TasksPage.jsx       # Main task management page
├── services/
│   ├── auth.js             # Login, logout, token helpers
│   └── taskService.js      # API fetch + task creation
├── App.jsx                 # Root — wires auth + routing
├── main.jsx
└── index.css
```

---

## ✅ Features

- **Authentication** — mock login with token-based session (auto-expiry)
- **Session persistence** — `localStorage` token restore on page reload
- **Error boundary** — catches render errors gracefully
- **Add tasks** — instantly added to the top of the list
- **Complete / delete tasks** — with smooth transitions
- **Search** — real-time text filter across task titles
- **Filter** — All / Pending / Completed pills
- **Sort** — Newest first, Oldest first, A→Z, Z→A
- **Pagination** — 8 tasks per page with Prev/Next controls
- **Stats bar** — shows total, completed, pending, and progress bar
- **Responsive** — works on mobile and desktop
- **Dark theme** — slate + cyan, consistent Tailwind design system

---

## 🚀 Deployment

### Frontend → Vercel

```bash
# 1. Push to GitHub
git init && git add . && git commit -m "feat: initial production build"
git remote add origin https://github.com/YOUR_USER/taskflow.git
git push -u origin main

# 2. Import repo at vercel.com → Deploy
# Framework: Vite · Root: ./  · Build: npm run build · Output: dist
```

### Backend → Render (when you have a real backend)

```bash
# 1. Create a new Web Service on render.com
# 2. Connect your repo, set build/start commands
# 3. Set env vars (DATABASE_URL, JWT_SECRET, etc.)
# 4. Copy your Render URL
```

### Connect frontend to backend

In `src/services/taskService.js`, replace:
```js
const API_URL = "https://dummyjson.com/todos?limit=20";
```
with your Render URL:
```js
const API_URL = import.meta.env.VITE_API_URL + "/todos";
```

Then add a `.env` file:
```
VITE_API_URL=https://your-app.onrender.com
```

---

## 🔧 Development

```bash
npm install
npm run dev
```

Demo credentials:
- `user@example.com` / `password123`
- `demo@test.com` / `demo123`

---

