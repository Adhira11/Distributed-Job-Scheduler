# Distributed Job Scheduler

A distributed background job scheduler built using **React, Node.js, Express.js, Prisma ORM, and MySQL**.

---

## Features

- User Authentication (JWT)
- Project Management
- Queue Management
- Job Scheduling
- Worker Registration
- Worker Heartbeat Monitoring
- Automatic Background Job Execution
- Dashboard Analytics
- Modern React UI

---

## Tech Stack

### Frontend
- React
- Vite
- Axios
- React Router

### Backend
- Node.js
- Express.js
- Prisma ORM

### Database
- MySQL

### Authentication
- JWT

---

## Project Structure

```
Distributed-Job-Scheduler
│
├── backend
│   ├── controllers
│   ├── routes
│   ├── middleware
│   ├── scheduler
│   ├── workers
│   └── prisma
│
├── frontend
│   ├── components
│   ├── pages
│   ├── services
│   └── assets
```

---

## Installation

Clone the repository

```bash
git clone https://github.com/Adhira11/Distributed-Job-Scheduler.git
```

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## API Endpoints

### Authentication

- POST /api/auth/register
- POST /api/auth/login

### Projects

- GET /api/projects
- POST /api/projects

### Queues

- GET /api/queues
- POST /api/queues

### Jobs

- GET /api/jobs
- POST /api/jobs

### Workers

- GET /api/workers
- POST /api/workers
- POST /api/workers/heartbeat

### Dashboard

- GET /api/dashboard

---

## Scheduler Workflow

User Login

↓

Create Project

↓

Create Queue

↓

Register Worker

↓

Submit Job

↓

Scheduler Picks Job

↓

Worker Executes Job

↓

Dashboard Updates

---

## Author

**Adhira Srikanth**

SRM Institute of Science and Technology

Department of Computer Science and Engineering
