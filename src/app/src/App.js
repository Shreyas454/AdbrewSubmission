import './App.css';
import { useTodos } from './hooks/useTodos';
import TodoList from './components/TodoList';
import TodoForm from './components/TodoForm';

function App() {
    const { todos, loading, error, addTodo } = useTodos();

    return (
        <div className="App">
            <div>
                <h1>List of TODOs</h1>
                <TodoList todos={todos} loading={loading} error={error} />
            </div>
            <div>
                <h1>Create a ToDo</h1>
                <TodoForm onSubmit={addTodo} />
            </div>
        </div>
    );
}

export default App;
