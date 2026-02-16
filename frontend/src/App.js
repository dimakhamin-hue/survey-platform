import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import SurveysPage from './pages/SurveysPage';
import MySurveysPage from './pages/MySurveysPage';
import SurveyDetailPage from './pages/SurveyDetailPage';
import CreateSurveyPage from './pages/CreateSurveyPage';
import CategoriesPage from './pages/CategoriesPage';
import AboutPage from './pages/AboutPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

function App() {
    return (
        <AuthProvider>
            <Router>
                <div className="App">
                    <Navbar />
                    <div className="container">
                        <Routes>
                            <Route path="/" element={<HomePage />} />
                            <Route path="/login" element={<LoginPage />} />
                            <Route path="/register" element={<RegisterPage />} />
                            <Route path="/surveys" element={<SurveysPage />} />
                            <Route path="/surveys/:id" element={<SurveyDetailPage />} />
                            <Route path="/categories" element={<CategoriesPage />} />
                            <Route path="/about" element={<AboutPage />} />
                            
                            {/* Приватные маршруты */}
                            <Route path="/my-surveys" element={
                                <PrivateRoute>
                                    <MySurveysPage />
                                </PrivateRoute>
                            } />
                            <Route path="/surveys/create" element={
                                <PrivateRoute>
                                    <CreateSurveyPage />
                                </PrivateRoute>
                            } />
                            
                            <Route path="*" element={<Navigate to="/" />} />
                        </Routes>
                    </div>
                </div>
            </Router>
        </AuthProvider>
    );
}

export default App;