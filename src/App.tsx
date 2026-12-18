import React, { useEffect, useRef, useState } from 'react';
import cn from 'classnames';
import { UserWarning } from './UserWarning';
import * as todosService from './api/todos';
import { Todo } from './types/Todo';
import { TodoList } from './components/TodoList/Todolist';
import { Loader } from './components/Loader/Loader';

export const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [filter, setFilter] = useState('all');
  const [tempTodo, setTempTodo] = useState<Todo | null>(null);
  const [loadingIds, setLoadingIds] = useState<number[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [todoField, setTodoField] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const activeCount = todos.filter(todo => !todo.completed).length;
  const hasCompleted = todos.length !== activeCount;

  // #region MOUNT
  useEffect(() => {
    if (!todosService.USER_ID) {
      return;
    }

    setErrorMessage('');
    setIsLoading(true);

    todosService
      .getTodos(todosService.USER_ID)
      .then(setTodos)
      .catch(() => setErrorMessage('Unable to load todos'))
      .finally(() => setIsLoading(false));
  }, []);
  // #endregion

  useEffect(() => {
    if (!errorMessage) {
      return undefined;
    }

    const timerId = setTimeout(() => setErrorMessage(''), 3000);

    return () => clearTimeout(timerId);
  }, [errorMessage]);

  useEffect(() => {
    if (!isSubmitting) {
      inputRef.current?.focus();
    }
  }, [isSubmitting]);

  if (!todosService.USER_ID) {
    return <UserWarning />;
  }

  // #region handle status processing
  const handleStatusAll = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setFilter('all');
  };

  const handleStatusActive = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setFilter('active');
  };

  const handleStatusCompleted = (
    event: React.MouseEvent<HTMLAnchorElement>,
  ) => {
    event.preventDefault();
    setFilter('completed');
  };
  // #endregion

  // #region  DELETE
  const removeTodo = async (todoID: number): Promise<boolean> => {
    setLoadingIds(current => [...current, todoID]);

    try {
      await todosService.deleteTodo(todoID);
      setTodos(currentTodo => currentTodo.filter(todo => todo.id !== todoID));

      return true;
    } catch (error) {
      return false;
    } finally {
      setLoadingIds(current => current.filter(id => id !== todoID));
    }
  };

  const handleDeleteTodo = async (todoID: number): Promise<boolean> => {
    setErrorMessage('');

    const isSuccess = await removeTodo(todoID);

    if (isSuccess) {
      inputRef.current?.focus();
    } else {
      setErrorMessage('Unable to delete a todo');
    }

    return isSuccess;
  };

  const handleClearCompleted = async () => {
    setErrorMessage('');

    const completedTodos = todos.filter(todo => todo.completed);

    const results = await Promise.all(
      completedTodos.map(todo => removeTodo(todo.id)),
    );

    if (results.includes(false)) {
      setErrorMessage('Unable to delete a todo');
    }

    inputRef.current?.focus();
  };
  // #endregion

  // #region  ADD
  const handleNewTodoField = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTodoField(event.target.value);
  };

  const handleAddTodo = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage('');
    const normalizedTitle = todoField.trim();

    if (!normalizedTitle) {
      setErrorMessage('Title should not be empty');

      return;
    }

    const dataForCreate: Omit<Todo, 'id'> = {
      title: normalizedTitle,
      userId: todosService.USER_ID,
      completed: false,
    };

    setIsSubmitting(true);
    setTempTodo({ id: 0, ...dataForCreate });

    try {
      const newTodo = await todosService.addTodo(dataForCreate);

      setTodos(currentTodos => [...currentTodos, newTodo]);
      setTodoField('');
    } catch (error) {
      setErrorMessage('Unable to add a todo');
    } finally {
      setTempTodo(null);
      setIsSubmitting(false);
    }
  };
  // #endregion

  const handleCloseError = () => {
    setErrorMessage('');
  };

  const visibleTodos = todos.filter(todo => {
    if (filter === 'active') {
      return !todo.completed;
    }

    if (filter === 'completed') {
      return todo.completed;
    }

    return true;
  });

  return (
    <div className="todoapp">
      <h1 className="todoapp__title">todos</h1>

      <div className="todoapp__content">
        <header className="todoapp__header">
          {/* this button should have `active` class only if all todos are completed */}
          <button
            type="button"
            className="todoapp__toggle-all active"
            data-cy="ToggleAllButton"
          />

          <form onSubmit={handleAddTodo}>
            <input
              data-cy="NewTodoField"
              type="text"
              className="todoapp__new-todo"
              placeholder="What needs to be done?"
              value={todoField}
              onChange={handleNewTodoField}
              disabled={isSubmitting}
              ref={inputRef}
            />
          </form>
        </header>

        {isLoading && <Loader />}

        {!isLoading && (todos.length > 0 || tempTodo) && (
          <TodoList
            todos={visibleTodos}
            tempTodo={tempTodo}
            loadingIds={loadingIds}
            onDelete={handleDeleteTodo}
          />
        )}

        {todos.length > 0 && (
          <footer className="todoapp__footer" data-cy="Footer">
            <span className="todo-count" data-cy="TodosCounter">
              {activeCount} {activeCount === 1 ? 'item' : 'items'} left
            </span>

            <nav className="filter" data-cy="Filter">
              <a
                href="#/"
                className={cn('filter__link', { selected: filter === 'all' })}
                data-cy="FilterLinkAll"
                onClick={handleStatusAll}
              >
                All
              </a>

              <a
                href="#/active"
                className={cn('filter__link', {
                  selected: filter === 'active',
                })}
                data-cy="FilterLinkActive"
                onClick={handleStatusActive}
              >
                Active
              </a>

              <a
                href="#/completed"
                className={cn('filter__link', {
                  selected: filter === 'completed',
                })}
                data-cy="FilterLinkCompleted"
                onClick={handleStatusCompleted}
              >
                Completed
              </a>
            </nav>

            {/* this button should be disabled if there are no completed todos */}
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

      <div
        data-cy="ErrorNotification"
        className={cn(
          'notification is-danger is-light has-text-weight-normal',
          {
            hidden: !errorMessage,
          },
        )}
      >
        <button
          data-cy="HideErrorButton"
          type="button"
          className="delete"
          onClick={handleCloseError}
        />
        {errorMessage}
      </div>
    </div>
  );
};
