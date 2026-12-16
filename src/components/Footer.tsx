import React, { useState } from 'react';
import cn from 'classnames';
import { Todo } from '../types/Todo';

type Props = {
  todos: Todo[];
  handleLoading: () => void;
  handleFilter: (filter: string) => void;
  handleClearCompletedTodo: () => void;
  handleCountItems: () => number;
};

export const Footer: React.FC<Props> = ({
  todos,
  handleFilter,
  handleClearCompletedTodo,
  handleLoading,
  handleCountItems,
}) => {
  const [numOfSelected, setNumOfSelected] = useState(0);
  const hasCompletedTodos = todos.some(todo => todo.completed);

  const filters = ['All', 'Active', 'Completed'];

  const onClickFilterAll = (index: number, name: string) => {
    setNumOfSelected(index);
    handleFilter(name);
  };

  const onClickClearAllCompleted = () => {
    handleLoading();
    handleClearCompletedTodo();
  };

  return (
    <footer className="todoapp__footer" data-cy="Footer">
      <span className="todo-count" data-cy="TodosCounter">
        {handleCountItems()} items left
      </span>
      {/* Active link should have the 'selected' class */}
      <nav className="filter" data-cy="Filter">
        {filters.map((filter, index) => {
          return (
            <a
              key={index}
              href="#/"
              className={cn('filter__link', {
                selected: numOfSelected === index,
              })}
              data-cy={`FilterLink${filter}`}
              onClick={() => onClickFilterAll(index, filter.toLowerCase())}
            >
              {filter}
            </a>
          );
        })}
      </nav>
      {/* this button should be disabled if there are no completed todos */}
      <button
        type="button"
        className="todoapp__clear-completed"
        data-cy="ClearCompletedButton"
        disabled={!hasCompletedTodos}
        onClick={onClickClearAllCompleted}
      >
        Clear completed
      </button>
    </footer>
  );
};
