# E-Commerce Platform - Minimal & Modern

A full-stack, production-ready e-commerce platform built with the MERN stack (MongoDB, Express, React, Node.js) and Vite + Tailwind CSS. Features Razorpay integration, JWT authentication, and a modern, minimalist design system.

## Features
- **Modern UI**: Clean, aesthetic, minimal UI inspired by high-end design systems.
- **Authentication**: JWT & bcrypt powered secure login/register.
- **Cart & State Management**: Global state handling using Zustand.
- **Checkout Flow**: Real-time integration with Razorpay.
- **Admin Dashboard**: Full CRUD capabilities for products.
- **Order Tracking**: Order history available on user profile.

## Tech Stack
- **Frontend**: React, Vite, Tailwind CSS, Zustand, Framer Motion, React Router.
- **Backend**: Node.js, Express, MongoDB (Mongoose), Razorpay SDK, JSON Web Tokens.
- **Security**: BCrypt hashing, `helmet` (HTTP Headers), `express-mongo-sanitize` (NoSQL Injection Prevention), `express-rate-limit` (DDoS Mitigation), and `express-validator` (Input Sanitization).

## Architecture & Folder Structure
- `/backend`: Node.js API with Express. Contains Controllers, Models, Routes, and Configs.
- `/frontend`: React application configured with Vite. Contains Components, Pages, State Stores, and API configurations.

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB running locally or a MongoDB Atlas URI
- A Razorpay account for API Keys

### 1. Database & Backend Configuration
1. Navigate to the `backend` folder:
   ```bash
   cd d:\e-comm\backend
   ```
2. Create or verify the `.env` file exists:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/ecommerce-db
   JWT_SECRET=your_super_secret_jwt_key
   RAZORPAY_KEY_ID=your_razorpay_key_id
   RAZORPAY_KEY_SECRET=your_razorpay_key_secret
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. **Seed the Database** (Optional but recommended):
  To populate the database with an Admin user (`admin@example.com` / `password123`), a test User (`john@example.com` / `password123`) and sample aesthetic products, run:
   ```bash
   node seeder.js
   ```

### 2. Frontend Configuration
1. Navigate to the `frontend` folder:
   ```bash
   cd d:\e-comm\frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

### 3. Running the Application Locally
You will need two terminal windows.
1. **Start Backend**:
   ```bash
   cd backend
   npm run dev
   ```
   *(Server will run on `http://localhost:5000`)*

2. **Start Frontend**:
   ```bash
   cd frontend
   npm run dev
   ```
   *(Frontend will proxy API requests automatically to `5000` thanks to Vite's proxy setting)*

### Default Testing Credentials
- **Admin User**: `admin@example.com` / `password123`
- **Standard User**: `john@example.com` / `password123`

---
*Built via Antigravity AI.*
