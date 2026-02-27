# SKYBRISK ERP Internship App 🚀

A comprehensive, full-featured ERP management system built with the MERN stack (MongoDB, Express, React, Node.js) and Material-UI.

## 🛠️ Prerequisites
- **Node.js** (v16 or higher)
- **MongoDB** (Running locally or a Cloud Atlas URI)

## 📁 System Architecture
- `/backend`: Node.js + Express API with RBAC security and MongoDB integration.
- `/frontend`: Vite + React + Redux Toolkit SPA with a modern Material-UI dashboard.

## 🚀 Getting Started

### 1. Setup Environment
Ensure you have a `.env` file in the `backend` directory with the following variables:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/skybrisk_erp
JWT_SECRET=your_super_secret_key_here
NODE_ENV=development
```

### 2. Install Dependencies
Run the following commands in the root directory:
```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 3. Run the Application

#### Start the Backend
```bash
cd backend
npm run dev
```
*API will be running on [http://localhost:5000](http://localhost:5000)*

#### Start the Frontend
```bash
cd frontend
npm run dev
```
*Frontend will be running on [http://localhost:5173](http://localhost:5173)*

## 🔐 Default User Roles
The system implements Role-Based Access Control (RBAC):
- **Admin:** Full access to all modules and user management.
- **Sales:** Access to Customers, Sales Orders, and Invoicing.
- **Purchase:** Access to Suppliers, Purchase Orders, and GRN.
- **Inventory:** Access to Products and GRN.

---
Built with 🦾 by Antigravity and SKYBRISK.
