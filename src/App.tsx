import React, { useEffect, useRef, useState } from 'react';
import { Todo } from './types/Todo';
import { Filter } from './types/Filter';
import { getFilterFromHash } from './utils/filter';
import { addTodo, deleteTodo, getTodos, USER_ID } from './api/todos';
import { TodoList } from './components/TodoList';
import { TodoItem } from './components/TodoItem';
import { Footer } from './components/Footer';
import { ErrorNotification } from './components/ErrorNotification';
import { UserWarning } from './UserWarning';

export const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<Filter>(getFilterFromHash);

  const [error, setError] = useState('');
  const [errorHidden, setErrorHidden] = useState(true);
  const [loading, setLoading] = useState(true);

  const [newTodoTitle, setNewTodoTitle] = useState('');
  const [tempTodo, setTempTodo] = useState<Todo | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [deletingTodoIds, setDeletingTodoIds] = useState<number[]>([]);

  const newTodoInput = useRef<HTMLInputElement>(null);

  const errorTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showError = (message: string) => {
    if (errorTimeout.current) {
      clearTimeout(errorTimeout.current);
    }

    setError(message);
    setErrorHidden(false);

    errorTimeout.current = setTimeout(() => {
      setErrorHidden(true);
      errorTimeout.current = null;
    }, 3000);
  };

  useEffect(() => {
    newTodoInput.current?.focus();

    getTodos()
      .then(setTodos)
      .catch(() => {
        showError('Unable to load todos');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      setFilter(getFilterFromHash());
    };

    window.addEventListener('hashchange', handleHashChange);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (errorTimeout.current) {
        clearTimeout(errorTimeout.current);
      }
    };
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const title = newTodoTitle.trim();

    if (!title) {
      showError('Title should not be empty');

      return;
    }

    setIsAdding(true);

    setTempTodo({
      id: 0,
      userId: USER_ID,
      title,
      completed: false,
    });

    try {
      const createdTodo = await addTodo(title);

      setTodos(currentTodos => [...currentTodos, createdTodo]);
      setNewTodoTitle('');
    } catch {
      showError('Unable to add a todo');
    } finally {
      setTempTodo(null);
      setIsAdding(false);

      setTimeout(() => {
        newTodoInput.current?.focus();
      }, 0);
    }
  };

  const handleDelete = async (todoId: number) => {
    setDeletingTodoIds(currentIds => [...currentIds, todoId]);

    try {
      await deleteTodo(todoId);

      setTodos(currentTodos => currentTodos.filter(todo => todo.id !== todoId));
    } catch {
      showError('Unable to delete a todo');
    } finally {
      setDeletingTodoIds(currentIds => currentIds.filter(id => id !== todoId));

      setTimeout(() => {
        newTodoInput.current?.focus();
      }, 0);
    }
  };

  const handleClearCompleted = async () => {
    const completedTodos = todos.filter(todo => todo.completed);

    if (completedTodos.length === 0) {
      return;
    }

    setDeletingTodoIds(currentIds => [
      ...currentIds,
      ...completedTodos.map(todo => todo.id),
    ]);

    const results = await Promise.allSettled(
      completedTodos.map(todo => deleteTodo(todo.id)),
    );

    const successfullyDeletedIds = completedTodos
      .filter((_, index) => results[index].status === 'fulfilled')
      .map(todo => todo.id);

    const hasErrors = results.some(result => result.status === 'rejected');

    setTodos(currentTodos =>
      currentTodos.filter(todo => !successfullyDeletedIds.includes(todo.id)),
    );

    setDeletingTodoIds(currentIds =>
      currentIds.filter(id => !completedTodos.some(todo => todo.id === id)),
    );

    if (hasErrors) {
      showError('Unable to delete a todo');
    }

    setTimeout(() => {
      newTodoInput.current?.focus();
    }, 0);
  };

  const activeTodos = todos.filter(todo => !todo.completed);
  const completedTodos = todos.filter(todo => todo.completed);

  const visibleTodos = todos.filter(todo => {
    switch (filter) {
      case Filter.Active:
        return !todo.completed;

      case Filter.Completed:
        return todo.completed;

      default:
        return true;
    }
  });

  if (!USER_ID) {
    return <UserWarning />;
  }

  return (
    <div className="todoapp">
      <h1 className="todoapp__title">todos</h1>

      <div className="todoapp__content">
        <header className="todoapp__header">
          <form onSubmit={handleSubmit}>
            <input
              ref={newTodoInput}
              type="text"
              className="todoapp__new-todo"
              placeholder="What needs to be done?"
              value={newTodoTitle}
              onChange={event => setNewTodoTitle(event.target.value)}
              disabled={isAdding}
              data-cy="NewTodoField"
            />
          </form>
        </header>

        {loading ? (
          <div className="loader" />
        ) : (
          <>
            <TodoList
              todos={visibleTodos}
              deletingTodoIds={deletingTodoIds}
              onDelete={handleDelete}
            />

            {tempTodo && <TodoItem todo={tempTodo} isLoading />}

            {todos.length > 0 && (
              <Footer
                filter={filter}
                activeTodosCount={activeTodos.length}
                completedTodosCount={completedTodos.length}
                onClearCompleted={handleClearCompleted}
              />
            )}
          </>
        )}
      </div>

      <ErrorNotification
        error={error}
        hidden={errorHidden}
        onClose={() => setErrorHidden(true)}
      />
    </div>
  );
};
