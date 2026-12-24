import { Todo } from '../types/Todo';
import { client } from '../utils/fetchClient';

export const USER_ID = 4645;

export const getTodos = () => {
  return client.get<Todo[]>(`/todos?userId=${USER_ID}`);
};

export const addTodos = ({ title, completed }: Omit<Todo, 'id' | 'userId'>) => {
  return client.post<Todo>(`/todos`, {
    title,
    userId: USER_ID,
    completed,
  });
};

export const deleteTodos = (id: Todo['id']) => {
  return client.delete(`/todos/${id}`);
};
