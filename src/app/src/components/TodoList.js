import React from 'react';

function TodoList({ todos, loading, error }) {
    if (loading) return <p>Loading&hellip;</p>;
    if (error) return <p style={{ color: 'red' }}>Error: {error}</p>;
    if (todos.length === 0) return <p>No todos yet.</p>;

    return (
        <ul style={{ textAlign: 'left', display: 'inline-block' }}>
            {todos.map((todo) => (
                <li key={todo.id}>{todo.description}</li>
            ))}
        </ul>
    );
}

export default TodoList;
