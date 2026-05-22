import { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");

  const [priority, setPriority] = useState("Medium");
  const [category, setCategory] = useState("Personal");

  const [todos, setTodos] = useState([]);

  function addTodo() {
    if (task.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      text: task,
      completed: false,

      priority: priority,
      category: category,
      createdAt: new Date().toLocaleString(),
      favorite: false,
    };

    setTodos([...todos, newTodo]);
    setTask("");
  }
  function deleteTodo(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }
  function toggleComplete(id) {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              completed: !todo.completed,
              progress: !todo.completed ? 100 : 0,
            }
          : todo,
      ),
    );
  }
  function toggleFavorite(id) {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, favorite: !todo.favorite } : todo,
      ),
    );
  }
  return (
    <div className="container">
      <div className="todo-card">
        <h1 className="title">TODO LIST</h1>

        <div className="input-section">
          <input
            type="text"
            placeholder="Enter a task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>Personal</option>
            <option>Work</option>
            <option>Study</option>
            <option>Gym</option>
          </select>
          <button onClick={addTodo}>Add</button>
        </div>
        <div className="todo-list">
          {todos.map((todo) => (
            <div
              key={todo.id}
              className={`todo-item ${todo.completed ? "completed" : ""}`}
            >
              <div className="todo-content">
                <h3>{todo.text}</h3>

                <p>
                  priority:
                  <span className={`priority ${todo.priority}`}>
                    {todo.priority}
                  </span>
                </p>
                <p>Category: {todo.category}</p>
                <small>{todo.createdAt}</small>

                <div className="progress-bar">
                  <div
                    className="progress"
                    style={{ width: `${todo.progress}%` }}
                  ></div>
                </div>
              </div>

              <button
                className="favorite-btn"
                onClick={() => toggleFavorite(todo.id)}
              >
                {todo.favorite ? "❤️" : "🤍"}
              </button>

              <button
                className="delete-btn"
                onClick={() => deleteTodo(todo.id)}
              >
                +
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
export default App;
