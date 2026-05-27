# PR Cabs — Premium Cab Booking Platform

A complete full-stack DBMS project built with **React**, **Node.js/Express**, and **MySQL**.

---

## Project Structure

```
PR-Cabs/
├── frontend/          React + Vite + Tailwind frontend
├── backend/           Node.js + Express REST API
├── database/          MySQL schema and seed data
├── assets/            Project assets and screenshots
├── README.md          This file
└── setup.md           Step-by-step setup guide
```

---

## Quick Start

### 1. MySQL Setup
Open **MySQL Workbench**, then:
```sql
-- Option A: Import the full dump (recommended)
SOURCE /path/to/PR-Cabs/database/pr_cabs.sql;

-- Option B: Run schema + data separately
SOURCE /path/to/PR-Cabs/database/schema.sql;
SOURCE /path/to/PR-Cabs/database/sample_data.sql;
```

### 2. Backend Setup
```bash
cd backend
cp .env.example .env
# Edit .env with your MySQL password
npm install
npm run dev
```
Backend runs at: **http://localhost:5000**

### 3. Frontend Setup
Open a **new terminal**:
```bash
cd frontend
npm install
npm run dev
```
Frontend runs at: **http://localhost:3000**

---

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page — hero, pricing, features |
| `/book` | Booking form with live map preview |
| `/login` | Owner portal login |
| `/dashboard` | Fleet management dashboard |
| `/dashboard/analytics` | Charts & analytics |

---

## Default Credentials

| Field | Value |
|-------|-------|
| Admin Password | `prcabs2024` |
| MySQL DB | `pr_cabs` |
| Backend Port | `5000` |
| Frontend Port | `3000` |

---

## API Endpoints

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/healthz` | Health check |
| POST | `/auth/login` | Admin login |
| GET | `/auth/verify` | Verify JWT token |
| GET | `/bookings` | List bookings |
| POST | `/bookings` | Create booking |
| GET | `/bookings/stats` | Dashboard stats |
| GET | `/bookings/analytics` | Charts data |
| PATCH | `/bookings/:id` | Update booking |
| DELETE | `/bookings/:id` | Delete booking |
| GET | `/drivers` | List drivers |
| GET | `/vehicles` | List vehicles |
| POST | `/ai/chat` | AI assistant |

---

## Features

- 🚗 **Booking System** — Full CRUD with real-time fare calculation
- 📊 **Analytics Dashboard** — Area chart, pie chart, bar charts with Recharts
- 🗺️ **Live Map** — Leaflet.js + OpenStreetMap route preview (no API key!)
- 🤖 **AI Assistant** — Floating chat widget (OpenAI GPT-4o-mini)
- 🔐 **Auth System** — JWT-based admin login
- 🌙 **Dark Theme** — Premium dark UI with glassmorphism
- 📱 **Responsive** — Mobile-first, works on all screen sizes

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite 5, Tailwind CSS 3 |
| Animations | Framer Motion |
| Charts | Recharts |
| Map | Leaflet.js + OpenStreetMap (free) |
| Routing | React Router v6 |
| Data Fetching | TanStack React Query + Axios |
| Backend | Node.js 18+, Express 4 |
| Database | MySQL 8+ with mysql2 driver |
| Auth | JWT (jsonwebtoken) + bcryptjs |
| AI | OpenAI GPT-4o-mini (optional) |
