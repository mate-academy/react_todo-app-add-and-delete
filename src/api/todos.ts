import { Todo } from '../types/Todo';
import { client } from '../utils/fetchClient';

export const USER_ID = 4635;

export const getTodos = () => {
  return client.get<Todo[]>(`/todos?userId=${USER_ID}`);
};

export const postTodos = (data: Omit<Todo, 'id'>) => {
  return client.post<Todo>(`/todos`, data);
};

export const updateTodos = <T extends keyof Todo>(
  data: Pick<Todo, T>,
  id: number,
) => {
  return client.patch<Todo>(`/todos/${id}`, data); //changed only one property not all todo
};

export const deleteTodos = (id: number) => {
  return client.delete(`/todos/${id}`);
};
