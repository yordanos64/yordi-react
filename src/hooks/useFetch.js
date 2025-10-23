import { useState, useEffect } from 'react';
import { getTasks } from '../services/api';

export default function useFetch() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    getTasks().then(setTasks);
  }, []);

  return { tasks, setTasks };
}
