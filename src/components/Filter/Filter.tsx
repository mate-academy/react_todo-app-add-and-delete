import { memo, useCallback } from 'react';
import { FilterValues } from '../../types/FilterValues';
import classNames from 'classnames';

type Props = {
  setFilterValue: (filterValue: FilterValues) => void;
  filterValue: FilterValues;
};

export const FILTERS: { value: FilterValues; href: string }[] = [
  { value: 'All', href: '#/' },
  { value: 'Active', href: '#/active' },
  { value: 'Completed', href: '#/completed' },
];

export const Filter = memo(function Filter({
  setFilterValue,
  filterValue,
}: Props) {
  const handleFilterClick = useCallback(
    (value: FilterValues) => (event: React.MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      setFilterValue(value);
    },
    [setFilterValue],
  );

  return (
    <nav className="filter" data-cy="Filter">
      {FILTERS.map(({ value, href }) => (
        <a
          key={value}
          href={href}
          className={classNames('filter__link', {
            selected: filterValue === value,
          })}
          data-cy={`FilterLink${value}`}
          onClick={handleFilterClick(value)}
        >
          {value}
        </a>
      ))}
    </nav>
  );
});
