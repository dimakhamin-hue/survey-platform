import React from 'react';
import { Link } from 'react-router-dom';

const AboutPage = () => {
    return (
        <div className="fade-in">
            <div className="survey-detail" style={{ textAlign: 'center', minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <h1 className="form-title" style={{ marginBottom: '3rem' }}>ℹ️ About Survey Platform</h1>
                
                <div>
                    <Link to="/surveys" className="btn btn-primary" style={{ padding: '1rem 3rem', fontSize: '1.2rem' }}>
                        Get Started Now
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default AboutPage;