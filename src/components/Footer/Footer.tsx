import { Dispatch, memo, SetStateAction } from 'react';
import { Filter } from '../Filter';
import { FilterValues } from '../../types/FilterValues';
import { Todo } from '../../types/Todo';
import { ErrorValues } from '../../types/ErrorValues';

type Props = {
  setFilterValue: (filterValue: FilterValues) => void;
  filterValue: FilterValues;
  todosCounter: number;
  setTodos: Dispatch<SetStateAction<Todo[]>>;
  setDeletedIds: Dispatch<SetStateAction<number[]>>;
  todos: Todo[];
  setErrorText: (errorText: ErrorValues) => void;
  isDeleting: boolean;
  setIsDeleting: (isDeleting: boolean) => void;
  deleteTodo: (id: number) => Promise<void>;
};

export const Footer = memo(function Footer({
  setFilterValue,
  filterValue,
  deleteTodo,
  todosCounter,
  todos,
  isDeleting,
  setIsDeleting,
}: Props) {
  function clearCompleted() {
    setIsDeleting(true);
    const completedTodos = todos.filter(todo => todo.completed);

    Promise.all(
      completedTodos.map(todo => {
        return deleteTodo(todo.id);
      }),
    ).finally(() => {
      setIsDeleting(false);
    });
  }

  return (
    <footer className="todoapp__footer" data-cy="Footer">
      <span className="todo-count" data-cy="TodosCounter">
        {todosCounter} items left
      </span>

      <Filter setFilterValue={setFilterValue} filterValue={filterValue} />

      <button
        type="button"
        className="todoapp__clear-completed"
        data-cy="ClearCompletedButton"
        onClick={() => clearCompleted()}
        disabled={!todos.some(todo => todo.completed) || isDeleting}
      >
        Clear completed
      </button>
    </footer>
  );
});
