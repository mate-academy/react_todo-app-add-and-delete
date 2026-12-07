import { Todo } from '../types/Todo';
import { client } from '../utils/fetchClient';

// Wpisz tutaj swój prawdziwy userId
export const USER_ID = 4625;

export const getTodos = () => {
  return client.get<Todo[]>(`/todos?userId=${USER_ID}`);
};
