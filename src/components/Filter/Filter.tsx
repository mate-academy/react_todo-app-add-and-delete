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
  const filters: FilterValues[] = ['All', 'Active', 'Completed'];

  return (
    <nav className="filter" data-cy="Filter">
      {filters.map(filter => {
        return (
          <a
            key={filter}
            href="#/"
            className={classNames('filter__link', {
              selected: filterValue === filter,
            })}
            onClick={event => {
              event.preventDefault();

              setFilterValue(filter);
            }}
            data-cy={`FilterLink${filter}`}
          >
            {filter}
          </a>
        );
      })}
    </nav>
  );
});
