/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable jsx-a11y/control-has-associated-label */
import React, { useState, useEffect } from 'react';
import { UserWarning } from './UserWarning';
import { USER_ID, getTodos, addTodo, deleteTodo } from './api/todos';
import { Todo } from './types/Todo';
import classNames from 'classnames';
import { TodoList } from './components/Todo/TodoList';
import { Status } from './types/Status';
import { Filter } from './components/Filter/Filter';
import { NewTodo } from './components/NewTodo/NewTodo';
import { TodoItem } from './components/TodoItem/TodoItem';

export const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [errorMessage, setErrorMessage] = useState('');
  const [status, setStatus] = useState<Status>(Status.All);
  const [tempTodo, setTempTodo] = useState<Todo | null>(null);
  const [deletingTodoIds, setDeletingTodoIds] = useState<number[]>([]);
  const [focusRequest, setFocusRequest] = useState(0);
  const canClearCompleted = todos.some(
    todo => todo.completed && !deletingTodoIds.includes(todo.id),
  );
  const visibleTodos = todos.filter(todo => {
    if (status === Status.All) {
      return true;
    } else if (status === Status.Active) {
      return !todo.completed;
    } else if (status === Status.Completed) {
      return todo.completed;
    }
  });
  const allCompleted =
    todos.length > 0 &&
    todos.every(todo => {
      return todo.completed;
    });

  const handleHideError = () => {
    setErrorMessage('');
  };

  const activeTodosCount = todos.filter(todo => !todo.completed).length;

  useEffect(() => {
    if (!USER_ID) {
      return;
    }

    setErrorMessage('');

    getTodos()
      .then(setTodos)
      .catch(() => {
        setErrorMessage('Unable to load todos');
      });
  }, []);

  useEffect(() => {
    if (!errorMessage) {
      return;
    }

    const closeTimer = setTimeout(() => {
      setErrorMessage('');
    }, 3000);

    return () => {
      clearTimeout(closeTimer);
    };
  }, [errorMessage]);

  if (!USER_ID) {
    return <UserWarning />;
  }

  const handleAddTodo = (title: string) => {
    setErrorMessage('');
    setTempTodo({
      id: 0,
      title,
      userId: USER_ID,
      completed: false,
    });

    return addTodo(title)
      .then(createdTodo =>
        setTodos(currentTodos => [...currentTodos, createdTodo]),
      )
      .catch(error => {
        setErrorMessage('Unable to add a todo');
        throw error;
      })
      .finally(() => {
        setTempTodo(null);
      });
  };

  const handleDeleteTodo = (todoID: number) => {
    setErrorMessage('');
    setDeletingTodoIds(currentIds => [...currentIds, todoID]);

    return deleteTodo(todoID)
      .then(() => {
        setTodos(currentTodos => {
          return currentTodos.filter(todo => todo.id !== todoID);
        });
      })
      .catch(() => {
        setErrorMessage('Unable to delete a todo');
      })
      .finally(() => {
        setDeletingTodoIds(currentIds => {
          return currentIds.filter(id => id !== todoID);
        });
        setFocusRequest(currentRequest => currentRequest + 1);
      });
  };

  const handleClearCompleted = () => {
    const completedTodos = todos.filter(
      todo => todo.completed && !deletingTodoIds.includes(todo.id),
    );

    completedTodos.forEach(todo => handleDeleteTodo(todo.id));
  };

  return (
    <div className="todoapp">
      <h1 className="todoapp__title">todos</h1>

      <div className="todoapp__content">
        <header className="todoapp__header">
          {/* this button should have `active` class only if all todos are completed */}
          {todos.length > 0 && (
            <button
              type="button"
              className={classNames('todoapp__toggle-all', {
                active: allCompleted,
              })}
              data-cy="ToggleAllButton"
            />
          )}

          {/* Add a todo on form submit */}
          <NewTodo
            onError={setErrorMessage}
            onAdd={handleAddTodo}
            focusRequest={focusRequest}
          />
        </header>
        {todos.length > 0 && (
          <TodoList
            todos={visibleTodos}
            deletingTodoIds={deletingTodoIds}
            onDelete={handleDeleteTodo}
          />
        )}
        {tempTodo !== null && <TodoItem todo={tempTodo} isProcessed />}

        {/* Hide the footer if there are no todos */}
        {todos.length > 0 && (
          <footer className="todoapp__footer" data-cy="Footer">
            <span className="todo-count" data-cy="TodosCounter">
              {activeTodosCount} items left
            </span>

            {/* Active link should have the 'selected' class */}
            <Filter status={status} onStatusChange={setStatus} />

            {/* this button should be disabled if there are no completed todos */}
            <button
              type="button"
              className="todoapp__clear-completed"
              data-cy="ClearCompletedButton"
              disabled={!canClearCompleted}
              onClick={handleClearCompleted}
            >
              Clear completed
            </button>
          </footer>
        )}
      </div>

      {/* DON'T use conditional rendering to hide the notification */}
      {/* Add the 'hidden' class to hide the message smoothly */}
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
          onClick={handleHideError}
        />
        {errorMessage}
      </div>
    </div>
  );
};
