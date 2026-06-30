import React, { useState } from 'react';

function TodoForm({ onSubmit }) {
    const [description, setDescription] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const trimmed = description.trim();
        if (!trimmed) return;

        setSubmitting(true);
        setError(null);
        try {
            await onSubmit(trimmed);
            setDescription('');
        } catch (err) {
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="todo">ToDo: </label>
                <input
                    id="todo"
                    type="text"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    disabled={submitting}
                    placeholder="Enter a new todo..."
                />
            </div>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <div style={{ marginTop: '5px' }}>
                <button type="submit" disabled={submitting || !description.trim()}>
                    {submitting ? 'Adding…' : 'Add To Do!'}
                </button>
            </div>
        </form>
    );
}

export default TodoForm;
