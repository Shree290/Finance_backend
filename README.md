# Finance Backend — Role Based Access Control

A backend service for managing financial records with **role-based access control**, authentication, validation, and dashboard summaries.
The project is built using **Node.js, Express, Prisma, and PostgreSQL**.

This backend demonstrates clean architecture, middleware-driven authorization, and aggregated dashboard APIs.

---

# Features

* User authentication using JWT
* Role based access (ADMIN, ANALYST, VIEWER)
* Financial records CRUD
* Dashboard summary API
* Zod validation middleware
* Prisma ORM + PostgreSQL
* Jest + Supertest testing
* Clean controller-based architecture

---

# Tech Stack

* Node.js
* Express.js
* Prisma ORM
* PostgreSQL
* JWT Authentication
* Zod Validation
* Jest
* Supertest

---

# Project Architecture

The project follows layered architecture:

Route → Middleware → Controller → Prisma → Database

### Routes

Routes define API endpoints and attach middleware.

Example:

```js
router.post(
"/records",
auth,
role("ADMIN"),
validate(recordSchema),
ctrl.create
)
```

---

### Middleware

The system uses three middleware layers:

Auth Middleware

* verifies JWT token
* extracts user info
* attaches `req.user`

Role Middleware

* checks user role
* restricts access

Validation Middleware

* validates request body
* ensures correct schema

---

### Controllers

Controllers handle business logic.

Responsibilities:

* database queries
* aggregation
* formatting response

Example:

```js
exports.create = async (req,res)=>{
const record = await prisma.record.create({
data:req.body
})
res.json(record)
}
```

---

### Prisma Layer

Prisma handles:

* CRUD operations
* aggregation
* filtering
* relations

---

# Roles

### ADMIN

* create records
* update records
* delete records
* view records
* dashboard access

### ANALYST

* view records
* dashboard access

### VIEWER

* read-only access

Role is embedded inside JWT and verified on each request.

---

# API Documentation

## Auth APIs

### Register

POST /auth/register

```json
{
"name":"admin",
"email":"admin@test.com",
"password":"123456",
"role":"ADMIN"
}
```

---

### Login

POST /auth/login

Response:

```json
{
"token":"JWT_TOKEN"
}
```

Use token:

```
Authorization: Bearer TOKEN
```

---

# Records APIs

### Create Record (ADMIN)

POST /records

```json
{
"amount":500,
"type":"EXPENSE",
"category":"food",
"date":"2026-04-05"
}
```

---

### Get Records

GET /records

---

### Delete Record

DELETE /records/:id

---

# Dashboard API

GET /dashboard

Response:

```json
{
"totalIncome":5000,
"totalExpense":2000,
"balance":3000
}
```

This endpoint returns aggregated financial summary.

---

# Validation

Request validation implemented using Zod:

* amount must be positive
* type enum validation
* category required
* date required

Validation middleware runs before controller execution.

---

# Testing

Testing implemented using Jest + Supertest.

Tests cover:

* user registration
* login
* authentication
* role-based access
* protected routes
* record creation

Run tests:

```
npm test
```

---

# Project Structure

```
src
 ├── controllers
 ├── middleware
 ├── routes
 ├── validators
 ├── prisma.js
 └── app.js

tests
prisma
server.js
```

---

# Setup Instructions

## Install dependencies

```
npm install
```

## Create environment file

Create `.env`

```
DATABASE_URL="postgresql://postgres:password@localhost:5432/finance"
JWT_SECRET="secret"
PORT=3000
```

## Run migrations

```
npx prisma migrate dev
```

## Start server

```
npm run dev
```

---

# Security

* JWT authentication
* Role based authorization
* input validation
* protected routes
* environment variables

---

# Original Design Decisions

This project was implemented with a custom architecture to ensure modularity and scalability.

Design choices:

* controller-based structure
* middleware-driven RBAC
* Zod validation layer
* Prisma ORM integration
* Supertest API testing
* JWT role embedding
* layered separation of concerns

The request flow:

Route → Auth → Role → Validation → Controller → Prisma → Database

This ensures:

* clean separation of concerns
* secure endpoints
* maintainable codebase
* scalable architecture

All modules were implemented manually without using boilerplate generators.

---

# Run Server

```
npm run dev
```

---

# Run Tests

```
npm test
```
