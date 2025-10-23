import React from 'react';
import TaskManager from './components/TaskManager';

function App() {
  return (
    <div className="min-h-screen bg-red-100 p-6 space-y-6">
      <h1 className="text-2xl font-bold text-center text-blue-700">
        Welcome to my task manager app
      </h1>
      <p className="text-center text-gray-600">
        This reusable card uses Tailwind CSS and displays an image.
      </p>

      <TaskManager />
    </div>
  );
}

export default App;
