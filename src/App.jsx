
import './App.css'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Categories from './components/Categories'
import Products from './components/Products'
import About from './components/About'
import Customize from './components/Customize'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Enquiry from './components/Enquiry'
import AdminDashboard from './admin/AdminDashboard'
import AdminLogin from './admin/Adminlogin'

import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
    useLocation
} from 'react-router-dom'

// Protect the admin dashboard
function ProtectedRoute({ children }) {

    const location = useLocation();
    const adminAuth = sessionStorage.getItem("adminAuth");

    if (!adminAuth) {
        return (
            <Navigate
                to="/admin/"
                state={{ from: location.pathname }}
                replace
            />
        );
    }

    return children;
}

function App() {

    return (
        <BrowserRouter>
            <Routes>

                <Route path="/" element={
                    <div>
                        <Navbar />
                        <Hero />
                        <Categories />
                        <Products />
                        <About />
                        <Customize />
                        <Contact />
                        <Footer />
                    </div>
                } />

                <Route
                    path="/enquiry/:productName"
                    element={<Enquiry />}
                />

                <Route
                    path="/admin"
                    element={<Navigate to="/admin/" replace />}
                />

                <Route
                    path="/admin/"
                    element={<AdminLogin />}
                />

                <Route
                    path="/admin/dashboard"
                    element={
                        <ProtectedRoute>
                            <AdminDashboard />
                        </ProtectedRoute>
                    }
                />

            </Routes>
        </BrowserRouter>
    );
}

export default App;
