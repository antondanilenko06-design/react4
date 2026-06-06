import React from 'react';

function ToDoItems({ tasks, onToggleTask }) {
  return (
    <ul className="todo-items">
      {tasks.length === 0 ? (
        <p className="empty-message">Нет задач</p>
      ) : (
        tasks.map((task) => (
          <li key={task.id} className="todo-item">
            <label className="todo-label">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggleTask(task.id)}
                className="todo-checkbox"
              />
              <span className={task.completed ? 'completed' : ''}>
                {task.title}
              </span>
            </label>
          </li>
        ))
      )}
    </ul>
  );
}

export default ToDoItems;