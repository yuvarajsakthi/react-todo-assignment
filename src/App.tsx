import { useState, type ChangeEvent, type KeyboardEvent } from 'react';
import './App.css';

interface Todo {
  id: number;
  text: string;
}

function App() {
  const [task, setTask] = useState<string>('');
  const [todos, setTodos] = useState<Todo[]>([]);

  const addTodo = (): void => {
    if (task.trim() === '') return;
    const newTodo: Todo = { id: Date.now(), text: task.trim() };
    setTodos([...todos, newTodo]);
    setTask('');
  };

  const toggleTodo = (id: number): void => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo } : todo
      )
    );
  };

  const deleteTodo = (id: number): void => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'Enter') addTodo();
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setTask(e.target.value);
  };

  return (
    <div className="app">
      <h1>📝 To-Do List</h1>

      <div className="input-container">
        <input
          type="text"
          value={task}
          placeholder="Enter a new task..."
          onChange={handleChange}
          onKeyDown={handleKeyDown}
        />
        <button onClick={addTodo}>Add</button>
      </div>

      <ul className="todo-list">
        {todos.length === 0 ? (
          <p className="empty">No tasks yet...!!!</p>
        ) : (
          todos.map((todo) => (
            <li key={todo.id}>
              <span onClick={() => toggleTodo(todo.id)}>{todo.text}</span>
              <button onClick={() => deleteTodo(todo.id)}>❌</button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default App;
