import { Filter } from '../types/Filter';
import TodoFilter from './TodoFilter';

type Props = {
  itemsLeft: number;
  completedCount: number;
  filter: Filter;
  onFilterChange: (filter: Filter) => void;
  onClearCompleted: () => void;
};

export default function TodoFooter({
  itemsLeft,
  filter,
  onFilterChange,
  completedCount,
  onClearCompleted,
}: Props) {
  return (
    <footer className="todoapp__footer" data-cy="Footer">
      <span className="todo-count" data-cy="TodosCounter">
        {itemsLeft} items left
      </span>
      <TodoFilter filter={filter} onFilterChange={onFilterChange} />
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
}
