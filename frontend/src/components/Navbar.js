import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Navbar = () => {
    const { user, logout, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-brand">
                    📋 Survey Platform
                </Link>
                
                <div className="navbar-links">
                    {/* Главная */}
                    <Link to="/" className="navbar-link">
                        🏠 Home
                    </Link>

                    {/* Все опросы */}
                    <Link to="/surveys" className="navbar-link">
                        📊 Surveys
                    </Link>

                    {/* Мои опросы - только для авторизованных */}
                    {isAuthenticated && (
                        <Link to="/my-surveys" className="navbar-link">
                            👤 My Surveys
                        </Link>
                    )}

                    {/* Создать опрос - только для авторизованных */}
                    {isAuthenticated && (
                        <Link to="/surveys/create" className="navbar-link">
                            ✨ Create
                        </Link>
                    )}

                    {/* Категории */}
                    <Link to="/categories" className="navbar-link">
                        🏷️ Categories
                    </Link>

                    {/* О проекте */}
                    <Link to="/about" className="navbar-link">
                        ℹ️ About
                    </Link>
                    
                    {isAuthenticated ? (
                        <>
                            <div className="navbar-user">
                                <span className="navbar-username">
                                    👤 {user?.username}
                                </span>
                                <button 
                                    onClick={handleLogout} 
                                    className="logout-btn"
                                >
                                    Logout
                                </button>
                            </div>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="navbar-link">
                                🔑 Login
                            </Link>
                            <Link to="/register" className="navbar-link">
                                📝 Register
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;