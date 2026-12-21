/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable jsx-a11y/control-has-associated-label */
import React, { useEffect, useRef, useState } from 'react';
import { addTodo, deleteTodo, getTodos, USER_ID } from './api/todos';
import { Todo } from './types/Todo';
import classNames from 'classnames';
import { TodoItem } from './components/TodoItem';

type Submit = (event: React.FormEvent<HTMLFormElement>) => void;

export const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [query, setQuery] = useState('');
  const [tempTodo, setTempTodo] = useState<Todo | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [clearingIds, setClearingIds] = useState<number[]>([]);
  const [isClearing, setIsClearing] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!USER_ID) {
      return;
    }

    inputRef.current?.focus();
    setLoading(true);
    setErrorMessage('');
    getTodos()
      .then(data => setTodos(data))
      .catch(() => {
        setErrorMessage('Unable to load todos');
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setErrorMessage('');
    }, 3000);

    // Код очистки
    return () => {
      clearTimeout(timer);
    };
  }, [errorMessage]);

  useEffect(() => {
    if (!isCreating && !isClearing && !deletingId) {
      inputRef.current?.focus();
    }
  }, [isCreating, isClearing, deletingId]);

  const handleSubmit: Submit = event => {
    event.preventDefault();

    setErrorMessage('');

    if (query.trim() === '') {
      setErrorMessage('Title should not be empty');

      return;
    }

    const newTodo: Todo = {
      id: 0,
      userId: USER_ID,
      title: query.trim(),
      completed: false,
    };

    setTempTodo(newTodo);

    const { userId, title, completed } = newTodo;

    setIsCreating(true);
    addTodo({ userId, title, completed })
      .then(createdTodo => {
        setTodos(currentTodos => [...currentTodos, createdTodo]);
        setQuery('');
      })
      .catch(() => {
        setErrorMessage('Unable to add a todo');
      })
      .finally(() => {
        setIsCreating(false);
        setTempTodo(null);
      });
  };

  const handleDelete = (todoId: number): void => {
    setErrorMessage('');

    setDeletingId(todoId);

    deleteTodo(todoId)
      .then(() => {
        setTodos(currentTodos =>
          currentTodos.filter(todo => todo.id !== todoId),
        );
      })
      .catch(() => {
        setErrorMessage('Unable to delete a todo');
      })
      .finally(() => {
        setDeletingId(null);
        //inputRef.current?.focus();
      });
  };

  const completedTodos = todos
    .filter(todo => todo.completed)
    .map(item => item.id);

  const clearCompleted = async (todoIdsToDelete: number[]) => {
    setErrorMessage('');

    setClearingIds(todoIdsToDelete);

    setIsClearing(true);

    try {
      const deletedTodos = await Promise.allSettled(
        todoIdsToDelete.map(todoId => {
          return deleteTodo(todoId);
        }),
      );

      if (deletedTodos.some(response => response.status === 'rejected')) {
        setErrorMessage('Unable to delete a todo');
      }

      const completedTodoIds = todoIdsToDelete.filter((item, index) => {
        if (deletedTodos[index].status === 'fulfilled') {
          return item;
        }
      });

      setTodos(currentTodos => {
        return currentTodos.filter(todo => {
          return !completedTodoIds.includes(todo.id);
        });
      });
    } catch {
      setErrorMessage('Unable to delete a todo');
    } finally {
      setClearingIds([]);
      setIsClearing(false);
    }
  };

  const visibleTodos = todos.filter(todo => {
    if (filter === 'completed') {
      return todo.completed;
    }

    if (filter === 'active') {
      return !todo.completed;
    }

    return true;
  });

  const allCompleted = todos.every(todo => todo.completed) && todos.length > 0;
  const activeTodos = todos.filter(todo => !todo.completed);
  const completedClear = todos.some(todo => todo.completed);

  return (
    <div className="todoapp">
      <h1 className="todoapp__title">todos</h1>

      <div className="todoapp__content">
        <header className="todoapp__header">
          {/* this button should have `active` class only if all todos are completed */}
          <button
            type="button"
            className={classNames('todoapp__toggle-all', {
              active: allCompleted,
            })}
            data-cy="ToggleAllButton"
          />

          {/* Add a todo on form submit */}
          <form onSubmit={handleSubmit}>
            <input
              data-cy="NewTodoField"
              type="text"
              className="todoapp__new-todo"
              placeholder="What needs to be done?"
              value={query}
              onChange={event => {
                setQuery(event.target.value);
              }}
              ref={inputRef}
              disabled={isCreating}
            />
          </form>
        </header>

        {(todos.length > 0 || tempTodo) && (
          <section className="todoapp__main" data-cy="TodoList">
            {visibleTodos.map(todo => {
              return (
                <TodoItem
                  todo={todo}
                  loading={loading}
                  deleting={deletingId}
                  onDelete={handleDelete}
                  clearComletedId={clearingIds}
                  key={todo.id}
                />
              );
            })}

            {tempTodo && <TodoItem todo={tempTodo} loading={isCreating} />}
          </section>
        )}

        {/* Hide the footer if there are no todos */}
        {todos.length > 0 && (
          <footer className="todoapp__footer" data-cy="Footer">
            <span className="todo-count" data-cy="TodosCounter">
              {`${activeTodos.length} items left`}
            </span>

            {/* Active link should have the 'selected' class */}
            <nav className="filter" data-cy="Filter">
              <a
                href="#/"
                className={classNames('filter__link', {
                  selected: filter === 'all',
                })}
                data-cy="FilterLinkAll"
                onClick={() => setFilter('all')}
              >
                All
              </a>

              <a
                href="#/active"
                className={classNames('filter__link', {
                  selected: filter === 'active',
                })}
                data-cy="FilterLinkActive"
                onClick={() => setFilter('active')}
              >
                Active
              </a>

              <a
                href="#/completed"
                className={classNames('filter__link', {
                  selected: filter === 'completed',
                })}
                data-cy="FilterLinkCompleted"
                onClick={() => setFilter('completed')}
              >
                Completed
              </a>
            </nav>

            {/* this button should be disabled if there are no completed todos */}
            <button
              type="button"
              className="todoapp__clear-completed"
              data-cy="ClearCompletedButton"
              disabled={!completedClear || isClearing}
              onClick={() => {
                clearCompleted(completedTodos);
              }}
            >
              Clear completed
            </button>
          </footer>
        )}
      </div>

      <div
        data-cy="ErrorNotification"
        className={classNames('notification is-danger', {
          hidden: !errorMessage,
        })}
      >
        <button
          data-cy="HideErrorButton"
          type="button"
          className="delete"
          onClick={() => {
            setErrorMessage('');
          }}
        />
        {errorMessage}
        {/* Unable to update a todo */}
      </div>
    </div>
  );
};
