# Bio-Med Inventory Tracker

A secure inventory tracking system built with the **MERN stack (MongoDB, Express, React, Node.js)** using **TypeScript** and **Docker**.
This project allows medical facilities to monitor sensitive medicines and automatically highlight items stored at **unsafe temperatures**.

The application demonstrates:

* **Secure authentication using JWT**
* **Protected API routes**
* **Inventory monitoring**
* **Temperature safety alerts**
* **Dockerized deployment with persistent MongoDB storage**

---

# Project Overview

Medical facilities must ensure medicines are stored within safe temperature ranges.
This application provides a **dashboard to track medicines and detect unsafe storage conditions**.

### Key Features

* View all medicines in inventory
* Highlight medicines stored above **25°C**
* Secure login for authorized staff
* Protected route to add new medicine records
* Docker-based deployment
* MongoDB data persistence using Docker volumes

---

# Technology Stack

## Backend

* Node.js
* Express.js
* TypeScript
* MongoDB
* Mongoose
* JSON Web Token (JWT)

## Frontend

* React 19
* TypeScript
* TailwindCSS
* Vite

## DevOps

* Docker
* Docker Compose
* MongoDB Docker Volume

---

# Project Structure

```
bio-med-inventory-tracker
│
├── client/              # React frontend
│
├── server/              # Node.js backend
│
├── docker-compose.yml   # Service orchestration
│
└── README.md
```

---

# API Endpoints

## Authentication

### Login

```
POST /api/auth/login
```

Body:

```
{
  "username": "admin",
  "password": "admin123"
}
```

Returns a **JWT token**.

---

## Inventory

### Get Inventory (Public)

```
GET /api/inventory
```

Returns all medicine records.

---

### Add Medicine (Protected)

```
POST /api/inventory
```

Header:

```
Authorization: Bearer <JWT_TOKEN>
```

Body Example:

```
{
  "batchId": "BATCH001",
  "name": "Insulin",
  "expiryDate": "2027-01-01",
  "storageTemp": 30
}
```

---

# Temperature Safety Logic

If a medicine has:

```
storageTemp > 25°C
```

The dashboard will display:

```
High Temp Warning
```

The row will be **highlighted in red** to alert staff.

---

# Admin Account

An admin account is automatically created when the backend starts.

Default credentials:

```
username: admin
password: admin123
```

This is handled through a **database seeding script** that checks if an admin user exists and creates one if necessary.

---

# Running the Project (Docker)

Make sure the following are installed:

* Docker
* Docker Compose

---

## Step 1 — Clone the Repository

```
git clone <repository-url>
cd bio-med-inventory-tracker
```

---

## Step 2 — Start the Application

Run:

```
docker-compose up --build
```

Docker will start:

* MongoDB
* Backend server
* Frontend client

---

## Step 3 — Open the Application

Frontend:

```
http://localhost:5173
```

Backend API:

```
http://localhost:3000
```

---

# MongoDB Data Persistence

MongoDB uses a **Docker volume**:

```
mongo-data
```

This ensures that **data is preserved even if containers are destroyed**.

---

# Important Note About Port 5000

Port **5000** is intentionally avoided.

Recent versions of macOS (Monterey, Ventura, Sonoma, etc.) use port **5000** for the **AirPlay Receiver** service, which can cause conflicts when running backend servers.

Therefore the backend runs on:

```
PORT 3000
```

---

# Development Commit Progression

The repository history follows this progression:

1. Backend setup with TypeScript and MongoDB
2. JWT authentication middleware
3. Inventory API with MVC architecture
4. React dashboard and temperature warning logic
5. Dockerization with Docker Compose and MongoDB volume

---

# Author

Technical Assessment Submission
MERN Stack Developer
