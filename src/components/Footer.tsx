import React, { useState } from 'react';
import classNames from 'classnames';
import { Todo, Filter } from '../types/Todo';
import { deleteTodo } from '../api/todos';

type Props = {
  filter: Filter;
  setFilter: React.Dispatch<React.SetStateAction<Filter>>;
  todos: Todo[];
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
  setErrorMessage: React.Dispatch<React.SetStateAction<string>>;
  setDeleteFinished: React.Dispatch<React.SetStateAction<boolean>>;
};

export const Footer: React.FC<Props> = ({
  todos,
  setTodos,
  filter,
  setFilter,
  setErrorMessage,
  setDeleteFinished,
}) => {

  const [isDeleting, setIsDeleting] = useState(false);

  return (
    <>
      {todos.length > 0 && (
        <footer className="todoapp__footer" data-cy="Footer">
          <span className="todo-count" data-cy="TodosCounter">
            {todos.filter(todo => !todo.completed).length} items left
          </span>

          {/* Active link should have the 'selected' class */}
          <nav className="filter" data-cy="Filter">
            <a
              href="#/"
              className={classNames('filter__link', {
                selected: filter === Filter.All,
              })}
              data-cy="FilterLinkAll"
              onClick={() => setFilter(Filter.All)}
            >
              All
            </a>

            <a
              href="#/active"
              className={classNames('filter__link', {
                selected: filter === Filter.Active,
              })}
              data-cy="FilterLinkActive"
              onClick={() => setFilter(Filter.Active)}
            >
              Active
            </a>

            <a
              href="#/completed"
              className={classNames('filter__link', {
                selected: filter === Filter.Completed,
              })}
              data-cy="FilterLinkCompleted"
              onClick={() => setFilter(Filter.Completed)}
            >
              Completed
            </a>
          </nav>

          {/* this button should be disabled if there are no completed todos */}
          <button
            type="button"
            className="todoapp__clear-completed"
            data-cy="ClearCompletedButton"
            disabled={isDeleting || !todos.some(todo => todo.completed)}
            onClick={async () => {
              setDeleteFinished(false);
              setIsDeleting(true)
              try {
                const result = await Promise.allSettled(
                  todos
                    .filter(todo => todo.completed)
                    .map(todo => deleteTodo(todo.id)),
                );

                const hasError = result.some(
                  item => item.status === 'rejected',
                );

                const completedTodos = todos.filter(todo => todo.completed);

                const deletedIds = completedTodos
                  .filter((_, index) => {
                    return result[index].status === 'fulfilled';
                  })
                  .map(todo => todo.id);

                if (hasError) {
                  setErrorMessage('Unable to delete a todo');
                }

                setTodos(prev =>
                  prev.filter(todo => !deletedIds.includes(todo.id)),
                );
              } catch (error) {
                setErrorMessage('Unable to delete a todo');
              } finally {
                setDeleteFinished(true);
                setIsDeleting(false)
              }
            }}
          >
            Clear completed
          </button>

          <div
            data-cy="TodoLoader"
            className={classNames('modal overlay', {
              'is-active': isDeleting,
            })}
          >
            <div className={'modal-background has-background-white-ter'} />
            <div className="loader" />
          </div>

        </footer>
      )}
    </>
  );
};
