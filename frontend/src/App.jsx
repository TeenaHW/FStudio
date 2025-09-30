import React, { StrictMode, useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate, Outlet } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css'; // Assuming you have a main index.css
import './assets/animations.css'; // From the fifth snippet

// --- Import all components from all files ---

// App 1 (Finance) Imports
import Header_Finance from './components/finance/Header';
import Footer_Finance from './components/finance/Footer';
import Sidebar_Finance from './components/finance/Sidebar';
import Dashboard_Finance from './pages/finance/Dashboard';
import SalaryManagement from './pages/finance/SalaryManagement';
import CreateSalary from './pages/finance/CreateSalary';
import EditSalary from './pages/finance/EditSalary';
import LoanManagement from './pages/finance/LoanManagement';
import CreateLoan from './pages/finance/CreateLoan';
import EditLoan from './pages/finance/EditLoan';
import SupplierTransaction from './pages/finance/SupplierTransaction';
import Reports_Finance from './pages/finance/Reports';

// App 2 (Shopping) Imports
import CartPage from './pages/shopping/CartPage';
import PaymentPage from './pages/shopping/PaymentPage';
import OrderPage from './pages/shopping/OrderPage';
import ProductList_Shopping from './pages/shopping/ProductList';
import ProductDetails_Shopping from './pages/shopping/ProductDetails';

// App 3 (Feedback) Imports
import Header_Feedback from './components/feedback/Header';
import AddFeedback from './components/feedback/AddFeedback';
import ViewFeedback from './components/feedback/ViewFeedback';
import AboutUs from './components/feedback/AboutUs';
import Signup from './components/feedback/Signup';
import UserProfile from './components/feedback/UserProfile';
import Login_Feedback from './components/feedback/Login';
import ManageUsers from "./components/feedback/ManageUsers";
import ForgotPassword from "./components/feedback/ForgotPassword";
import FeedbackAnalytics from "./components/feedback/FeedbackAnalytics";

// App 4 (Notes) Imports
import HomePageP from "./pages/notes/HomePageP";
import CreatePage from "./pages/notes/CreatePage";
import NoteDetailPage from "./pages/notes/NoteDetailPage";
import DetailPage from "./pages/notes/DetailPage";
import TransactionPage from "./pages/notes/TransactionPage";
import TransactionListPage from "./pages/notes/TransactionListPage";

// App 5 (Admin/Auth) Imports
import { authService, USER_ROLES } from './Services/api.js';
import Login_Auth from './Pages/Login.jsx';
import Register from './Pages/Register.jsx';
import Attendance from './Pages/Admin/Attendance.jsx';
import EmployeeDetails from './Pages/Admin/EmployeeDetails.jsx';
import Products_Customer from './Pages/Customer/Products.jsx';
import ProductDetail_Customer from './Pages/Customer/ProductDetail.jsx';
import AdminDashboard from './Pages/Admin/Dashboard.jsx';
import ProductManagerDashboard from './Pages/ProductManager/Dashboard.jsx';
import FinancialManagerDashboard from './Pages/FinancialManager/Dashboard.jsx';
import ClientDashboard from './Pages/Client/Dashboard.jsx';


// --- App-specific Layouts/Components ---

// App 1: Finance App Layout
const FinanceApp = () => (
    <div className="min-h-screen bg-gray-50">
        <Header_Finance />
        <Sidebar_Finance />
        <main className="ml-64 mt-16 p-8">
            <Outlet /> {/* Nested routes will render here */}
        </main>
        <Footer_Finance />
    </div>
);

// App 2: Shopping App Layout
const ShoppingApp = () => (
    <div className="min-h-screen w-full bg-white text-gray-900">
        <div className="max-w-7xl mx-auto px-6 py-6">
            <Outlet />
        </div>
    </div>
);

// App 3: Feedback App Layout
const FeedbackApp = () => (
    <div className="App">
        <Header_Feedback />
        <Outlet />
    </div>
);

// App 4: Notes App Layout
const NotesApp = () => (
    <div className="relative h-full w-full">
        <div className="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 [background:radial-gradient(125%_125%_at_50%_10%,#000_60%,#00F9D4_100%)]"></div>
        <Outlet />
    </div>
);

// App 5: Auth/Admin App (This one uses a different routing structure, so we'll integrate its routes directly)
const ProtectedRoute = ({ element, allowedRoles }) => {
    const currentUser = authService.getCurrentUser();
    if (!currentUser) {
        return <Navigate to="/auth/login" replace />;
    }
    if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
        const formattedRole = currentUser.role.replace(/_/g, '-');
        return <Navigate to={`/auth/${formattedRole}/dashboard`} replace />;
    }
    useEffect(() => {
        const verifySession = async () => {
            try {
                const verifiedUser = await authService.verifyCurrentUser();
                if (!verifiedUser) {
                    window.location.href = '/auth/login';
                }
            } catch (err) {
                console.error('Session verification error:', err);
            }
        };
        verifySession();
    }, []);
    return element;
};

