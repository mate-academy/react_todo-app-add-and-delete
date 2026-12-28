import { useEffect, useState } from 'react';
import { getTodos } from '../api/todos';
import { Todo } from '../types/Todo';
import { ErrorValues } from '../types/ErrorValues';
import { deleteTodos } from '../api/todos';

export const useTodos = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [deletedIds, setDeletedIds] = useState<number[]>([]);
  const [errorText, setErrorText] = useState<ErrorValues>(
    ErrorValues.clearError,
  );

  const deleteTodo = (id: number) => {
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
  };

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
