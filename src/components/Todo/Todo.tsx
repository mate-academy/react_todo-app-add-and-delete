import { memo } from 'react';
import { Todo as TodoType } from '../../types/Todo';
import classNames from 'classnames';
import { TodoLoader } from '../TodoLoader';

type Props = {
  todo: TodoType;
  isLoading: boolean;
  deleteTodo: (id: number) => void;
  deletedIds: number[];
};

export const Todo = memo(function Todo({
  todo,
  isLoading,
  deleteTodo,
  deletedIds,
}: Props): React.JSX.Element {
  return (
    <div
      data-cy="Todo"
      className={classNames('todo', { completed: todo.completed })}
    >
      <label className="todo__status-label" htmlFor={`todoStatus-${todo.id}`}>
        <input
          id={`todoStatus-${todo.id}`}
          data-cy="TodoStatus"
          type="checkbox"
          className="todo__status"
          checked={todo.completed}
        />
        {''}
      </label>

      <span data-cy="TodoTitle" className="todo__title">
        {todo.title}
      </span>

      <button
        type="button"
        className="todo__remove"
        onClick={() => {
          deleteTodo(todo.id);
        }}
        data-cy="TodoDelete"
      >
        Г—
      </button>

      <TodoLoader
        isLoading={isLoading}
        isDeleting={deletedIds.includes(todo.id)}
      />
    </div>
  );
});
