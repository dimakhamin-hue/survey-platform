import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { surveysAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

const MySurveysPage = () => {
    const [surveys, setSurveys] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();

    useEffect(() => {
        fetchMySurveys();
    }, []);

    const fetchMySurveys = async () => {
        try {
            const response = await surveysAPI.getAll();
            // Фильтруем только опросы текущего пользователя
            const mySurveys = response.data.filter(s => s.created_by_username === user?.username);
            setSurveys(mySurveys);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="loading"><div className="loading-spinner"></div></div>;

    return (
        <div className="fade-in">
            <h1 className="form-title">👤 My Surveys</h1>
            
            {surveys.length === 0 ? (
                <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                    <h3>You haven't created any surveys yet</h3>
                    <Link to="/surveys/create" className="btn btn-primary" style={{ marginTop: '1rem' }}>
                        Create Your First Survey
                    </Link>
                </div>
            ) : (
                <div className="surveys-grid">
                    {surveys.map(survey => (
                        <Link key={survey.id} to={`/surveys/${survey.id}`} className="survey-card">
                            <div className="survey-card-header">
                                <h3>{survey.title}</h3>
                            </div>
                            <div className="survey-card-body">
                                <p>{survey.description || 'No description'}</p>
                                <span className="question-count">
                                    📝 {survey.questions?.length || 0} questions
                                </span>
                            </div>
                            <div className="survey-card-footer">
                                <span>📊 {survey.responses?.length || 0} responses</span>
                                <span>📅 {new Date(survey.created_at).toLocaleDateString()}</span>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MySurveysPage;