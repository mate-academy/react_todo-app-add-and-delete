import { Todo } from '../types/Todo';
import { client } from '../utils/fetchClient';

export const USER_ID = 4630;

export const getTodos = (userId: number) => {
  return client.get<Todo[]>(`/todos?userId=${userId}`);
};

export const deleteTodo = (todoID: number) => {
  return client.delete(`/todos/${todoID}`);
};

export const addTodo = ({
  title,
  userId,
  completed,
}: Omit<Todo, 'id'>): Promise<Todo> => {
  return client.post(`/todos/`, {
    title,
    userId,
    completed,
  });
};

export const patchStatus = ({
  id,
  completed,
}: Pick<Todo, 'id' | 'completed'>): Promise<Todo> => {
  return client.patch(`/todos/${id}`, {
    completed,
  });
};

export const patchTitle = ({
  id,
  title,
}: Pick<Todo, 'id' | 'title'>): Promise<Todo> => {
  return client.patch(`/todos/${id}`, {
    title,
  });
};

// Add more methods here
