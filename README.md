# Backend Assignment – Quote Management API

## Overview

This project is a RESTful backend service built using **Node.js**, **Express**, **TypeScript**, **Prisma ORM**, and **SQLite**.

It allows users to:

* Create quote requests
* Retrieve all quotes
* Retrieve a quote by ID
* Update quote status
* Analyze quotes using a mocked FastAPI service

The project follows a layered architecture with Controllers, Services, Repositories, and Prisma ORM.

---

## Tech Stack

* Node.js
* Express.js
* TypeScript
* Prisma ORM
* SQLite
* Zod (Validation)

---

## Project Structure

```
src/
│
├── controllers/
├── middleware/
├── prisma/
├── repositories/
├── routes/
├── services/
├── utils/
├── validators/
├── app.ts
└── server.ts
```

---

## Installation

Clone the repository

```bash
git clone <repository-url>
cd backend-assignment
```

Install dependencies

```bash
npm install
```

Generate Prisma Client

```bash
npx prisma generate
```

Create the database

```bash
npx prisma db push
```

Start the development server

```bash
npm run dev
```

Server runs on:

```
http://localhost:3000
```

---

## API Endpoints

### Create Quote

```
POST /quotes
```

Creates a new quote request.

---

### Get All Quotes

```
GET /quotes
```

Supports pagination:

```
GET /quotes?page=1&limit=5
```

---

### Get Quote By ID

```
GET /quotes/:id
```

Returns a quote along with its associated analysis.

---

### Update Quote Status

```
PATCH /quotes/:id/status
```

Request Body

```json
{
  "status": "Completed"
}
```

---

### Analyze Quote

```
POST /quotes/:id/analyze
```

Calls a mocked FastAPI service, stores the analysis result, and returns the updated quote.

---

## Validation

Input validation is implemented using **Zod**.

The API validates:

* Required fields
* Positive estimated value
* Valid quote status

---

## Architecture

```
Client
   │
   ▼
Routes
   │
   ▼
Controllers
   │
   ▼
Services
   │
   ▼
Repositories
   │
   ▼
Prisma ORM
   │
   ▼
SQLite
```

---

## Bonus Features

* Logging middleware
* Pagination
* Mock FastAPI integration

---

## Mock FastAPI Service

Since a real FastAPI service was not provided, a mock service simulates the AI analysis.

Example response:

```json
{
  "risk": "Medium",
  "confidence": 91,
  "missing_items": [
    "Structural drawings",
    "Load requirements"
  ]
}
```

This mock can later be replaced with a real HTTP request without affecting the rest of the application.

---

## Screenshots

Include screenshots for:

* POST /quotes
* GET /quotes
* GET /quotes/:id
* PATCH /quotes/:id/status
* POST /quotes/:id/analyze

---

## Author

Nilaksh Parihar
