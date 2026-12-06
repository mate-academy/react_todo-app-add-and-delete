import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { UserWarning } from './UserWarning';
import * as todoService from './api/todos';
import { Todo } from './types/Todo';
import { Filter } from './types/Filter';
import { ErrorMessage } from './types/ErrorMessage';
import { filterTodos } from './utils/filterTodos';
import { Header } from './components/Header';
import { TodoList } from './components/TodoList';
import { Footer } from './components/Footer';
import { ErrorNotification } from './components/ErrorNotification';

const ERROR_DELAY = 3000;

export const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [tempTodo, setTempTodo] = useState<Todo | null>(null);
  const [loadingIds, setLoadingIds] = useState<number[]>([]);
  const [filter, setFilter] = useState<Filter>(Filter.All);
  const [errorMessage, setErrorMessage] = useState<ErrorMessage>(
    ErrorMessage.None,
  );

  useEffect(() => {
    if (!errorMessage) {
      return undefined;
    }

    const timerId = setTimeout(
      () => setErrorMessage(ErrorMessage.None),
      ERROR_DELAY,
    );

    return () => clearTimeout(timerId);
  }, [errorMessage]);

  useEffect(() => {
    todoService
      .getTodos()
      .then(setTodos)
      .catch(() => setErrorMessage(ErrorMessage.Load));
  }, []);

  const addLoadingId = (todoId: number) => {
    setLoadingIds(currentIds => [...currentIds, todoId]);
  };

  const removeLoadingId = (todoId: number) => {
    setLoadingIds(currentIds => currentIds.filter(id => id !== todoId));
  };

  const handleAdd = useCallback((title: string): Promise<boolean> => {
    const newTodo = {
      title,
      completed: false,
      userId: todoService.USER_ID,
    };

    setErrorMessage(ErrorMessage.None);
    setTempTodo({ ...newTodo, id: 0 });

    return todoService
      .addTodo(newTodo)
      .then(createdTodo => {
        setTodos(currentTodos => [...currentTodos, createdTodo]);

        return true;
      })
      .catch(() => {
        setErrorMessage(ErrorMessage.Add);

        return false;
      })
      .finally(() => setTempTodo(null));
  }, []);

  const handleDelete = useCallback((todoId: number) => {
    setErrorMessage(ErrorMessage.None);
    addLoadingId(todoId);

    return todoService
      .deleteTodo(todoId)
      .then(() => {
        setTodos(currentTodos =>
          currentTodos.filter(todo => todo.id !== todoId),
        );
      })
      .catch(() => {
        setErrorMessage(ErrorMessage.Delete);
      })
      .finally(() => removeLoadingId(todoId));
  }, []);

  const activeTodos = useMemo(
    () => todos.filter(todo => !todo.completed),
    [todos],
  );

  const completedTodos = useMemo(
    () => todos.filter(todo => todo.completed),
    [todos],
  );

  const visibleTodos = useMemo(
    () => filterTodos(todos, filter),
    [todos, filter],
  );

  const areAllCompleted = todos.length > 0 && activeTodos.length === 0;

  const handleClearCompleted = () => {
    completedTodos.forEach(todo => handleDelete(todo.id));
  };

  if (!todoService.USER_ID) {
    return <UserWarning />;
  }

  return (
    <div className="todoapp">
      <h1 className="todoapp__title">todos</h1>

      <div className="todoapp__content">
        <Header
          hasTodos={todos.length > 0}
          areAllCompleted={areAllCompleted}
          isSubmitting={!!tempTodo}
          todosCount={todos.length}
          onAdd={handleAdd}
          onEmptyTitle={() => setErrorMessage(ErrorMessage.EmptyTitle)}
        />

        {(todos.length > 0 || tempTodo) && (
          <TodoList
            todos={visibleTodos}
            tempTodo={tempTodo}
            loadingIds={loadingIds}
            onDelete={handleDelete}
          />
        )}

        {todos.length > 0 && (
          <Footer
            activeCount={activeTodos.length}
            completedCount={completedTodos.length}
            filter={filter}
            onFilterChange={setFilter}
            onClearCompleted={handleClearCompleted}
          />
        )}
      </div>

      <ErrorNotification
        message={errorMessage}
        onClose={() => setErrorMessage(ErrorMessage.None)}
      />
    </div>
  );
};
