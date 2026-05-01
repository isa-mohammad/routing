import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

export interface Todo {
  id: number;
  title: string;
  completed: boolean;
  userId?: number;
}

// --- API Calls ---
const fetchTodos = async (): Promise<Todo[]> => {
  const response = await fetch('https://jsonplaceholder.typicode.com/todos');
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

const addTodo = async (title: string): Promise<Todo> => {
  const response = await fetch('https://jsonplaceholder.typicode.com/todos', {
    method: 'POST',
    body: JSON.stringify({ title, completed: false, userId: 1 }),
    headers: { 'Content-type': 'application/json; charset=UTF-8' },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

// --- Custom Hooks ---

export const useTodos = () => {
  return useQuery({
    queryKey: ['todos'],
    queryFn: fetchTodos,
    staleTime: 1000 * 60 * 5, // 5 minutes
    gcTime: 1000 * 60 * 10,   // 10 minutes
  });
};

export const useAddTodo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addTodo,
    onSuccess: () => {
      // Invalidate the 'todos' query to trigger a background refetch
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });
};
