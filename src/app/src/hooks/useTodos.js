import { useState, useEffect, useCallback } from 'react';
import { fetchTodos, createTodo } from '../api/todos';

export function useTodos() {
    const [todos, setTodos] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const loadTodos = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await fetchTodos();
            setTodos(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadTodos();
    }, [loadTodos]);

    const addTodo = useCallback(async (description) => {
        await createTodo(description);
        await loadTodos();
    }, [loadTodos]);

    return { todos, loading, error, addTodo };
}