const HomeRedirect = () => {
    const currentUser = authService.getCurrentUser();
    if (!currentUser) {
        return <Navigate to="/auth/login" replace />;
    }
    const formattedRole = currentUser.role.replace(/_/g, '-');
    return <Navigate to={`/auth/${formattedRole}/dashboard`} replace />;
};


// --- Main App Component ---

function App() {
    return (
        <Router>
            {/* A simple global navigation to switch between apps */}
            <nav style={{ padding: '1rem', background: '#222', color: 'white', display: 'flex', gap: '1rem' }}>
                <Link to="/finance">Finance Dashboard</Link> |
                <Link to="/shop">Shopping</Link> |
                <Link to="/feedback">Feedback System</Link> |
                <Link to="/notes">Notes App</Link> |
                <Link to="/auth">Auth/Admin Portal</Link>
            </nav>
            
            <Toaster position="top-right" />

            <Routes>
                {/* Finance App Routes */}
                <Route path="/finance" element={<FinanceApp />}>
                    <Route index element={<Dashboard_Finance />} />
                    <Route path="salary-management" element={<SalaryManagement />} />
                    <Route path="salary/create" element={<CreateSalary />} />
                    <Route path="salary/edit/:id" element={<EditSalary />} />
                    <Route path="loan-management" element={<LoanManagement />} />
                    <Route path="loan/create" element={<CreateLoan />} />
                    <Route path="loan/edit/:id" element={<EditLoan />} />
                    <Route path="supplier-transactions" element={<SupplierTransaction />} />
                    <Route path="reports" element={<Reports_Finance />} />
                </Route>

                {/* Shopping App Routes */}
                <Route path="/shop" element={<ShoppingApp />}>
                    <Route index element={<ProductList_Shopping />} />
                    <Route path="products/:id" element={<ProductDetails_Shopping />} />
                    <Route path="cart" element={<CartPage />} />
                    <Route path="order" element={<OrderPage />} />
                    <Route path="payment" element={<PaymentPage />} />
                </Route>
                
                {/* Feedback App Routes */}
                <Route path="/feedback" element={<FeedbackApp />}>
                    <Route index element={<ViewFeedback />} />
                    <Route path="signup" element={<Signup />} />
                    <Route path="login" element={<Login_Feedback />} />
                    <Route path="profile" element={<UserProfile />} />
                    <Route path="about" element={<AboutUs />} />
                    <Route path="add" element={<AddFeedback />} />
                    <Route path="manage-users" element={<ManageUsers />} />
                    <Route path="forgot-password" element={<ForgotPassword />} />
                    <Route path="analytics" element={<FeedbackAnalytics />} />
                </Route>
                
                {/* Notes App Routes */}
                <Route path="/notes" element={<NotesApp />}>
                    <Route index element={<HomePageP />} />
                    <Route path="create" element={<CreatePage />} />
                    <Route path="product/:id" element={<NoteDetailPage />} />
                    <Route path="product/:id/details" element={<DetailPage />} />
                    <Route path="transaction" element={<TransactionPage />} />
                    <Route path="transactions" element={<TransactionListPage />} />
                </Route>

                {/* Auth/Admin App Routes */}
                <Route path="/auth" >
                    <Route index element={<Products_Customer />} />
                    <Route path="product/:id" element={<ProductDetail_Customer />} />
                    <Route path="dashboard" element={<HomeRedirect />} />
                    <Route path="login" element={<Login_Auth />} />
                    <Route path="register" element={<Register />} />
                    {/* Admin */}
                    <Route path="admin/dashboard" element={<ProtectedRoute element={<AdminDashboard />} allowedRoles={[USER_ROLES.ADMIN]} />} />
                    <Route path="admin/attendance" element={<ProtectedRoute element={<Attendance />} allowedRoles={[USER_ROLES.ADMIN]} />} />
                    <Route path="admin/employees" element={<ProtectedRoute element={<EmployeeDetails />} allowedRoles={[USER_ROLES.ADMIN]} />} />
                    {/* Product Manager */}
                    <Route path="product-manager/dashboard" element={<ProtectedRoute element={<ProductManagerDashboard />} allowedRoles={[USER_ROLES.PRODUCT_MANAGER]} />} />
                    <Route path="product-manager/attendance" element={<ProtectedRoute element={<Attendance />} allowedRoles={[USER_ROLES.PRODUCT_MANAGER]} />} />
                    {/* Financial Manager */}
                    <Route path="financial-manager/dashboard" element={<ProtectedRoute element={<FinancialManagerDashboard />} allowedRoles={[USER_ROLES.FINANCIAL_MANAGER]} />} />
                    <Route path="financial-manager/attendance" element={<ProtectedRoute element={<Attendance />} allowedRoles={[USER_ROLES.FINANCIAL_MANAGER]} />} />
                    {/* Client */}
                    <Route path="client/dashboard" element={<ProtectedRoute element={<ClientDashboard />} allowedRoles={[USER_ROLES.CLIENT]} />} />
                    <Route path="client/attendance" element={<ProtectedRoute element={<Attendance />} allowedRoles={[USER_ROLES.CLIENT]} />} />
                </Route>

                {/* Add a default route */}
                <Route path="/" element={<Navigate to="/finance" />} />
            </Routes>
        </Router>
    );
}

export default App;