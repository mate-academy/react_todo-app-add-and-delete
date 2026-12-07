
import React from 'react';
import cn from 'classnames';
import { Filter } from '../types/Filter';
import { FILTER_HASHES } from '../utils/filter';

type Props = {
  activeTodosCount: number;
  completedTodosCount: number;
  filter: Filter;
  onClearCompleted: () => void;
};

export const Footer: React.FC<Props> = ({
  activeTodosCount,
  completedTodosCount,
  filter,
  onClearCompleted,
}) => {
  return (
    <footer className="todoapp__footer" data-cy="Footer">
      <span className="todo-count" data-cy="TodosCounter">
        {activeTodosCount} items left
      </span>

      <nav className="filter" data-cy="Filter">
        <a
          href={FILTER_HASHES[Filter.All]}
          className={cn('filter__link', {
            selected: filter === Filter.All,
          })}
          data-cy="FilterLinkAll"
        >
          All
        </a>

        <a
          href={FILTER_HASHES[Filter.Active]}
          className={cn('filter__link', {
            selected: filter === Filter.Active,
          })}
          data-cy="FilterLinkActive"
        >
          Active
        </a>

        <a
          href={FILTER_HASHES[Filter.Completed]}
          className={cn('filter__link', {
            selected: filter === Filter.Completed,
          })}
          data-cy="FilterLinkCompleted"
        >
          Completed
        </a>
      </nav>

      <button
        type="button"
        className="todoapp__clear-completed"
        data-cy="ClearCompletedButton"
        disabled={completedTodosCount === 0}
        onClick={onClearCompleted}
      >
        Clear completed
      </button>
    </footer>
  );
};
