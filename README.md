# CommunityHub API

**Week 11 Assignment — Database Integration & Authentication**

A RESTful API for a community platform built with Node.js, Express, MongoDB, and JWT authentication. Features full CRUD operations for posts and comments, user registration/login, protected routes, and role-based authorization.

---

## Features

- **User Authentication** — Register, login, and JWT-protected routes
- **Password Security** — Bcrypt hashing with salt rounds
- **Posts API** — Full CRUD with filtering, sorting, pagination, and text search
- **Comments API** — Nested comments under posts with author population
- **Authorization** — Users can only edit/delete their own content; admins have full access
- **Data Persistence** — MongoDB Atlas with Mongoose ODM
- **Input Validation** — Custom middleware for posts and registration
- **Error Handling** — Centralized async error handling with custom ApiError class
- **Request Logging** — HTTP method, URL, and timestamp logging

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Runtime | Node.js |
| Framework | Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Auth | JWT (jsonwebtoken) |
| Password Hashing | bcryptjs |
| Environment | dotenv |

---

## Getting Started

### Prerequisites

- Node.js v18+
- MongoDB Atlas account (free tier)
- Postman, Thunder Client, or curl

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/SyntaxSage-tech1/Iyf-s10-week-11-SyntaxSage-tech1.git
   cd Iyf-s10-week-11-SyntaxSage-tech1
