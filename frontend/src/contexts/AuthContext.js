import React, { createContext, useState, useContext, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext(null);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        try {
            const token = localStorage.getItem('token');
            if (token) {
                const response = await authAPI.getCurrentUser();
                setUser(response.data);
            }
        } catch (error) {
            console.error('Auth check failed:', error);
            localStorage.removeItem('token');
        } finally {
            setLoading(false);
        }
    };

    const login = async (credentials) => {
        try {
            console.log('Login attempt with:', credentials); // Для отладки
            const response = await authAPI.login(credentials);
            console.log('Login response:', response.data); // Для отладки
            
            if (response.data.token) {
                localStorage.setItem('token', response.data.token);
            }
            
            if (response.data.user) {
                setUser(response.data.user);
            } else {
                setUser(response.data);
            }
            
            return { success: true };
        } catch (error) {
            console.error('Login error:', error);
            console.error('Error response:', error.response?.data); // Для отладки
            
            return { 
                success: false, 
                error: error.response?.data?.error || error.response?.data?.message || 'Login failed. Please check your credentials.' 
            };
        }
    };

    const register = async (userData) => {
        try {
            const response = await authAPI.register(userData);
            console.log('Register response:', response.data); // Для отладки
            
            return { success: true, data: response.data };
        } catch (error) {
            console.error('Register error:', error);
            return { 
                success: false, 
                error: error.response?.data?.error || 'Registration failed' 
            };
        }
    };

    const logout = async () => {
        try {
            await authAPI.logout();
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            localStorage.removeItem('token');
            setUser(null);
        }
    };

    const value = {
        user,
        loading,
        login,
        register,
        logout,
        isAuthenticated: !!user
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};