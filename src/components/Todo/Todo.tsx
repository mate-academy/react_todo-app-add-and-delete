import { memo } from 'react';
import { Todo as TodoType } from '../../types/Todo';
import classNames from 'classnames';

type Props = {
  todo: TodoType;
};

export const Todo = memo(function Todo({ todo }: Props) {
  return (
    <div
      data-cy="Todo"
      className={classNames('todo', { completed: todo.completed })}
    >
      <label className="todo__status-label" htmlFor="todoStatus">
        <input
          id="todoStatus"
          data-cy="TodoStatus"
          type="checkbox"
          className="todo__status"
          checked={todo.completed}
        />{' '}
        {}
      </label>

      <span data-cy="TodoTitle" className="todo__title">
        {todo.title}
      </span>

      <button type="button" className="todo__remove" data-cy="TodoDelete">
        ×
      </button>

      <div data-cy="TodoLoader" className={classNames('modal overlay')}>
        <div className="modal-background has-background-white-ter " />
        <div className="loader" />
      </div>
    </div>
  );
});
