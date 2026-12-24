/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable jsx-a11y/control-has-associated-label */
import React from 'react';
import classNames from 'classnames';

import { UserWarning } from './UserWarning';
import { USER_ID } from './api/todos';
import { Filter } from './components/Filter/Filter';
import { TodoList } from './components/TodoList/TodoList';
import { NewTodo } from './components/NewTodo/NewTodo';
import { useTodos } from './hooks/useTodos';

export const App: React.FC = () => {
  const {
    todos,
    tempTodo,
    deletingTodoIds,
    errorMessage,
    setErrorMessage,
    currentFilter,
    setCurrentFilter,
    filteredTodos,
    activeTodosCount,
    completedTodosCount,
    deletableCompletedTodoIds,
    handleAddTodo,
    handleDeleteTodo,
    handleClearCompleted,
  } = useTodos();

  if (!USER_ID) {
    return <UserWarning />;
  }

  return (
    <div className="todoapp">
      <h1 className="todoapp__title">todos</h1>

      <div className="todoapp__content">
        <header className="todoapp__header">
          {todos.length > 0 && (
            <button
              type="button"
              className={classNames('todoapp__toggle-all', {
                active: todos.length === completedTodosCount,
              })}
              data-cy="ToggleAllButton"
            />
          )}

          <NewTodo
            onError={setErrorMessage}
            onSubmit={handleAddTodo}
            isLoading={tempTodo !== null}
            isDeleting={deletingTodoIds.length > 0}
          />
        </header>

        {(todos.length > 0 || tempTodo !== null) && (
          <TodoList
            todos={filteredTodos}
            tempTodo={tempTodo}
            handleDelete={handleDeleteTodo}
            deletingIds={deletingTodoIds}
          />
        )}

        {todos.length > 0 && (
          <footer className="todoapp__footer" data-cy="Footer">
            <span className="todo-count" data-cy="TodosCounter">
              {activeTodosCount} items left
            </span>

            <Filter
              currentFilter={currentFilter}
              setCurrentFilter={setCurrentFilter}
            />

            <button
              type="button"
              className="todoapp__clear-completed"
              data-cy="ClearCompletedButton"
              disabled={deletableCompletedTodoIds.length === 0}
              onClick={handleClearCompleted}
            >
              Clear completed
            </button>
          </footer>
        )}
      </div>

      <div
        data-cy="ErrorNotification"
        className={classNames(
          'notification',
          'is-danger',
          'is-light',
          'has-text-weight-normal',
          {
            hidden: !errorMessage,
          },
        )}
      >
        <button
          data-cy="HideErrorButton"
          type="button"
          className="delete"
          onClick={() => setErrorMessage('')}
        />

        {errorMessage}
      </div>
    </div>
  );
};
