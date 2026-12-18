# Assignment-8: AI-Powered Blood Bank & Donor Triage System

**Author:** Dhruv Tomar  
**GitHub Repository:** https://github.com/dhruvtomar2006-debug/web-ass-8-  
**Base Open-Source Project:** https://github.com/dhruvtomar2006-debug/BLOOD_BANK (MIT License)  

## Startup Inspiration & Problem Statement
Inspired by recent AI-enabled healthtech & blood-supply logistics startups (such as **Bagmo** and **e-RaktKosh** digital blood bank initiatives), this project solves fragmented blood inventory tracking, manual donor eligibility checks, and slow emergency blood-group compatibility matching.

## Meaningful AI Implementation
- **AI Blood Bank & Triage Assistant (`/api/ai/assist`)**: Powered by **Google Gemini 2.5 Flash**, grounded in real-time MongoDB `BloodStock` and `BloodRequest` data.
- Provides instant natural-language answers on low-stock alerts, ABO/Rh compatibility fallbacks, emergency request triage, and donor eligibility rules, with an automatic offline fallback if the API key is unavailable.

## Future Scope
- Automated SMS/WhatsApp alerts to eligible nearby donors when stock drops below threshold.
- Predictive demand forecasting using historical hospital request trends.

---

# Blood Bank Donor & Request Management System (PS9)

A full-stack MERN application for managing blood bank donor records, tracking stock inventory across all 8 blood groups, and handling patient blood requests with automated donor eligibility rules and atomic stock fulfillment.

---

## Problem Statement

A blood bank keeps donor records, tracks blood stock by group, and handles hospital blood requests.
The system caters to two distinct user roles: **Donor** and **Blood Bank Admin**.

- **Donors** register, view their profile, check real-time donation eligibility, view past donations, and create/manage blood requests.
- **Admins** monitor the clinic dashboard, manage blood stock levels, search eligible donors by blood group and city, record verified donations, configure clinic donation gap rules, and review/approve/fulfill blood requests.

---

## Core Features

- **Authentication & Role-Based Access Control**:
  - Secure registration (always defaults to donor) with bcrypt password hashing (min 6 chars).
  - JWT authentication stored in localStorage and attached to all API requests.
- **Donor Eligibility Engine**:
  - Validates donor age (18–65 years) and minimum waiting interval since last donation (configurable gap, default 90 days).
  - Displays dynamic badges: "Eligible to Donate" or "Not Eligible" with the exact reason and next eligible date.
- **Donation Logging**:
  - Admins can record donations only for verified eligible donors.
  - Recording a donation atomically increments stock for the donor's blood group and updates the donor's `lastDonationDate`.
- **Stock Inventory**:
  - Tracks all 8 standard blood groups: `A+`, `A-`, `B+`, `B-`, `AB+`, `AB-`, `O+`, `O-`.
  - Visual indicators and dashboard warnings for low-stock groups (< 5 units).
- **Blood Request Lifecycle**:
  - Flow: `Pending` → `Approved` → `Fulfilled`, or `Pending`/`Approved` → `Rejected`.
  - Requests can be edited or deleted by their creator or admin only while `Pending`.
  - Fulfilling a request atomically decrements inventory using MongoDB atomic operators.
- **Smart Compatibility Fallback (Stretch Feature)**:
  - If requested stock is insufficient when an admin attempts fulfillment, the system returns a `409 Conflict` with a list of compatible blood groups that have sufficient stock (e.g., O- can supply all groups, AB+ can receive from all groups).
- **Admin Donor Search**:
  - Filter eligible donors by blood group and city (case-insensitive exact match).
  - Preserves search filters in browser URL query parameters (`useSearchParams`).
- **Configurable Settings**:
  - Admins can adjust the clinic donation gap between 30 and 365 days from the dashboard.

---

## Tech Stack

