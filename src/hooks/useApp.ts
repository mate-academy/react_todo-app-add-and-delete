import { useEffect, useRef, useState } from 'react';
import { getTodos, USER_ID } from '../api/todos';
import type { Todo } from '../types/Todo';

export type Error =
  | 'User ID is missing'
  | 'Unable to load todos'
  | 'Title should not be empty'
  | 'Unable to add a todo'
  | 'Unable to delete a todo'
  | 'Unable to update a todo';

export type Filter = 'all' | 'active' | 'completed';

export function useApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<Error | ''>('');
  const [showError, setShowError] = useState(false);
  const notificationTimeout = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );
  const hasCompletedTodos = todos.some(todo => todo.completed);
  const [filter, setFilter] = useState<Filter>('all');

  const displayError = (message: Error) => {
    setErrorMessage(message);
    setShowError(true);

    if (notificationTimeout.current !== null) {
      clearTimeout(notificationTimeout.current);
    }

    notificationTimeout.current = setTimeout(() => {
      setShowError(false);
      notificationTimeout.current = null;
    }, 3000);
  };

  useEffect(() => {
    if (notificationTimeout.current !== null) {
      clearTimeout(notificationTimeout.current);
      notificationTimeout.current = null;
    }

    setShowError(false);

    if (!USER_ID) {
      setErrorMessage('User ID is missing');
      setLoading(false);

      return;
    }

    setLoading(true);
    getTodos()
      .then(loadedTodos => {
        setTodos(loadedTodos);
      })
      .catch(() => {
        displayError('Unable to load todos');
      })
      .finally(() => setLoading(false));

    return () => {
      if (notificationTimeout.current !== null) {
        clearTimeout(notificationTimeout.current);
        notificationTimeout.current = null;
      }
    };
  }, []);

  const hideError = () => {
    setShowError(false);

    if (notificationTimeout.current !== null) {
      clearTimeout(notificationTimeout.current);
      notificationTimeout.current = null;
    }
  };

  return {
    todos,
    loading,
    errorMessage,
    setErrorMessage,
    showError,
    setShowError,
    hasCompletedTodos,
    filter,
    setFilter,
    hideError,
    setTodos,
    displayError,
  };
}
