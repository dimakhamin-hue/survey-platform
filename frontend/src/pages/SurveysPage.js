import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { surveysAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

const SurveysPage = () => {
    const [surveys, setSurveys] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const { user } = useAuth();

    useEffect(() => {
        fetchSurveys();
    }, []);

    const fetchSurveys = async () => {
        try {
            const response = await surveysAPI.getAll();
            setSurveys(response.data);
        } catch (err) {
            setError('Failed to load surveys');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="loading">
                <div className="loading-spinner"></div>
                <p>Loading surveys...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="alert alert-error">
                {error}
            </div>
        );
    }

    return (
        <div className="fade-in">
            <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                marginBottom: '2rem'
            }}>
                <h1 className="form-title">📊 Surveys</h1>
                {user && (
                    <Link to="/surveys/create" className="btn btn-primary">
                        + Create New Survey
                    </Link>
                )}
            </div>
            
            {surveys.length === 0 ? (
                <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                    <h3>No surveys yet</h3>
                    <p style={{ margin: '1rem 0', color: '#666' }}>
                        {user ? 'Click the button above to create your first survey!' : 'Please login to create surveys'}
                    </p>
                </div>
            ) : (
                <div className="surveys-grid">
                    {surveys.map(survey => (
                        <Link
                            key={survey.id}
                            to={`/surveys/${survey.id}`}
                            className="survey-card"
                        >
                            <div className="survey-card-header">
                                <h3>{survey.title}</h3>
                            </div>
                            <div className="survey-card-body">
                                <p style={{ color: '#666', marginBottom: '1rem' }}>
                                    {survey.description || 'No description'}
                                </p>
                                <div style={{ display: 'flex', gap: '1rem', color: '#999' }}>
                                    <span>📝 {survey.questions?.length || 0} questions</span>
                                </div>
                            </div>
                            <div className="survey-card-footer">
                                <span>👤 {survey.created_by_username}</span>
                                <span>📅 {new Date(survey.created_at).toLocaleDateString()}</span>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
};

export default SurveysPage;