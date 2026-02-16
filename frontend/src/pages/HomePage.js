import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const HomePage = () => {
    const { isAuthenticated } = useAuth();

    return (
        <div className="fade-in">
            <div className="card" style={{ 
                textAlign: 'center', 
                padding: '4rem 2rem',
                background: 'linear-gradient(135deg, #667eea20, #764ba220)'
            }}>
                <h1 className="form-title" style={{ fontSize: '3rem', marginBottom: '1rem' }}>
                    Welcome to Survey Platform
                </h1>
                
                <p style={{ 
                    fontSize: '1.2rem', 
                    color: '#666',
                    maxWidth: '600px',
                    margin: '0 auto 2rem',
                    lineHeight: '1.8'
                }}>
                    Create beautiful surveys, collect responses, and gain valuable insights 
                    with our easy-to-use platform. Perfect for feedback, research, and more!
                </p>
                
                {isAuthenticated ? (
                    <Link to="/surveys" className="btn btn-primary" style={{ padding: '1rem 3rem' }}>
                        Go to Surveys
                    </Link>
                ) : (
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                        <Link to="/register" className="btn btn-primary" style={{ padding: '1rem 2rem' }}>
                            Get Started
                        </Link>
                        <Link to="/login" className="btn btn-success" style={{ padding: '1rem 2rem' }}>
                            Login
                        </Link>
                    </div>
                )}

                <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '2rem',
                    marginTop: '4rem'
                }}>
                    <div>
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📝</div>
                        <h3>Easy to Create</h3>
                        <p style={{ color: '#666' }}>Create surveys in minutes with our intuitive interface</p>
                    </div>
                    <div>
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📊</div>
                        <h3>Real-time Results</h3>
                        <p style={{ color: '#666' }}>View responses instantly as they come in</p>
                    </div>
                    <div>
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔒</div>
                        <h3>Secure & Private</h3>
                        <p style={{ color: '#666' }}>Your data is safe with us</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomePage;