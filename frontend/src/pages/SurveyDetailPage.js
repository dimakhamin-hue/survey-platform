import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { surveysAPI } from '../services/api';

const SurveyDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [survey, setSurvey] = useState(null);
    const [answers, setAnswers] = useState({});
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    const fetchSurvey = useCallback(async () => {
        try {
            console.log('Fetching survey with ID:', id);
            const response = await surveysAPI.getById(id);
            console.log('Survey data received:', response.data);
            setSurvey(response.data);
            
            // Initialize answers
            const initialAnswers = {};
            if (response.data.questions && response.data.questions.length > 0) {
                response.data.questions.forEach(q => {
                    if (q.question_type === 'multiple') {
                        initialAnswers[q.id] = [];
                    } else {
                        initialAnswers[q.id] = '';
                    }
                });
                console.log('Initialized answers:', initialAnswers);
                setAnswers(initialAnswers);
            } else {
                console.log('No questions in this survey');
            }
        } catch (err) {
            console.error('Failed to load survey:', err);
            setError('Failed to load survey');
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => {
        fetchSurvey();
    }, [fetchSurvey]);

    const handleInputChange = (questionId, value) => {
        setAnswers(prev => ({
            ...prev,
            [questionId]: value
        }));
    };

    const handleCheckboxChange = (questionId, choiceId, checked) => {
        setAnswers(prev => {
            const current = prev[questionId] || [];
            if (checked) {
                return {
                    ...prev,
                    [questionId]: [...current, choiceId]
                };
            } else {
                return {
                    ...prev,
                    [questionId]: current.filter(id => id !== choiceId)
                };
            }
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');

        try {
            // Проверяем, что все обязательные вопросы заполнены
            const requiredQuestions = survey.questions.filter(q => q.required);
            for (let q of requiredQuestions) {
                const answer = answers[q.id];
                if (q.question_type === 'multiple' && (!answer || answer.length === 0)) {
                    throw new Error(`Question "${q.text}" is required`);
                }
                if (q.question_type !== 'multiple' && !answer) {
                    throw new Error(`Question "${q.text}" is required`);
                }
            }

            const responseData = {
                survey: survey.id,
                answers: Object.entries(answers).map(([questionId, value]) => {
                    if (Array.isArray(value)) {
                        return {
                            question: parseInt(questionId),
                            text_answer: '',
                            selected_choices: value
                        };
                    } else {
                        return {
                            question: parseInt(questionId),
                            text_answer: value || '',
                            selected_choices: []
                        };
                    }
                })
            };

            console.log('Submitting response:', responseData);
            await surveysAPI.submitResponse(survey.id, responseData);
            alert('Response submitted successfully!');
            navigate('/surveys');
        } catch (err) {
            console.error('Failed to submit response:', err);
            setError(err.message || 'Failed to submit response');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div style={{ textAlign: 'center', padding: '2rem', fontSize: '1.2rem' }}>
                Loading survey...
            </div>
        );
    }

    if (error) {
        return (
            <div style={{ textAlign: 'center', padding: '2rem', color: '#dc3545', fontSize: '1.2rem' }}>
                Error: {error}
            </div>
        );
    }

    if (!survey) {
        return (
            <div style={{ textAlign: 'center', padding: '2rem', fontSize: '1.2rem' }}>
                Survey not found
            </div>
        );
    }

    const containerStyle = {
        maxWidth: '800px',
        margin: '0 auto',
        padding: '2rem'
    };

    const titleStyle = {
        fontSize: '2rem',
        color: '#333',
        marginBottom: '0.5rem'
    };

    const descriptionStyle = {
        color: '#666',
        marginBottom: '2rem',
        fontSize: '1.1rem',
        lineHeight: '1.6'
    };

    const questionCardStyle = {
        backgroundColor: '#f8f9fa',
        borderRadius: '8px',
        padding: '1.5rem',
        marginBottom: '1.5rem',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    };

    const questionTextStyle = {
        fontSize: '1.1rem',
        fontWeight: 'bold',
        marginBottom: '1rem',
        color: '#333'
    };

    const inputStyle = {
        width: '100%',
        padding: '0.75rem',
        border: '1px solid #ddd',
        borderRadius: '4px',
        fontSize: '1rem'
    };

    const radioStyle = {
        marginRight: '0.5rem'
    };

    const checkboxStyle = {
        marginRight: '0.5rem'
    };

    const choiceLabelStyle = {
        display: 'block',
        marginBottom: '0.5rem',
        color: '#555'
    };

    const buttonStyle = {
        padding: '1rem 2rem',
        backgroundColor: '#007bff',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        fontSize: '1.1rem',
        cursor: 'pointer',
        width: '100%'
    };

    const buttonDisabledStyle = {
        ...buttonStyle,
        backgroundColor: '#ccc',
        cursor: 'not-allowed'
    };

    const errorStyle = {
        color: '#dc3545',
        marginBottom: '1rem',
        textAlign: 'center'
    };

    const metaStyle = {
        color: '#999',
        fontSize: '0.9rem',
        marginBottom: '2rem'
    };

    const noQuestionsStyle = {
        textAlign: 'center',
        padding: '3rem',
        backgroundColor: '#f8f9fa',
        borderRadius: '8px',
        color: '#666'
    };

    console.log('Rendering survey with questions:', survey.questions);

    return (
        <div style={containerStyle}>
            <h1 style={titleStyle}>{survey.title}</h1>
            <p style={descriptionStyle}>{survey.description || 'No description'}</p>
            <div style={metaStyle}>
                Created by: {survey.created_by_username} | 
                Created: {new Date(survey.created_at).toLocaleDateString()}
            </div>

            {(!survey.questions || survey.questions.length === 0) ? (
                <div style={noQuestionsStyle}>
                    <h3>No questions in this survey</h3>
                    <p>This survey doesn't have any questions yet.</p>
                </div>
            ) : (
                <form onSubmit={handleSubmit}>
                    {survey.questions.map((question, index) => (
                        <div key={question.id} style={questionCardStyle}>
                            <div style={questionTextStyle}>
                                {index + 1}. {question.text}
                                {question.required && <span style={{color: '#dc3545', marginLeft: '0.5rem'}}>*</span>}
                            </div>

                            {question.question_type === 'text' && (
                                <input
                                    type="text"
                                    value={answers[question.id] || ''}
                                    onChange={(e) => handleInputChange(question.id, e.target.value)}
                                    required={question.required}
                                    style={inputStyle}
                                    placeholder="Your answer"
                                />
                            )}

                            {question.question_type === 'single' && question.choices && (
                                <div>
                                    {question.choices.map(choice => (
                                        <label key={choice.id} style={choiceLabelStyle}>
                                            <input
                                                type="radio"
                                                name={`question-${question.id}`}
                                                value={choice.id}
                                                checked={answers[question.id] === choice.id}
                                                onChange={(e) => handleInputChange(question.id, parseInt(e.target.value))}
                                                required={question.required}
                                                style={radioStyle}
                                            />
                                            {choice.text}
                                        </label>
                                    ))}
                                </div>
                            )}

                            {question.question_type === 'multiple' && question.choices && (
                                <div>
                                    {question.choices.map(choice => (
                                        <label key={choice.id} style={choiceLabelStyle}>
                                            <input
                                                type="checkbox"
                                                value={choice.id}
                                                checked={(answers[question.id] || []).includes(choice.id)}
                                                onChange={(e) => handleCheckboxChange(
                                                    question.id, 
                                                    choice.id, 
                                                    e.target.checked
                                                )}
                                                style={checkboxStyle}
                                            />
                                            {choice.text}
                                        </label>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}

                    {error && <div style={errorStyle}>{error}</div>}

                    <button
                        type="submit"
                        disabled={submitting}
                        style={submitting ? buttonDisabledStyle : buttonStyle}
                    >
                        {submitting ? 'Submitting...' : 'Submit Response'}
                    </button>
                </form>
            )}
        </div>
    );
};

export default SurveyDetailPage;