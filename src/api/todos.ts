import { Todo } from '../types/Todo';
import { client } from '../utils/fetchClient';
import { USER_ID } from '../utils/constants';

export const getTodos = (): Promise<Todo[]> => {
  return client.get<Todo[]>(`/todos?userId=${USER_ID}`);
};

export const postTodos = (data: string): Promise<Todo> => {
  return client.post<Todo>('/todos', {
    userId: USER_ID,
    completed: false,
    title: data,
  });
};

export const deleteTodos = (todoId: number): Promise<unknown> => {
  return client.delete(`/todos/${todoId}`);
};