- **Frontend**: React (Vite), React Router DOM (v7), Vanilla CSS (responsive design, glassmorphic accents, dark/light contrast).
- **Backend**: Node.js, Express 5 (CommonJS), MongoDB Atlas / Local MongoDB, Mongoose.
- **Security**: JWT (jsonwebtoken), bcryptjs, CORS, parameterized query protection against query-object injection.

---

## Project Structure

```text
├── backend/
│   ├── config/
│   │   └── db.js                 # Database connection and error handling
│   ├── controllers/
│   │   ├── authController.js      # Register, login, getMe
│   │   ├── dashboardController.js # Clinic dashboard statistics
│   │   ├── donationController.js  # Record donation, list donations
│   │   ├── donorController.js     # Search eligible donors, donor details
│   │   ├── requestController.js   # Create, edit, delete, status transition
│   │   ├── settingController.js   # Clinic donation gap settings
│   │   └── stockController.js     # Blood inventory for 8 groups
│   ├── middleware/
│   │   ├── authHandler.js         # JWT verification & role authorization
│   │   ├── errorHandler.js        # Centralized JSON error response handler
│   │   └── logger.js              # Request method & URL logger
│   ├── models/
│   │   ├── BloodRequest.js        # Request schema
│   │   ├── BloodStock.js          # Inventory schema
│   │   ├── Donation.js            # Donation record schema
│   │   ├── Setting.js             # Clinic configuration schema
│   │   └── User.js                # Donor & Admin user schema
│   ├── routes/                    # API route definitions
│   ├── utils/
│   │   └── bloodHelpers.js        # Age, eligibility, date math, compatibility map
│   ├── .env.example
│   ├── app.js                     # Express app setup & route mounting
│   ├── package.json
│   └── seed.js                    # Database seed script
├── frontend/
│   ├── src/
│   │   ├── api/                   # API client and service modules
│   │   ├── components/            # Navbar, ProtectedRoute, RequestForm, EligibilityBadge
│   │   ├── pages/                 # Route pages (Login, Register, Dashboard, Stock, etc.)
│   │   ├── App.jsx                # Main application & routing table
│   │   ├── index.css              # Global styling & component design system
│   │   └── main.jsx               # React entry point with BrowserRouter
│   ├── .env.example
│   ├── package.json
│   ├── vercel.json                # Single-page application route rewrite
│   └── vite.config.js
└── README.md
```

---

## Local Setup & Installation

### 1. Prerequisites
- Node.js (v18 or higher)
- MongoDB (local service running or MongoDB Atlas connection string)

### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
npm run seed     # Seeds 1 admin, 14 donors, 8 stock levels, 11 donations, 9 requests
npm run dev      # Starts server with nodemon on port 5001
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
cp .env.example .env
npm run dev      # Starts Vite dev server on http://localhost:5173
```

---

## Environment Variables

### Backend (`backend/.env`)

| Variable | Description | Example / Default |
| :--- | :--- | :--- |
| `PORT` | Port for Express server | `5001` |
| `MONGO_URI` | MongoDB connection URI | `mongodb://127.0.0.1:27017/bloodbank` |
| `JWT_SECRET` | Secret key for signing JWT tokens | `blood_bank_jwt_secret_key_12345` |
| `CLIENT_URL` | Allowed CORS origins (comma-separated) | `http://localhost:5173` |
| `TZ` | Server timezone | `Asia/Kolkata` |

### Frontend (`frontend/.env`)

| Variable | Description | Example / Default |
| :--- | :--- | :--- |
| `VITE_API_URL` | Base API endpoint for backend calls | `http://localhost:5001/api` |

---

## API Endpoints Reference

