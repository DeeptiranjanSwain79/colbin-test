# Colbin Full Stack Developer Assignment 

Full-stack web application built with **Node.js/Express (backend)** and **React (frontend)**.  
Supports authentication (JWT) and modern UI.

## 🚀 Project Structure

store/
├── backend/ # Node.js + Express + MongoDB
├── frontend/ # React + Material UI

## 🛠️ Setup Instructions

### 1. Clone the Repository
```bash
git clone https://github.com/DeeptiranjanSwain79/colbin-test.git
cd colbin-test
````

---

### 2. Backend Setup

```bash
cd backend
npm install
npm run dev
```

The backend will start on the port you define in `.env` (default: **5000**).
The `.env` is provided to you with the form submissioin.

---

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will start on **[http://localhost:5173](http://localhost:5173)**

---

## ⚙️ Environment Variables

Create a `.env` file inside **backend/** with the following:

```env
# Server
PORT=5000
API_VERSION=v1

# Database
DB_URI=your_mongodb_connection_uri

# Auth
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=150d
SECRET_KEY=your_secret_key
```

---

## 📦 Scripts

### Backend

- `npm run dev` → run backend in development with nodemon
- `npm start` → run backend in production

### Frontend

- `npm run dev` → run frontend in development
- `npm run build` → build frontend for production

---
