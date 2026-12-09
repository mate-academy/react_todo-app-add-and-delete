import { Status } from '../../types/Status';
import classNames from 'classnames';

type Props = {
  status: Status;
  onStatusChange: (status: Status) => void;
};

export const Filter: React.FC<Props> = ({ status, onStatusChange }) => {
  return (
    <nav className="filter" data-cy="Filter">
      <a
        href="#/"
        className={classNames('filter__link', {
          selected: status === Status.All,
        })}
        data-cy="FilterLinkAll"
        onClick={() => onStatusChange(Status.All)}
      >
        All
      </a>

      <a
        href="#/active"
        className={classNames('filter__link', {
          selected: status === Status.Active,
        })}
        data-cy="FilterLinkActive"
        onClick={() => onStatusChange(Status.Active)}
      >
        Active
      </a>

      <a
        href="#/completed"
        className={classNames('filter__link', {
          selected: status === Status.Completed,
        })}
        data-cy="FilterLinkCompleted"
        onClick={() => onStatusChange(Status.Completed)}
      >
        Completed
      </a>
    </nav>
  );
};
