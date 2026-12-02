/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable jsx-a11y/control-has-associated-label */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import classNames from 'classnames';
import { UserWarning } from './UserWarning';
import { USER_ID, addTodo, deleteTodo, getTodos } from './api/todos';
import { Todo } from './types/Todo';
import { TodoItem } from './component/TodoItems';
enum Status {
  All = 'all',
  Active = 'active',
  Completed = 'completed',
}
/* fahjhdfjhds*/
enum ErrorMessage {
  None = '',
  Load = 'Unable to load todos',
  EmptyTitle = 'Title should not be empty',
  Add = 'Unable to add a todo',
  Delete = 'Unable to delete a todo',
  Update = 'Unable to update a todo',
}

const FILTER_LINKS: {
  status: Status;
  label: string;
  href: string;
  cy: string;
}[] = [
  { status: Status.All, label: 'All', href: '#/', cy: 'FilterLinkAll' },
  {
    status: Status.Active,
    label: 'Active',
    href: '#/active',
    cy: 'FilterLinkActive',
  },
  {
    status: Status.Completed,
    label: 'Completed',
    href: '#/completed',
    cy: 'FilterLinkCompleted',
  },
];

function filterTodos(todos: Todo[], status: Status): Todo[] {
  switch (status) {
    case Status.Active:
      return todos.filter(todo => !todo.completed);
    case Status.Completed:
      return todos.filter(todo => todo.completed);
    default:
      return todos;
  }
}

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
      })
      .catch(() => showError(ErrorMessage.Delete))
      .finally(() => {
        setLoadingIds(current => current.filter(id => id !== todoId));
        inputRef.current?.focus();
      });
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
        <header className="todoapp__header">
          {todos.length > 0 && (
            <button
              type="button"
              className={classNames('todoapp__toggle-all', {
                active: allCompleted,
              })}
              data-cy="ToggleAllButton"
            />
          )}

          <form onSubmit={handleSubmit}>
            <input
              data-cy="NewTodoField"
              type="text"
              className="todoapp__new-todo"
              placeholder="What needs to be done?"
              ref={inputRef}
              value={title}
              disabled={isSubmitting}
              onChange={event => setTitle(event.target.value)}
            />
          </form>
        </header>

        <section className="todoapp__main" data-cy="TodoList">
          {visibleTodos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              isLoading={loadingIds.includes(todo.id)}
              onDelete={handleDelete}
            />
          ))}

          {tempTodo && <TodoItem todo={tempTodo} isLoading />}
        </section>

        {todos.length > 0 && (
          <footer className="todoapp__footer" data-cy="Footer">
            <span className="todo-count" data-cy="TodosCounter">
              {activeCount} items left
            </span>

            <nav className="filter" data-cy="Filter">
              {FILTER_LINKS.map(link => (
                <a
                  key={link.status}
                  href={link.href}
                  className={classNames('filter__link', {
                    selected: status === link.status,
                  })}
                  data-cy={link.cy}
                  onClick={event => {
                    event.preventDefault();
                    setStatus(link.status);
                  }}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              className="todoapp__clear-completed"
              data-cy="ClearCompletedButton"
              disabled={!hasCompleted}
              onClick={handleClearCompleted}
            >
              Clear completed
            </button>
          </footer>
        )}
      </div>

      {/* The notification is always rendered; `hidden` hides it smoothly */}
      <div
        data-cy="ErrorNotification"
        className={classNames(
          'notification is-danger is-light has-text-weight-normal',
          { hidden: !errorMessage },
        )}
      >
        <button
          data-cy="HideErrorButton"
          type="button"
          className="delete"
          onClick={() => setErrorMessage(ErrorMessage.None)}
        />
        {errorMessage}
      </div>
    </div>
  );
};
