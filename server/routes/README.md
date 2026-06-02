# Lost & Found System
**Zambia University College of Technology**
Full-Stack Web Development — Final Course Project

**Student:** Martin Muloshi
**Submission Deadline:** 29 May 2026

---

## Project Overview

The Lost & Found System is a full-stack web application designed to help
students and staff at ZUT Technology report and recover lost items on campus.
Users can register, log in, report lost or found items with images, search and
filter items, and mark items as claimed once recovered.

---

## Technologies Used

| Layer | Technology |
|-------|-----------|
| Frontend | React.js + Vite |
| Backend | Express.js (Node.js) |
| Database | PostgreSQL |
| Authentication | JWT + bcryptjs |
| File Upload | Multer |
| HTTP Client | Axios |

---

## Features

- User Registration and Login with JWT authentication
- Report lost or found items with title, description, category, location and contact
- Upload images for reported items
- Browse all items on the dashboard
- Search items by title, description or location
- Filter items by status — Lost, Found, Claimed
- Filter items by category
- View full item details
- Mark items as Claimed
- Delete your own reported items
- Responsive design

---

## Project Structure

lost-and-found/
├── client/                  # React + Vite frontend
│   └── src/
│       ├── api/             # Axios API calls
│       ├── components/      # Reusable components
│       ├── context/         # Auth context
│       ├── pages/           # App pages
│       └── hooks/           # Custom hooks
└── server/                  # Express.js backend
├── controllers/         # Business logic
├── db/                  # Database pool and schema
├── middleware/          # Auth middleware
├── routes/              # API routes
└── uploads/             # Uploaded images

---

## Database Schema

### users
| Column | Type | Description |
|--------|------|-------------|
| id | SERIAL | Primary key |
| name | VARCHAR | Full name |
| email | VARCHAR | Unique email |
| password | VARCHAR | Hashed password |
| created_at | TIMESTAMP | Date created |

### items
| Column | Type | Description |
|--------|------|-------------|
| id | SERIAL | Primary key |
| title | VARCHAR | Item title |
| description | TEXT | Item description |
| category | VARCHAR | Item category |
| status | VARCHAR | lost / found / claimed |
| location | VARCHAR | Where it was lost/found |
| contact | VARCHAR | Reporter contact info |
| image_url | VARCHAR | Uploaded image path |
| user_id | INTEGER | Foreign key to users |
| created_at | TIMESTAMP | Date reported |

---

## Setup Instructions

### Prerequisites
- Node.js v18+
- PostgreSQL 18

### 1. Clone or download the project

### 2. Setup the database
Open PostgreSQL and run the contents of `server/db/schema.sql`

### 3. Configure environment variables
Create `server/.env`:

DB_HOST=localhost
DB_PORT=5432
DB_NAME=lostandfound
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=supersecretkey123
PORT=5000

### 4. Install and run the backend
```bash
cd server
npm install
node index.js
```

### 5. Install and run the frontend
```bash
cd client
npm install
npm run dev
```

### 6. Open in browser

http://localhost:5174

---

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login user |
| GET | /api/auth/me | Get current user |

### Items
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/items | Get all items |
| GET | /api/items/:id | Get single item |
| POST | /api/items | Create item |
| PUT | /api/items/:id | Update item |
| DELETE | /api/items/:id | Delete item |
| PATCH | /api/items/:id/claim | Mark as claimed |

### Upload
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/upload | Upload image |

---

## Screenshots

> Dashboard, Login, Register, Report Item, and Item Detail pages
> demonstrated during presentation.

---

*Developed by Martin Muloshi — ZUT Technology, 2026*