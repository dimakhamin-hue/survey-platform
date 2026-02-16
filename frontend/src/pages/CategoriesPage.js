import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { surveysAPI } from '../services/api';

const CategoriesPage = () => {
    const [surveys, setSurveys] = useState([]);
    
    useEffect(() => {
        fetchSurveys();
    }, []);

    const fetchSurveys = async () => {
        try {
            const response = await surveysAPI.getAll();
            setSurveys(response.data);
        } catch (err) {
            console.error(err);
        }
    };

    // Группируем опросы по первой букве (как пример категорий)
    const categories = surveys.reduce((acc, survey) => {
        const firstLetter = survey.title[0].toUpperCase();
        if (!acc[firstLetter]) {
            acc[firstLetter] = [];
        }
        acc[firstLetter].push(survey);
        return acc;
    }, {});

    const sortedCategories = Object.keys(categories).sort();

    return (
        <div className="fade-in">
            <h1 className="form-title">🏷️ Categories</h1>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                {sortedCategories.map(letter => (
                    <div key={letter} className="card">
                        <h2 style={{ 
                            fontSize: '2rem', 
                            color: '#ff6b6b',
                            borderBottom: '3px solid #4ecdc4',
                            paddingBottom: '0.5rem',
                            marginBottom: '1rem'
                        }}>
                            {letter}
                        </h2>
                        <div>
                            {categories[letter].map(survey => (
                                <Link 
                                    key={survey.id} 
                                    to={`/surveys/${survey.id}`}
                                    style={{
                                        display: 'block',
                                        padding: '0.5rem',
                                        color: '#333',
                                        textDecoration: 'none',
                                        borderRadius: '8px',
                                        transition: 'all 0.3s',
                                        marginBottom: '0.5rem'
                                    }}
                                    onMouseEnter={e => {
                                        e.target.style.background = '#f0f0f0';
                                        e.target.style.paddingLeft = '1rem';
                                    }}
                                    onMouseLeave={e => {
                                        e.target.style.background = 'transparent';
                                        e.target.style.paddingLeft = '0.5rem';
                                    }}
                                >
                                    📊 {survey.title}
                                    <span style={{ float: 'right', color: '#999' }}>
                                        👤 {survey.created_by_username}
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CategoriesPage;