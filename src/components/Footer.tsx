import { FilterType } from '../types/FilterType';
import { Todo } from '../types/Todo';
import { FilterLink } from './FilterLink';

type Props = {
  allTodos: Todo[];
  selectedFilterType: FilterType;
  onFilterButton: (query: FilterType) => void;
  onClearCompletedTodos: () => void;
};

export const Footer: React.FC<Props> = ({
  allTodos,
  selectedFilterType,
  onFilterButton,
  onClearCompletedTodos,
}) => {
  const filterTypes = [FilterType.All, FilterType.Active, FilterType.Completed];

  return (
    <footer className="todoapp__footer" data-cy="Footer">
      <span className="todo-count" data-cy="TodosCounter">
        {allTodos.filter(t => !t.completed).length + ' items left'}
      </span>

      <nav className="filter" data-cy="Filter">
        {filterTypes.map((filter, index) => (
          <FilterLink
            key={index}
            filterType={filter}
            selectedFilterType={selectedFilterType}
            onFilterButton={onFilterButton}
          />
        ))}
      </nav>

      <button
        type="button"
        className="todoapp__clear-completed"
        data-cy="ClearCompletedButton"
        disabled={!allTodos.some(t => t.completed)}
        onClick={onClearCompletedTodos}
      >
        Clear completed
      </button>
    </footer>
  );
};
