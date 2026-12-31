import { Todo } from '../types/Todo';
import { FilterValues } from '../types/FilterValues';
import { useMemo, useState } from 'react';

export const useTodoFilter = (todos: Todo[]): {
  filteredTodos: Todo[];
  filterValue: FilterValues;
  setFilterValue: React.Dispatch<React.SetStateAction<FilterValues>>;
} => {
  const [filterValue, setFilterValue] = useState<FilterValues>('All');

  const filteredTodos = useMemo(() => {
    return todos.filter((todo: Todo) => {
      if (filterValue === 'Completed') {
        return todo.completed;
      }

      if (filterValue === 'Active') {
        return !todo.completed;
      }

      return true;
    });
  }, [todos, filterValue]);

  return { filteredTodos, filterValue, setFilterValue };
};
