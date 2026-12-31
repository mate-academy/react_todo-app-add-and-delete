import { useCallback, useEffect, useState } from 'react';
import { Todo } from '../types/Todo';
import { ErrorValues } from '../types/ErrorValues';
import { deleteTodos, getTodos } from '../api/todos';

export const useTodos = (): {
  todos: Todo[];
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
  errorText: ErrorValues;
  setErrorText: React.Dispatch<React.SetStateAction<ErrorValues>>;
  deleteTodo: (id: number) => Promise<void>;
  deletedIds: number[];
  setDeletedIds: React.Dispatch<React.SetStateAction<number[]>>;
} => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [deletedIds, setDeletedIds] = useState<number[]>([]);
  const [errorText, setErrorText] = useState<ErrorValues>(
    ErrorValues.clearError,
  );

  const deleteTodo = useCallback((id: number) => {
    setDeletedIds((prevIds: number[]) => {
      return [...prevIds, id];
    });

    return deleteTodos(id)
      .then(() => {
        setTodos((prevTodos: Todo[]) => {
          return prevTodos.filter((currTodo: Todo) => {
            return currTodo.id !== id;
          });
        });
      })
      .catch(() => {
        setErrorText(ErrorValues.deleteError);
      })
      .finally(() => {
        setDeletedIds((prevIds: number[]) => {
          return prevIds.filter(currId => currId !== id);
        });
      });
  }, []);

  useEffect(() => {
    getTodos()
      .then(setTodos)
      .catch(() => {
        setErrorText(ErrorValues.loadError);
      });
  }, []);

  return {
    todos,
    setTodos,
    errorText,
    setErrorText,
    deleteTodo,
    deletedIds,
    setDeletedIds,
  };
};
