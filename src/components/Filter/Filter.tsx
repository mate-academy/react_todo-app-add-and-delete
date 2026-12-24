import { memo } from 'react';
import { FilterValues } from '../../types/FilterValues';
import classNames from 'classnames';

type Props = {
  setFilterValue: (filterValue: FilterValues) => void;
  filterValue: FilterValues;
};

export const Filter = memo(function Filter({
  setFilterValue,
  filterValue,
}: Props) {
  return (
    <nav className="filter" data-cy="Filter">
      <a
        href="#/"
        className={classNames('filter__link', {
          selected: filterValue === 'All',
        })}
        onClick={event => {
          event.preventDefault();

          setFilterValue('All');
        }}
        data-cy="FilterLinkAll"
      >
        All
      </a>

      <a
        onClick={event => {
          event.preventDefault();

          setFilterValue('Active');
        }}
        href="#/active"
        className={classNames('filter__link', {
          selected: filterValue === 'Active',
        })}
        data-cy="FilterLinkActive"
      >
        Active
      </a>

      <a
        onClick={event => {
          event.preventDefault();

          setFilterValue('Completed');
        }}
        href="#/completed"
        className={classNames('filter__link', {
          selected: filterValue === 'Completed',
        })}
        data-cy="FilterLinkCompleted"
      >
        Completed
      </a>
    </nav>
  );
});
