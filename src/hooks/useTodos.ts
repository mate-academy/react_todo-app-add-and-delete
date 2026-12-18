import { useEffect, useMemo, useRef, useState } from 'react';
import { Todo } from '../types/Todo';
import { filterTodos } from '../utils/filterTodos';
import {
  addTodo,
  deleteTodo,
  getTodos,
  updateTodo,
  USER_ID,
} from '../api/todos';
import { ErrorMessage } from '../types/ErrorMessage';
import { Status } from '../types/Status';

export const useTodos = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [tempTodo, setTempTodo] = useState<Todo | null>(null);
  const [title, setTitle] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loadingIds, setLoadingIds] = useState<number[]>([]);
  const [status, setStatus] = useState<Status>(Status.All);
  const [errorMessage, setErrorMessage] = useState<ErrorMessage>(
    ErrorMessage.None,
  );

  const inputRef = useRef<HTMLInputElement>(null);
  const errorTimer = useRef<number | undefined>(undefined);

  const showError = (message: ErrorMessage) => {
    window.clearTimeout(errorTimer.current);
    setErrorMessage(message);
    errorTimer.current = window.setTimeout(
      () => setErrorMessage(ErrorMessage.None),
      3000,
    );
  };

  useEffect(() => {
    if (!USER_ID) {
      return undefined;
    }

    getTodos()
      .then(setTodos)
      .catch(() => showError(ErrorMessage.Load));

    return () => window.clearTimeout(errorTimer.current);
  }, []);

  // focus on mount and after every response (when the input is enabled again)
  useEffect(() => {
    if (!isSubmitting) {
      inputRef.current?.focus();
    }
  }, [isSubmitting]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      showError(ErrorMessage.EmptyTitle);

      return;
    }

    const newTodo = {
      userId: USER_ID,
      title: trimmedTitle,
      completed: false,
    };

    setTempTodo({ id: 0, ...newTodo });
    setIsSubmitting(true);

    addTodo(newTodo)
      .then(createdTodo => {
        setTodos(current => [...current, createdTodo]);
        setTitle('');
      })
      .catch(() => showError(ErrorMessage.Add))
      .finally(() => {
        setTempTodo(null);
        setIsSubmitting(false);
      });
  };

  const handleDelete = (todoId: number) => {
    setLoadingIds(current => [...current, todoId]);

    return deleteTodo(todoId)
      .then(() => {
        setTodos(current => current.filter(todo => todo.id !== todoId));

        return true;
      })
      .catch(() => {
        showError(ErrorMessage.Delete);

        return false;
      })
      .finally(() => {
        setLoadingIds(current => current.filter(id => id !== todoId));
        inputRef.current?.focus();
      });
  };

  const handleUpdate = (
    todoId: number,
    data: Partial<Pick<Todo, 'title' | 'completed'>>,
  ) => {
    setLoadingIds(current => [...current, todoId]);

    return updateTodo(todoId, data)
      .then(updatedTodo => {
        setTodos(current =>
          current.map(todo => (todo.id === todoId ? updatedTodo : todo)),
        );

        return true;
      })
      .catch(() => {
        showError(ErrorMessage.Update);

        return false;
      })
      .finally(() => {
        setLoadingIds(current => current.filter(id => id !== todoId));
      });
  };

  const handleToggle = (todo: Todo) => {
    handleUpdate(todo.id, { completed: !todo.completed });
  };

  const handleRename = (todoId: number, newTitle: string) => {
    return handleUpdate(todoId, { title: newTitle });
  };

  const handleToggleAll = () => {
    const newStatus = todos.some(todo => !todo.completed);

    // only the todos whose status actually changes
    todos
      .filter(todo => todo.completed !== newStatus)
      .forEach(todo => handleUpdate(todo.id, { completed: newStatus }));
  };

  const handleClearCompleted = () => {
    todos.filter(todo => todo.completed).forEach(todo => handleDelete(todo.id));
  };

  const visibleTodos = useMemo(
    () => filterTodos(todos, status),
    [todos, status],
  );

  const activeCount = useMemo(
    () => todos.filter(todo => !todo.completed).length,
    [todos],
  );

  const hasCompleted = todos.length !== activeCount;
  const allCompleted = todos.length > 0 && activeCount === 0;

  return {
    todos,
    visibleTodos,
    tempTodo,
    activeCount,
    hasCompleted,
    allCompleted,
    title,
    setTitle,
    isSubmitting,
    inputRef,
    status,
    setStatus,
    loadingIds,
    errorMessage,
    setErrorMessage,
    handleSubmit,
    handleDelete,
    handleToggle,
    handleRename,
    handleToggleAll,
    handleClearCompleted,
  };
};
