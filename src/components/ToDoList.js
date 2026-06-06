import React, { useState } from 'react';
import ToDoForm from './ToDoForm';
import ToDoItems from './ToDoItems';

function ToDoList() {
  const [tasks, setTasks] = useState([]);
  const [displayTasks, setDisplayTasks] = useState([]);
  const [filter, setFilter] = useState('all'); 

  
  const addTask = (title) => {
    const newTask = {
      id: Date.now(),
      title: title,
      completed: false,
    };
    setTasks([...tasks, newTask]);
  };

  
  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  
  const getFilteredTasks = () => {
    switch (filter) {
      case 'completed':
        return tasks.filter(task => task.completed);
      case 'active':
        return tasks.filter(task => !task.completed);
      default:
        return tasks;
    }
  };

  
  const handleSubmit = () => {
    const filtered = getFilteredTasks();
    setDisplayTasks(filtered);
  };

  return (
    <div className="todo-container">
      <h1>Todo List</h1>
      
      <ToDoForm onAddTask={addTask} />
      
      <div className="filter-buttons">
        <button 
          className={filter === 'all' ? 'active' : ''} 
          onClick={() => setFilter('all')}
        >
          Все
        </button>
        <button 
          className={filter === 'active' ? 'active' : ''} 
          onClick={() => setFilter('active')}
        >
          Активные
        </button>
        <button 
          className={filter === 'completed' ? 'active' : ''} 
          onClick={() => setFilter('completed')}
        >
          Выполненные
        </button>
      </div>
      
      <button onClick={handleSubmit} className="submit-btn">
        Submit
      </button>
      
      <ToDoItems tasks={displayTasks.length > 0 ? displayTasks : tasks} onToggleTask={toggleTask} />
    </div>
  );
}

export default ToDoList;