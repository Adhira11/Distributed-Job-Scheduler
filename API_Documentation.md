Distributed Job Scheduler API Documentation

1. Register User
Endpoint
POST /api/auth/register
Description

Registers a new user into the system.

Authentication

No

Request Body
{
  "fullName":"Adhira",
  "email":"adhira@gmail.com",
  "password":"123456"
}
Response
{
  "success":true,
  "message":"User registered successfully"
}
2. Login
Endpoint
POST /api/auth/login
Description

Authenticates the user and returns a JWT token.

Authentication

No

Request
{
  "email":"adhira@gmail.com",
  "password":"123456"
}
Response
{
  "success":true,
  "token":"JWT_TOKEN"
}
3. Create Project
Endpoint
POST /api/projects
Authentication

JWT Required

Request
{
  "name":"Distributed Scheduler",
  "description":"Internship Project",
  "organizationId":1
}
Response
{
  "id":1,
  "name":"Distributed Scheduler"
}
4. Get Projects
Endpoint
GET /api/projects
Authentication

JWT Required

Response
[
  {
    "id":1,
    "name":"Distributed Scheduler"
  }
]
5. Create Queue
Endpoint
POST /api/queues
Authentication

JWT Required

Request
{
  "name":"Email Queue",
  "priority":"HIGH",
  "concurrency":2,
  "projectId":1,
  "retryPolicyId":1
}
Response
{
  "id":2,
  "name":"Email Queue"
}
6. Get Queues
Endpoint
GET /api/queues
Authentication

JWT Required

Response
[
  {
    "id":1,
    "name":"Email Queue"
  }
]
7. Create Job
Endpoint
POST /api/jobs
Authentication

JWT Required

Request
{
  "title":"Generate Monthly Report",
  "payload":{
      "report":"July"
  },
  "queueId":2,
  "priority":1
}
Response
{
  "id":4,
  "status":"QUEUED"
}
8. Get Jobs
Endpoint
GET /api/jobs
Authentication

JWT Required

Response
[
  {
    "title":"Generate Monthly Report",
    "status":"COMPLETED"
  }
]
9. Register Worker
Endpoint
POST /api/workers
Authentication

JWT Required

Request
{
  "name":"Worker-1"
}
Response
{
  "success":true
}
10. Worker Heartbeat
Endpoint
POST /api/workers/heartbeat
Authentication

JWT Required

Request
{
  "workerId":1
}
Response
{
  "success":true,
  "message":"Heartbeat received"
}
11. Get Workers
Endpoint
GET /api/workers
Authentication

JWT Required

Response
{
  "success":true,
  "workers":[]
}
12. Dashboard
Endpoint
GET /api/dashboard
Authentication

JWT Required

Response
{
    "totalJobs":4,
    "completedJobs":4,
    "queuedJobs":0,
    "totalWorkers":1
}
Authentication Header

Every protected API requires

Authorization

Bearer <JWT_TOKEN>
Technologies
Node.js
Express.js
Prisma ORM
MySQL
JWT
React
Axios