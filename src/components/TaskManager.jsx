import React from 'react';
import TaskItem from './TaskItem';
import useFetch from '../hooks/useFetch';
import { addTask, deleteTask, updateTask } from '../services/api';

function TaskManager() {
  const { tasks, setTasks } = useFetch(); // uses custom hook to load tasks

  const handleAddTask = () => {
    const newTitle = `Task ${tasks.length + 1}`;
    addTask(newTitle).then(newTask => {
      setTasks([...tasks, newTask]);
    });
  };

  const handleDeleteTask = (id) => {
    deleteTask(id).then(() => {
      setTasks(tasks.filter(task => task._id !== id));
    });
  };

  const handleToggleCompleted = (task) => {
    updateTask(task._id, { completed: !task.completed }).then(updated => {
      setTasks(tasks.map(t => (t._id === updated._id ? updated : t)));
    });
  };

  const handleEditTask = (id, newTitle) => {
    updateTask(id, { title: newTitle }).then(updated => {
      setTasks(tasks.map(t => (t._id === updated._id ? updated : t)));
    });
  };

  return (
    <div className="bg-white p-6 rounded shadow max-w-md mx-auto mt-10">
      <button
        onClick={handleAddTask}
        className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition w-full"
      >
        Add Task
      </button>

      <ul className="mt-6 space-y-3">
        {tasks.map(task => (
          <TaskItem
            key={task._id}
            task={task}
            onDelete={handleDeleteTask}
            onToggle={handleToggleCompleted}
            onEdit={handleEditTask}
          />
        ))}
      </ul>
    </div>
  );
}

export default TaskManager;
