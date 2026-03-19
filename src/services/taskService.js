const API_URL = "https://dummyjson.com/todos?limit=20";

export const fetchTasks = async (token) => {
  const res = await fetch(API_URL, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  const data = await res.json();

  return data.todos.map((task) => ({
    id: task.id.toString(),
    title: task.todo,
    completed: task.completed,
    createdAt: new Date(
      Date.now() - Math.floor(Math.random() * 7 * 24 * 60 * 60 * 1000)
    ).toISOString(), // simulate varied creation times for sorting demo
  }));
};

export const createTask = (title) => ({
  id: Date.now().toString(),
  title,
  completed: false,
  createdAt: new Date().toISOString(),
});
