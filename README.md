# 📇 Contact Manager

A modern full-stack Contact Manager application built with **React**, **TypeScript**, **Express.js**, **PostgreSQL**, **Prisma ORM**, **Docker**, and **Tailwind CSS**. The application allows users to create, search, update, and delete contacts through a clean, responsive, and user-friendly interface.

---

## ✨ Features

* Create new contacts
* View all contacts
* Update existing contacts
* Delete contacts
* Search contacts by first name
* Responsive UI built with Tailwind CSS
* Backend validation using Zod
* Global error handling
* Duplicate email detection
* RESTful API architecture

---

## 🛠 Tech Stack

### Frontend

* React
* TypeScript
* Tailwind CSS
* Fetch API
* React Icons

### Backend

* Node.js
* Express.js
* TypeScript
* Prisma ORM
* PostgreSQL
* Docker
* Zod Validation

---

## 🏛 Architecture

### Backend

```
Controller
     │
     ▼
Service
     │
     ▼
Repository
     │
     ▼
Prisma ORM
     │
     ▼
PostgreSQL
```

### Project Structure

```
ContactManagerApp
│
├── backend
│   ├── prisma
│   ├── src
│   │   ├── controllers
│   │   ├── services
│   │   ├── repositories
│   │   ├── routes
│   │   ├── middleware
│   │   ├── utils
│   │   └── schemas
│   └── Dockerfile
│
├── frontend
│   ├── src
│   │   ├── api
│   │   ├── components
│   │   ├── pages
│   │   └── types
│   └── Dockerfile
│
└── docker-compose.yml
```

---

## 🚀 Getting Started

### Clone Repository

```bash
git clone <repository-url>
cd ContactManagerApp
```

---

### Backend Setup

Install dependencies

```bash
cd backend
npm install
```

Create a `.env` file

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/contact_manager?schema=public"
PORT=5000
```

Start PostgreSQL

```bash
docker compose up -d postgres
```

Generate Prisma Client

```bash
npx prisma generate
```

Run Migrations

```bash
npx prisma migrate dev
```

Start Backend

```bash
npm run dev
```

---

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## 🐳 Docker

The project includes Docker configuration for PostgreSQL and can be extended to run the frontend and backend in containers.

Start PostgreSQL

```bash
docker compose up -d postgres
```

Stop containers

```bash
docker compose down
```

Rebuild containers

```bash
docker compose up --build
```

---

## 📡 API Endpoints

| Method | Endpoint                | Description                   |
| ------ | ----------------------- | ----------------------------- |
| GET    | `/contacts`             | Get all contacts              |
| GET    | `/contacts?search=john` | Search contacts by first name |
| POST   | `/contacts`             | Create a contact              |
| PATCH  | `/contacts/:id`         | Update a contact              |
| DELETE | `/contacts/:id`         | Delete a contact              |

---

## 📚 Concepts Practiced

* REST API Development
* Repository Pattern
* Service Layer
* Controller Layer
* Prisma ORM
* PostgreSQL
* Docker
* TypeScript
* Zod Validation
* Global Error Handling
* Async Error Handling
* CRUD Operations
* Search Functionality
* React State Management
* Fetch API
* Tailwind CSS
* Responsive Design

---

## 🔮 Future Improvements

* Toast notifications
* Debounced search
* Pagination
* Sorting and filtering
* Contact avatars
* Authentication & authorization
* Unit testing
* Deployment with Docker

---

## 📸 Screenshots

Add screenshots of:

* Home Page
* Create Contact
* Edit Contact
* Search Results

---

## 👨‍💻 Author

**Mehedi Kaisar Pulak**

