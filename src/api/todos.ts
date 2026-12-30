import { Todo } from '../types/Todo';
import { client } from '../utils/fetchClient';

export const USER_ID = 4627;

export const getTodos = () => {
  return client.get<Todo[]>(`/todos?userId=${USER_ID}`);
};

export const sendTodo = (todo: Omit<Todo, 'id'>) => {
  return client.post<Todo>(`/todos`, todo);
};

export const deleteTodo = (id: Todo['id']) => {
  return client.delete(`/todos/${id}`);
};

// Add more methods here
