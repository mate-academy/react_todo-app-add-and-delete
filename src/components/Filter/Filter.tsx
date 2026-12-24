import classNames from 'classnames';
import { StatusFilter } from '../../types/StatusFilter';

type Props = {
  currentFilter: StatusFilter;
  setCurrentFilter: (status: StatusFilter) => void;
};

export const Filter: React.FC<Props> = ({
  currentFilter,
  setCurrentFilter,
}) => {
  return (
    <nav className="filter" data-cy="Filter">
      <a
        href="#/"
        className={classNames('filter__link', {
          selected: currentFilter === 'All',
        })}
        data-cy="FilterLinkAll"
        onClick={() => setCurrentFilter('All')}
      >
        All
      </a>

      <a
        href="#/active"
        className={classNames('filter__link', {
          selected: currentFilter === 'Active',
        })}
        data-cy="FilterLinkActive"
        onClick={() => setCurrentFilter('Active')}
      >
        Active
      </a>

      <a
        href="#/completed"
        className={classNames('filter__link', {
          selected: currentFilter === 'Completed',
        })}
        data-cy="FilterLinkCompleted"
        onClick={() => setCurrentFilter('Completed')}
      >
        Completed
      </a>
    </nav>
  );
};
