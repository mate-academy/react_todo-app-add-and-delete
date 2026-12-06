import React from 'react';
import classNames from 'classnames';
import { FilterOptions } from '../../types/FilterOptions';

type Props = {
  activeCount: number;
  completedCount: number;
  filter: FilterOptions;
  onFilterChange: (filter: FilterOptions) => void;
  onClearCompleted: () => void;
};

const FILTER_LINKS: {
  value: FilterOptions;
  href: string;
  label: string;
  dataCy: string;
}[] = [
  { value: 'all', href: '#/', label: 'All', dataCy: 'FilterLinkAll' },
  {
    value: 'active',
    href: '#/active',
    label: 'Active',
    dataCy: 'FilterLinkActive',
  },
  {
    value: 'completed',
    href: '#/completed',
    label: 'Completed',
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
      {activeCount} items left
    </span>

    {/* Active link should have the 'selected' class */}
    <nav className="filter" data-cy="Filter">
      {FILTER_LINKS.map(({ value, href, label, dataCy }) => (
        <a
          key={value}
          href={href}
          className={classNames('filter__link', {
            selected: filter === value,
          })}
          data-cy={dataCy}
          onClick={() => onFilterChange(value)}
        >
          {label}
        </a>
      ))}
    </nav>

    {/* this button should be disabled if there are no completed todos */}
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
