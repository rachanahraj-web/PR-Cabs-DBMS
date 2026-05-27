# PR Cabs — Complete Setup Guide

Follow these steps in order to get the project running on your machine.

---

## Prerequisites

Install these before starting:

- **Node.js** v18 or higher → https://nodejs.org/
- **MySQL** 8.0 or higher → https://dev.mysql.com/downloads/
- **MySQL Workbench** → https://www.mysql.com/products/workbench/
- **VS Code** → https://code.visualstudio.com/
- **Git** (optional) → https://git-scm.com/

---

## Step 1 — Extract the Project

1. Extract `PR_Cabs_VSCode_DBMS.zip` to a folder (e.g., `C:\Projects\PR-Cabs\`)
2. Open VS Code
3. Click **File → Open Folder** and select the `PR-Cabs` folder

---

## Step 2 — MySQL Database Setup

### Option A — Using MySQL Workbench (Recommended)

1. Open **MySQL Workbench**
2. Connect to your local MySQL server
3. Click **File → Open SQL Script**
4. Navigate to `PR-Cabs/database/` and open `pr_cabs.sql`
5. Click the **⚡ Execute** button (or press Ctrl+Shift+Enter)
6. You should see: `pr_cabs` database created with 5 tables and 15 sample bookings

### Option B — Using MySQL Command Line

```bash
mysql -u root -p < database/pr_cabs.sql
```

### Verify Setup

```sql
USE pr_cabs;
SHOW TABLES;
SELECT COUNT(*) FROM bookings;
```

Expected tables: `users`, `vehicles`, `drivers`, `bookings`, `reviews`

---

## Step 3 — Backend Configuration

1. Open a **Terminal** in VS Code (Ctrl+` )
2. Navigate to the backend:
   ```bash
   cd backend
   ```
3. Copy the environment file:
   ```bash
   cp .env.example .env
   ```
   On Windows:
   ```bash
   copy .env.example .env
   ```
4. Open `.env` and update your MySQL password:
   ```env
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=YOUR_MYSQL_PASSWORD_HERE
   DB_NAME=pr_cabs
   PORT=5000
   ADMIN_PASSWORD=prcabs2024
   JWT_SECRET=change_this_to_a_random_string
   ```

---

## Step 4 — Install Backend Dependencies

```bash
cd backend
npm install
```

This installs: Express, mysql2, jsonwebtoken, bcryptjs, cors, dotenv, morgan, nodemon, openai

---

## Step 5 — Start Backend Server

```bash
npm run dev
```

You should see:
```
✅  MySQL connected to database: pr_cabs
🚗  PR Cabs API Server
    URL:      http://localhost:5000
    Health:   http://localhost:5000/api/healthz
```

Test it: Open http://localhost:5000/api/healthz in your browser

---

## Step 6 — Install Frontend Dependencies

Open a **NEW terminal** (click the + button in VS Code terminal):

```bash
cd frontend
npm install
```

This installs: React, Vite, Tailwind CSS, Framer Motion, Recharts, Leaflet, React Router, Axios, TanStack Query

---

## Step 7 — Start Frontend

```bash
npm run dev
```

You should see:
```
  VITE v5.x  ready in xxx ms
  ➜  Local:   http://localhost:3000/
```

Open **http://localhost:3000** in your browser 🎉

---

## Step 8 — Login to Dashboard

1. Click **Owner Login** on the homepage (or go to http://localhost:3000/login)
2. Enter password: **prcabs2024**
3. You'll be redirected to the dashboard

---

## Optional — AI Assistant Setup

To enable real AI responses:

1. Get an API key from https://platform.openai.com/api-keys
2. Open `backend/.env`
3. Replace `sk-your-openai-api-key-here` with your actual key:
   ```env
   OPENAI_API_KEY=sk-proj-...your-key-here...
   ```
4. Restart the backend: Ctrl+C, then `npm run dev`

The AI button (🚗) appears in the bottom-right corner of every page.

---

## Troubleshooting

### ❌ "Connection refused" on backend start
- Make sure MySQL is running (check MySQL Workbench)
- Check your DB_PASSWORD in `.env`
- Try: `mysql -u root -p` to verify credentials

### ❌ "Module not found" errors
- Run `npm install` again in both `backend/` and `frontend/` folders

### ❌ Frontend shows blank page
- Check the browser console (F12) for errors
- Make sure backend is running on port 5000
- Check if vite proxy is configured correctly in `vite.config.js`

### ❌ Map not loading
- The map uses OpenStreetMap — requires internet connection
- Check if Leaflet CSS is loaded (see `index.html`)

### ❌ "Database pr_cabs not found"
- Re-run the SQL script in MySQL Workbench
- Make sure `DB_NAME=pr_cabs` in your `.env`

---

## Project Commands Reference

```bash
# Backend
cd backend
npm run dev      # Start with auto-reload (development)
npm start        # Start without auto-reload (production)

# Frontend
cd frontend
npm run dev      # Start Vite dev server
npm run build    # Build for production
npm run preview  # Preview production build
```

---

## Database Commands

```sql
-- View all bookings
SELECT * FROM pr_cabs.bookings;

-- Count by status
SELECT status, COUNT(*) FROM pr_cabs.bookings GROUP BY status;

-- Total earnings
SELECT SUM(fare) FROM pr_cabs.bookings WHERE status = 'completed';

-- Reset and re-seed
DROP DATABASE pr_cabs;
SOURCE /path/to/pr_cabs.sql;
```
