import React from 'react';
import classNames from 'classnames';
import { Status } from '../types/Status';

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

type Props = {
  activeCount: number;
  hasCompleted: boolean;
  status: Status;
  onStatusChange: (status: Status) => void;
  onClearCompleted: () => void;
};

export const Footer: React.FC<Props> = ({
  activeCount,
  hasCompleted,
  status,
  onStatusChange,
  onClearCompleted,
}) => {
  const handleFilterClick =
    (newStatus: Status) => (event: React.MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      onStatusChange(newStatus);
    };

  return (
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
            onClick={handleFilterClick(link.status)}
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
        onClick={onClearCompleted}
      >
        Clear completed
      </button>
    </footer>
  );
};
