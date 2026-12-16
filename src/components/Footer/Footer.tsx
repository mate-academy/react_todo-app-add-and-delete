import { Todo } from '../../types/Todo';
import { Status } from '../../types/Status';

type Props = {
  todos: Todo[];
  status: Status;
  setStatus: (status: Status) => void;
  onClearCompleted: () => void;
};

export const Footer = ({
  todos,
  status,
  setStatus,
  onClearCompleted,
}: Props) => {
  const filters = [
    { status: Status.All, label: 'All', href: '#/' },
    { status: Status.Active, label: 'Active', href: '#/active' },
    { status: Status.Completed, label: 'Completed', href: '#/completed' },
  ];

  return (
    <footer className="todoapp__footer" data-cy="Footer">
      <span className="todo-count" data-cy="TodosCounter">
        {todos.filter(todo => !todo.completed).length} items left
      </span>

      {/* Active link should have the 'selected' class */}
      <nav className="filter" data-cy="Filter">
        {filters.map(({ status: filterStatus, label, href }) => (
          <a
            key={filterStatus}
            href={href}
            className={`filter__link ${status === filterStatus ? 'selected' : ''}`}
            data-cy={`FilterLink${label}`}
            onClick={event => {
              event.preventDefault();
              setStatus(filterStatus);
            }}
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
        disabled={todos.filter(todo => todo.completed).length === 0}
        onClick={onClearCompleted}
      >
        Clear completed
      </button>
    </footer>
  );
};
