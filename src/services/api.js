const BASE_URL = 'http://localhost:3001/tasks';

export const getTasks = async () =>
  fetch(BASE_URL).then(res => res.json());

export const addTask = async (title) =>
  fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, completed: false }),
  }).then(res => res.json());

export const deleteTask = async (id) =>
  fetch(`${BASE_URL}/${id}`, { method: 'DELETE' }).then(res => res.json());

export const updateTask = async (id, data) =>
  fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }).then(res => res.json());


