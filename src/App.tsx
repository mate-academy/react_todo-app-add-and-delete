/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable jsx-a11y/control-has-associated-label */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { UserWarning } from './UserWarning';
import {
  USER_ID,
  addTodo,
  deleteTodo,
  getTodos,
  updateTodo,
} from './api/todos';
import { Todo } from './types/Todo';
import { Status } from './types/Status';
import { ErrorMessage } from './types/ErrorMessage';
import { filterTodos } from './utils/filterTodos';
import { Header } from './component/Header';
import { TodoList } from './component/TodoList';
import { Footer } from './component/Footer';
import { ErrorNotification } from './component/ErrorNofitication';

export const App: React.FC = () => {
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

  if (!USER_ID) {
    return <UserWarning />;
  }

  const hasCompleted = todos.length !== activeCount;
  const allCompleted = todos.length > 0 && activeCount === 0;

  return (
    <div className="todoapp">
      <h1 className="todoapp__title">todos</h1>

      <div className="todoapp__content">
        <Header
          hasTodos={todos.length > 0}
          allCompleted={allCompleted}
          title={title}
          isSubmitting={isSubmitting}
          inputRef={inputRef}
          onTitleChange={setTitle}
          onSubmit={handleSubmit}
          onToggleAll={handleToggleAll}
        />

        <TodoList
          todos={visibleTodos}
          tempTodo={tempTodo}
          loadingIds={loadingIds}
          onDelete={handleDelete}
          onToggle={handleToggle}
          onRename={handleRename}
        />

        {todos.length > 0 && (
          <Footer
            activeCount={activeCount}
            hasCompleted={hasCompleted}
            status={status}
            onStatusChange={setStatus}
            onClearCompleted={handleClearCompleted}
          />
        )}
      </div>

      <ErrorNotification
        errorMessage={errorMessage}
        onClose={() => setErrorMessage(ErrorMessage.None)}
      />
    </div>
  );
};