| Method | Path | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register a new donor account (role defaults to `donor`) |
| `POST` | `/api/auth/login` | Public | Authenticate user and receive JWT token |
| `GET` | `/api/auth/me` | Authenticated | Retrieve current user profile and eligibility status |
| `GET` | `/api/donors` | Admin | Search eligible donors filtered by `bloodGroup` and `city` |
| `GET` | `/api/donors/:id` | Admin | Get donor profile, eligibility verification, and donation history |
| `POST` | `/api/donations` | Admin | Record donation for eligible donor (increases stock & updates date) |
| `GET` | `/api/donations/my` | Donor | Get donation history for logged-in donor |
| `GET` | `/api/donations` | Admin | Get all donations recorded across clinic |
| `GET` | `/api/stock` | Authenticated | View inventory levels across all 8 blood groups |
| `POST` | `/api/requests` | Authenticated | Submit a new patient blood request |
| `GET` | `/api/requests/my` | Donor | List blood requests submitted by current user |
| `GET` | `/api/requests` | Admin | List all blood requests in the system |
| `GET` | `/api/requests/:id` | Creator / Admin | Retrieve a specific blood request |
| `PUT` | `/api/requests/:id` | Creator / Admin | Update request details (allowed only while `Pending`) |
| `DELETE` | `/api/requests/:id` | Creator / Admin | Delete request (allowed only while `Pending`) |
| `PATCH` | `/api/requests/:id/status`| Admin | Transition status (`Pending`→`Approved`/`Rejected`, `Approved`→`Fulfilled`/`Rejected`) |
| `GET` | `/api/dashboard` | Admin | Get clinic stats: stock, low stock, donations this month, pending count |
| `GET` | `/api/settings` | Admin | Retrieve clinic settings (donation gap) |
| `PUT` | `/api/settings` | Admin | Update clinic donation gap interval (30–365 days) |

---

## Test Accounts & Credentials

All test accounts share the same password: `password123`.

| Role | Email | Password | Details |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@bloodbank.org` | `password123` | Full administrative dashboard access |
| **Donor (Eligible)** | `rahul@example.com` | `password123` | Blood Group A+, Mumbai, Eligible |
| **Donor (Eligible)** | `priya@example.com` | `password123` | Blood Group O+, Delhi, Never donated |
| **Donor (Recent Donation)** | `rohan@example.com` | `password123` | Blood Group A+, Donated 20 days ago (Ineligible) |
| **Donor (Underage Case)** | `aryan@example.com` | `password123` | Born 2010 (16 years old, Ineligible) |
| **Donor (Senior Case)** | `ramesh@example.com` | `password123` | Born 1956 (68 years old, Ineligible) |

---

## Screenshots

| View | Description |
| :--- | :--- |
| **Admin Dashboard** | Real-time metrics, low stock warnings, 8-group inventory bars, donation gap settings |
| **Eligible Donors Directory** | Search and filter verified donors by group and city with URL sync |
| **Blood Stock Overview** | Visual grid of 8 blood groups with progress levels and low stock flags |
| **Blood Request Management** | Status change pipeline with compatibility suggestions upon stock shortage |
| **Donor Profile** | Personal information card and dynamic EligibilityBadge |

---

## Deployment Guide

### Live Demo URLs
- **Backend (Render)**: `https://ps9-bloodbank-backend.onrender.com` *(Placeholder)*
- **Frontend (Vercel)**: `https://ps9-bloodbank-frontend.vercel.app` *(Placeholder)*

### Deploying Backend to Render
1. Create a new **Web Service** on [Render](https://render.com).
2. Connect your GitHub repository.
3. Configure the service:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
4. Set Environment Variables in Render Dashboard:
   - `MONGO_URI`: Your MongoDB Atlas connection string.
   - `JWT_SECRET`: A secure random secret string.
   - `CLIENT_URL`: Your deployed Vercel frontend URL.
   - `TZ`: `Asia/Kolkata`.

### Deploying Frontend to Vercel
1. Import your GitHub repository in [Vercel](https://vercel.com).
2. Configure project settings:
   - **Framework Preset**: `Vite`
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Set Environment Variable in Vercel Dashboard:
   - `VITE_API_URL`: Your deployed Render backend URL ending in `/api` (e.g. `https://ps9-bloodbank-backend.onrender.com/api`).
4. Click **Deploy**. Vercel will handle SPA routing via the included `vercel.json`.
