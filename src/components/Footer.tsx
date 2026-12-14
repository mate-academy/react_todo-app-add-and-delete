import React, { useState } from 'react';
import cn from 'classnames';
import { Todo } from '../types/Todo';

type Props = {
  todos: Todo[];
  handleLoading: () => void;
  handleFilter: (filter: string) => void;
  handleClearCompletedTodo: () => void;
  handleCountItems: () => number;
};

export const Footer: React.FC<Props> = ({
  todos,
  handleFilter,
  handleClearCompletedTodo,
  handleLoading,
  handleCountItems,
}) => {
  const [numOfSelected, setNumOfSelected] = useState(0);
  const hasCompletedTodos = todos.some(todo => todo.completed);

  return (
    <footer className="todoapp__footer" data-cy="Footer">
      <span className="todo-count" data-cy="TodosCounter">
        {handleCountItems()} items left
      </span>
      {/* Active link should have the 'selected' class */}
      <nav className="filter" data-cy="Filter">
        <a
          href="#/"
          className={cn('filter__link', {
            selected: numOfSelected === 0,
          })}
          data-cy="FilterLinkAll"
          onClick={() => {
            setNumOfSelected(0);
            handleFilter('all');
          }}
        >
          All
        </a>

        <a
          href="#/active"
          className={cn('filter__link', {
            selected: numOfSelected === 1,
          })}
          data-cy="FilterLinkActive"
          onClick={() => {
            setNumOfSelected(1);
            handleFilter('active');
          }}
        >
          Active
        </a>

        <a
          href="#/completed"
          className={cn('filter__link', {
            selected: numOfSelected === 2,
          })}
          data-cy="FilterLinkCompleted"
          onClick={() => {
            setNumOfSelected(2);
            handleFilter('completed');
          }}
        >
          Completed
        </a>
      </nav>
      {/* this button should be disabled if there are no completed todos */}
      <button
        type="button"
        className="todoapp__clear-completed"
        data-cy="ClearCompletedButton"
        disabled={!hasCompletedTodos}
        onClick={() => {
          handleLoading();
          handleClearCompletedTodo();
        }}
      >
        Clear completed
      </button>
    </footer>
  );
};
