# Pulse BE — REST API

A Node.js + Express + MySQL REST API for the Pulse application.

---

## Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [MySQL](https://www.mysql.com/) or [MariaDB](https://mariadb.org/)
- [npm](https://www.npmjs.com/)

---

## Installation

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd pulse-be
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up the database

Open your MySQL/MariaDB client (e.g. phpMyAdmin or MySQL CLI) and import the provided SQL file:

```bash
mysql -u root -p pulseapp < pulseapp.sql
```

Or via MySQL CLI:

```sql
CREATE DATABASE pulseapp;
USE pulseapp;
SOURCE pulseapp.sql;
```

### 4. Configure environment variables

Copy the example env file and fill in your values:

```bash
cp .env.example .env
```

Edit `.env`:

```env
PORT=3000
DB_HOST=127.0.0.1
DB_PORT=3307
DB_USER=root
DB_PASSWORD=your_db_password
DB_NAME=pulseapp
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRES_IN=7d
```

### 5. Start the server

**Development** (with auto-reload):

```bash
npm run dev
```

**Production:**

```bash
npm start
```

The server will be running at `http://localhost:3000`.

---

## API Overview

All protected routes require a `Bearer` token in the `Authorization` header:

```
Authorization: Bearer <token>
```

### Auth

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and receive JWT |

### Users

| Method | Endpoint | Role |
|--------|----------|------|
| GET | `/api/users/me` | Any |
| PUT | `/api/users/me` | Any |
| GET | `/api/users/` | Admin |
| DELETE | `/api/users/:id` | Admin |

### Patients

| Method | Endpoint | Role |
|--------|----------|------|
| GET | `/api/patients/me` | Patient |
| PUT | `/api/patients/me` | Patient |
| GET | `/api/patients/` | Admin, Respondent |
| GET | `/api/patients/:id` | Admin, Respondent |

### Responders

| Method | Endpoint | Role |
|--------|----------|------|
| GET | `/api/responders/me` | Respondent |
| PUT | `/api/responders/me` | Respondent |
| GET | `/api/responders/online` | Any |
| GET | `/api/responders/` | Admin |

### Cases

| Method | Endpoint | Role |
|--------|----------|------|
| POST | `/api/cases/` | Patient |
| GET | `/api/cases/my` | Patient |
| GET | `/api/cases/` | Admin, Respondent |
| GET | `/api/cases/:id` | Any |
| PUT | `/api/cases/:id` | Admin, Respondent |
| DELETE | `/api/cases/:id` | Admin |

---

## User Roles

| Role | Description |
|------|-------------|
| `Patient` | Can create cases and manage their own patient profile |
| `Respondent` | Can view cases, patients, and manage their responder profile |
| `Admin` | Full access to all resources |

---

## Project Structure

```
pulse-be/
├── server.js
├── .env.example
├── package.json
├── pulseapp.sql
└── src/
    ├── config/
    │   └── db.js
    ├── middleware/
    │   └── auth.js
    ├── controllers/
    │   ├── authController.js
    │   ├── userController.js
    │   ├── patientController.js
    │   ├── responderController.js
    │   └── caseController.js
    └── routes/
        ├── auth.js
        ├── users.js
        ├── patients.js
        ├── responders.js
        └── cases.js
```
