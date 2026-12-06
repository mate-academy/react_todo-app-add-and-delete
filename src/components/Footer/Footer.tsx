import React from 'react';
import classNames from 'classnames';
import { Filter } from '../../types/Filter';

type Props = {
  activeCount: number;
  completedCount: number;
  filter: Filter;
  onFilterChange: (filter: Filter) => void;
  onClearCompleted: () => void;
};

const FILTER_LINKS = [
  { value: Filter.All, title: 'All', href: '#/', dataCy: 'FilterLinkAll' },
  {
    value: Filter.Active,
    title: 'Active',
    href: '#/active',
    dataCy: 'FilterLinkActive',
  },
  {
    value: Filter.Completed,
    title: 'Completed',
    href: '#/completed',
    dataCy: 'FilterLinkCompleted',
  },
];

export const Footer: React.FC<Props> = ({
  activeCount,
  completedCount,
  filter,
  onFilterChange,
  onClearCompleted,
}) => (
  <footer className="todoapp__footer" data-cy="Footer">
    <span className="todo-count" data-cy="TodosCounter">
      {`${activeCount} ${activeCount === 1 ? 'item' : 'items'} left`}
    </span>

    <nav className="filter" data-cy="Filter">
      {FILTER_LINKS.map(link => (
        <a
          key={link.value}
          href={link.href}
          className={classNames('filter__link', {
            selected: filter === link.value,
          })}
          data-cy={link.dataCy}
          onClick={() => onFilterChange(link.value)}
        >
          {link.title}
        </a>
      ))}
    </nav>

    <button
      type="button"
      className="todoapp__clear-completed"
      data-cy="ClearCompletedButton"
      disabled={completedCount === 0}
      onClick={onClearCompleted}
    >
      Clear completed
    </button>
  </footer>
);
