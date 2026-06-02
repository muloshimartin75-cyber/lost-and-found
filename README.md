# ZUT Lost & Found System

A full-stack web application for Zambia University College of Technology that allows students to report and find lost items on campus.

## Tech Stack
- **Frontend:** React.js (Vite)
- **Backend:** Express.js (Node.js)
- **Database:** PostgreSQL

## Features
- ✅ User Authentication (Register / Login / JWT)
- ✅ Report lost or found items with image upload
- ✅ Browse all items with filters (status, category, search)
- ✅ View item details with contact info
- ✅ Comment on items
- ✅ Mark items as claimed
- ✅ Manage your own reported items (CRUD)
- ✅ Responsive React frontend

## Setup Instructions

### 1. Database
Create a PostgreSQL database and run the schema:
```sql
CREATE DATABASE lostfound;
\c lostfound
\i server/db/schema.sql
```

### 2. Server
```bash
cd server
cp .env.example .env
# Fill in your DB credentials in .env
npm install
npm start
```

### 3. Client
```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173

## API Endpoints
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/auth/register | No | Register new user |
| POST | /api/auth/login | No | Login |
| GET | /api/auth/me | Yes | Get current user |
| GET | /api/items | No | Get all items (filterable) |
| GET | /api/items/:id | No | Get item + comments |
| POST | /api/items | Yes | Report new item |
| PUT | /api/items/:id | Yes | Update item |
| DELETE | /api/items/:id | Yes | Delete item |
| PATCH | /api/items/:id/claim | Yes | Mark as claimed |
| POST | /api/items/:id/comments | Yes | Add comment |
| DELETE | /api/items/:id/comments/:cid | Yes | Delete comment |
| POST | /api/upload | Yes | Upload image |
