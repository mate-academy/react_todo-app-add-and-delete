/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable jsx-a11y/control-has-associated-label */

import React, { useEffect, useState } from 'react';
import { UserWarning } from './UserWarning';
import { USER_ID, getTodos } from './api/todos';
import { Todo } from './types/Todo';
import { Filter } from './types/Filter';
import { getFilterFromHash } from './utils/filter';
import { TodoList } from './components/TodoList';
import { Footer } from './components/Footer';
import { ErrorNotification } from './components/ErrorNotification';

export const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<Filter>(getFilterFromHash);
  const [error, setError] = useState('');
  const [errorHidden, setErrorHidden] = useState(true);
  const [loading, setLoading] = useState(true);

  // Load todos from API
  useEffect(() => {
    if (!USER_ID) {
      return;
    }

    let errorTimeout: ReturnType<typeof setTimeout>;

    setErrorHidden(true);

    getTodos()
      .then(setTodos)
      .catch(() => {
        setError('Unable to load todos');
        setErrorHidden(false);

        errorTimeout = setTimeout(() => {
          setErrorHidden(true);
        }, 3000);
      })
      .finally(() => {
        setLoading(false);
      });

    return () => {
      clearTimeout(errorTimeout);
    };
  }, []);

  // Change filter when URL hash changes
  useEffect(() => {
    const handleHashChange = () => {
      setFilter(getFilterFromHash());
    };

    window.addEventListener('hashchange', handleHashChange);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  if (!USER_ID) {
    return <UserWarning />;
  }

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

  return (
    <div className="todoapp">
      <h1 className="todoapp__title">todos</h1>

      <div className="todoapp__content">
        <header className="todoapp__header">
          <button
            type="button"
            className="todoapp__toggle-all"
            data-cy="ToggleAllButton"
            disabled
          />

          <form>
            <input
              data-cy="NewTodoField"
              type="text"
              className="todoapp__new-todo"
              placeholder="What needs to be done?"
              disabled
            />
          </form>
        </header>

        {!loading && todos.length > 0 && (
          <>
            <TodoList todos={visibleTodos} />

            <Footer
              activeTodosCount={activeTodos.length}
              completedTodosCount={completedTodos.length}
              filter={filter}
            />
          </>
        )}

        {loading && (
          <section className="todoapp__main">
            <div className="loader" />
          </section>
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
