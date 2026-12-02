import { Filter } from '../types/Filter';
import TodoFilter from './TodoFilter';

type Props = {
  itemsLeft: number;
  completedCount: number;
  filter: Filter;
  setFilter: (filter: Filter) => void;
  onClearCompleted: () => void;
};

export default function TodoFooter({
  itemsLeft,
  filter,
  setFilter,
  completedCount,
  onClearCompleted,
}: Props) {
  return (
    <footer className="todoapp__footer" data-cy="Footer">
      <span className="todo-count" data-cy="TodosCounter">
        {itemsLeft} items left
      </span>
      <TodoFilter filter={filter} onFilterChange={setFilter} />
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
