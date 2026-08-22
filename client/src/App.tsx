import { Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { DesignProvider } from './context/DesignContext';
import { ToastProvider } from './context/ToastContext';

// Protected Route Guard
import ProtectedRoute from './components/auth/ProtectedRoute';

// Pages
import Auth from './pages/Auth';
import Home from './pages/Home';
import DesignStudio from './pages/DesignStudio';
import DesignResult from './pages/DesignResult';
import ProductComparison from './pages/ProductComparison';
import PurchaseRedirect from './pages/PurchaseRedirect';
import MyDesigns from './pages/MyDesigns';
import Profile from './pages/Profile';

import './App.css';

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <DesignProvider>
            <div className="app-container">
              <Routes>
                {/* Authentication */}
                <Route path="/login" element={<Auth />} />
                <Route path="/signup" element={<Auth />} />

                {/* Protected Application Journey */}
                <Route
                  path="/home"
                  element={
                    <ProtectedRoute>
                      <Home />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/design-studio"
                  element={
                    <ProtectedRoute>
                      <DesignStudio />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/design-result"
                  element={
                    <ProtectedRoute>
                      <DesignResult />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/products"
                  element={
                    <ProtectedRoute>
                      <ProductComparison />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/purchase"
                  element={
                    <ProtectedRoute>
                      <PurchaseRedirect />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/my-designs"
                  element={
                    <ProtectedRoute>
                      <MyDesigns />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/profile"
                  element={
                    <ProtectedRoute>
                      <Profile />
                    </ProtectedRoute>
                  }
                />

                {/* Default & Fallback */}
                <Route path="/" element={<Navigate to="/home" replace />} />
                <Route path="*" element={<Navigate to="/home" replace />} />
              </Routes>
            </div>
          </DesignProvider>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
