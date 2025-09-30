import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import session from 'express-session';
import { connectDB } from "./config/db.js";

// --- Route Imports from all services ---

// Finance Management Routes
import salaryRoutes from "./routes/salaryRoutes.js";
import loanRoutes from "./routes/loanRoutes.js";
import supplierRoutes from "./routes/supplierRoutes.js";
import reportRoutes from "./routes/reportRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import financeEmployeeRoutes from "./routes/employeeRoutes.js"; // Renamed to avoid conflict
import userRoutes from "./routes/userRoutes.js";
import financePaymentRoutes from "./routes/paymentRoutes.js"; // Renamed to avoid conflict
import financeAttendanceRoutes from "./routes/attendanceRoutes.js"; // Renamed to avoid conflict

// E-commerce/Product Management Routes
import productRoutes from "./routes/productRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import ecomPaymentRoutes from "./routes/paymentRoutes.js"; // Renamed to avoid conflict

// Notes/Transaction Management Routes
import notesRoutes from "./routes/notesRoutes.js";
import transactionRoutes from "./routes/transactionRoutes.js";

// Authentication/Core Employee Management Routes
import authRoutes from './routes/authRoutes.js';
import coreAttendanceRoutes from './routes/attendanceRoutes.js'; // Renamed to avoid conflict

// --- Configuration and Middleware ---

dotenv.config();

const PORT = process.env.PORT || 5000;
const app = express();

// CORS configuration to allow all your frontends
app.use(cors({
   origin: [
       "http://localhost:5173", // Finance Frontend
       "http://localhost:5174", // E-commerce Frontend
       "http://localhost:5175", // Core Employee Frontend
       "http://localhost:5176"  // Notes/Inventory Frontend
    ],
   credentials: true
}));

// Standard Middleware
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Session Configuration (from employee management server)
app.use(session({
  secret: process.env.SESSION_SECRET || 'a-strong-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000, // 1 day
    sameSite: 'lax'
  }
}));

// Basic route for testing the combined server
app.get('/', (req, res) => {
  res.json({
    message: 'Unified FashionStudio API',
    status: 'Running',
    timestamp: new Date().toISOString()
  });
});

// --- API Routes ---

// Finance Management API Routes
app.use("/api/users", userRoutes);
app.use("/api/finance/employees", financeEmployeeRoutes);
app.use("/api/salaries", salaryRoutes);
app.use("/api/loans", loanRoutes);
app.use("/api/suppliers", supplierRoutes);
app.use("/api/finance/payments", financePaymentRoutes);
app.use("/api/finance/attendance", financeAttendanceRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/dashboard", dashboardRoutes);

// E-commerce API Routes
app.use("/api/products", productRoutes);
app.use("/api/carts", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/ecom/payments", ecomPaymentRoutes);

// Notes and Transactions API Routes
app.use("/api/notes", notesRoutes); // Assuming notesRoutes handles /api/products in its original file
app.use("/api/transactions", transactionRoutes);

// Core Auth and Employee API Routes
app.use('/api/auth', authRoutes);
app.use('/api/core/attendance', coreAttendanceRoutes);


// --- Error Handling and 404 ---

// Handle 404 routes
app.use('*', (req, res) => {
  res.status(404).json({
    message: 'API endpoint not found'
  });
});

// Global error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : 'Internal Server Error'
  });
});

// --- Database Connection and Server Start ---

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Unified Server running on PORT: ${PORT}`);
    console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
  });
}).catch((error) => {
  console.error('❌ Failed to start server:', error);
  process.exit(1);
});

