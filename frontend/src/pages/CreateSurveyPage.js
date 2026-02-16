import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { surveysAPI } from '../services/api';

const CreateSurveyPage = () => {
    const navigate = useNavigate();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [questions, setQuestions] = useState([]);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    const addQuestion = () => {
        const newQuestion = {
            id: Date.now(), // временный ID для фронтенда
            text: '',
            question_type: 'text',
            required: false,
            choices: []
        };
        setQuestions([...questions, newQuestion]);
        console.log('Added question:', newQuestion);
    };

    const updateQuestion = (id, field, value) => {
        setQuestions(questions.map(q => 
            q.id === id ? { ...q, [field]: value } : q
        ));
    };

    const addChoice = (questionId) => {
        setQuestions(questions.map(q => {
            if (q.id === questionId) {
                const newChoice = {
                    id: Date.now() + Math.random(), // уникальный ID
                    text: ''
                };
                return {
                    ...q,
                    choices: [...q.choices, newChoice]
                };
            }
            return q;
        }));
    };

    const updateChoice = (questionId, choiceId, text) => {
        setQuestions(questions.map(q => {
            if (q.id === questionId) {
                return {
                    ...q,
                    choices: q.choices.map(c =>
                        c.id === choiceId ? { ...c, text } : c
                    )
                };
            }
            return q;
        }));
    };

    const removeQuestion = (id) => {
        setQuestions(questions.filter(q => q.id !== id));
    };

    const removeChoice = (questionId, choiceId) => {
        setQuestions(questions.map(q => {
            if (q.id === questionId) {
                return {
                    ...q,
                    choices: q.choices.filter(c => c.id !== choiceId)
                };
            }
            return q;
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');

        // Валидация
        if (!title.trim()) {
            setError('Title is required');
            setSubmitting(false);
            return;
        }

        // Проверяем, что все вопросы заполнены
        for (let i = 0; i < questions.length; i++) {
            const q = questions[i];
            if (!q.text.trim()) {
                setError(`Question ${i + 1} text is required`);
                setSubmitting(false);
                return;
            }
            
            // Для вопросов с выбором проверяем наличие вариантов
            if ((q.question_type === 'single' || q.question_type === 'multiple') && q.choices.length === 0) {
                setError(`Question ${i + 1} must have at least one choice`);
                setSubmitting(false);
                return;
            }
            
            // Проверяем, что все варианты заполнены
            for (let j = 0; j < q.choices.length; j++) {
                if (!q.choices[j].text.trim()) {
                    setError(`Choice ${j + 1} in question ${i + 1} must have text`);
                    setSubmitting(false);
                    return;
                }
            }
        }

        try {
            // Подготавливаем данные для отправки
            const surveyData = {
                title: title.trim(),
                description: description.trim(),
                questions: questions.map(q => ({
                    text: q.text.trim(),
                    question_type: q.question_type,
                    required: q.required,
                    choices: q.choices.map(c => ({ text: c.text.trim() }))
                }))
            };

            console.log('Submitting survey data:', JSON.stringify(surveyData, null, 2));

            const response = await surveysAPI.create(surveyData);
            console.log('Survey created:', response.data);
            
            alert('Survey created successfully!');
            navigate('/surveys');
        } catch (err) {
            console.error('Failed to create survey:', err);
            console.error('Error response:', err.response?.data);
            setError(err.response?.data?.message || 'Failed to create survey');
        } finally {
            setSubmitting(false);
        }
    };

    const containerStyle = {
        maxWidth: '800px',
        margin: '0 auto',
        padding: '2rem'
    };

    const titleStyle = {
        fontSize: '2rem',
        color: '#333',
        marginBottom: '2rem'
    };

    const inputStyle = {
        width: '100%',
        padding: '0.75rem',
        marginBottom: '1rem',
        border: '1px solid #ddd',
        borderRadius: '4px',
        fontSize: '1rem'
    };

    const textareaStyle = {
        ...inputStyle,
        minHeight: '100px',
        resize: 'vertical'
    };

    const questionCardStyle = {
        backgroundColor: '#f8f9fa',
        borderRadius: '8px',
        padding: '1.5rem',
        marginBottom: '1.5rem',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        position: 'relative'
    };

    const removeButtonStyle = {
        position: 'absolute',
        top: '1rem',
        right: '1rem',
        padding: '0.25rem 0.5rem',
        backgroundColor: '#dc3545',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer'
    };

    const selectStyle = {
        padding: '0.5rem',
        marginRight: '1rem',
        border: '1px solid #ddd',
        borderRadius: '4px',
        fontSize: '1rem'
    };

    const labelStyle = {
        display: 'flex',
        alignItems: 'center',
        marginBottom: '1rem',
        color: '#555'
    };

    const checkboxStyle = {
        marginRight: '0.5rem',
        width: '1.2rem',
        height: '1.2rem'
    };

    const choiceContainerStyle = {
        marginLeft: '2rem',
        marginBottom: '1rem',
        padding: '1rem',
        backgroundColor: '#fff',
        borderRadius: '4px'
    };

    const choiceInputStyle = {
        width: '70%',
        padding: '0.5rem',
        marginRight: '0.5rem',
        border: '1px solid #ddd',
        borderRadius: '4px',
        fontSize: '0.95rem'
    };

    const addButtonStyle = {
        padding: '0.5rem 1rem',
        backgroundColor: '#28a745',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        marginRight: '0.5rem',
        fontSize: '0.95rem'
    };

    const smallRemoveButtonStyle = {
        padding: '0.25rem 0.5rem',
        backgroundColor: '#dc3545',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        fontSize: '0.9rem'
    };

    const submitButtonStyle = {
        padding: '1rem 2rem',
        backgroundColor: '#007bff',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        fontSize: '1.1rem',
        cursor: 'pointer',
        width: '100%',
        marginTop: '1rem'
    };

    const submitButtonDisabledStyle = {
        ...submitButtonStyle,
        backgroundColor: '#ccc',
        cursor: 'not-allowed'
    };

    const errorStyle = {
        color: '#dc3545',
        marginBottom: '1rem',
        textAlign: 'center',
        padding: '0.5rem',
        backgroundColor: '#ffe6e6',
        borderRadius: '4px'
    };

    const questionHeaderStyle = {
        fontSize: '1.2rem',
        fontWeight: 'bold',
        marginBottom: '1rem',
        color: '#555'
    };

    return (
        <div style={containerStyle}>
            <h1 style={titleStyle}>Create New Survey</h1>

            {error && <div style={errorStyle}>{error}</div>}

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Survey Title *"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    style={inputStyle}
                />

                <textarea
                    placeholder="Survey Description (optional)"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    style={textareaStyle}
                />

                <div style={{ marginBottom: '2rem' }}>
                    <button
                        type="button"
                        onClick={addQuestion}
                        style={addButtonStyle}
                    >
                        + Add Question
                    </button>
                    <span style={{ marginLeft: '1rem', color: '#666' }}>
                        {questions.length} question(s) added
                    </span>
                </div>

                {questions.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '2rem', color: '#666', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
                        Click "Add Question" to start creating your survey
                    </div>
                )}

                {questions.map((question, index) => (
                    <div key={question.id} style={questionCardStyle}>
                        <button
                            type="button"
                            onClick={() => removeQuestion(question.id)}
                            style={removeButtonStyle}
                            title="Remove question"
                        >
                            ✕
                        </button>

                        <div style={questionHeaderStyle}>
                            Question {index + 1}
                        </div>

                        <input
                            type="text"
                            placeholder="Question text *"
                            value={question.text}
                            onChange={(e) => updateQuestion(question.id, 'text', e.target.value)}
                            required
                            style={inputStyle}
                        />

                        <div style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center' }}>
                            <select
                                value={question.question_type}
                                onChange={(e) => updateQuestion(question.id, 'question_type', e.target.value)}
                                style={selectStyle}
                            >
                                <option value="text">Text Answer</option>
                                <option value="single">Single Choice</option>
                                <option value="multiple">Multiple Choice</option>
                            </select>

                            <label style={labelStyle}>
                                <input
                                    type="checkbox"
                                    checked={question.required}
                                    onChange={(e) => updateQuestion(question.id, 'required', e.target.checked)}
                                    style={checkboxStyle}
                                />
                                Required
                            </label>
                        </div>

                        {(question.question_type === 'single' || question.question_type === 'multiple') && (
                            <div style={choiceContainerStyle}>
                                <div style={{ marginBottom: '1rem', fontWeight: 'bold', color: '#555' }}>
                                    Choices:
                                </div>
                                {question.choices.map((choice, choiceIndex) => (
                                    <div key={choice.id} style={{ marginBottom: '0.5rem' }}>
                                        <input
                                            type="text"
                                            placeholder={`Choice ${choiceIndex + 1} *`}
                                            value={choice.text}
                                            onChange={(e) => updateChoice(question.id, choice.id, e.target.value)}
                                            required
                                            style={choiceInputStyle}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => removeChoice(question.id, choice.id)}
                                            style={smallRemoveButtonStyle}
                                        >
                                            Remove
                                        </button>
                                    </div>
                                ))}
                                <button
                                    type="button"
                                    onClick={() => addChoice(question.id)}
                                    style={addButtonStyle}
                                >
                                    + Add Choice
                                </button>
                            </div>
                        )}
                    </div>
                ))}

                {questions.length > 0 && (
                    <button
                        type="submit"
                        disabled={submitting}
                        style={submitting ? submitButtonDisabledStyle : submitButtonStyle}
                    >
                        {submitting ? 'Creating Survey...' : 'Create Survey'}
                    </button>
                )}
            </form>
        </div>
    );
};

export default CreateSurveyPage;