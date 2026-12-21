/* eslint-disable jsx-a11y/label-has-associated-control */
import React from 'react';
import { Todo } from '../types/Todo';
import classNames from 'classnames';

type Props = {
  todo: Todo;
  loading: boolean;
  deleting?: number | null;
  onDelete?: (todoId: number) => void;
  clearComletedId?: number[];
};

export const TodoItem: React.FC<Props> = React.memo(
  ({ todo, loading, deleting, onDelete = () => {}, clearComletedId = [] }) => {
    // твой JSX без изменений
    return (
      <div
        data-cy="Todo"
        className={classNames('todo', {
          completed: todo.completed,
        })}
      >
        <label className="todo__status-label">
          {/* eslint-disable jsx-a11y/control-has-associated-label */}
          <input
            data-cy="TodoStatus"
            type="checkbox"
            className="todo__status"
            checked={todo.completed}
            readOnly
          />
        </label>

        <span data-cy="TodoTitle" className="todo__title">
          {todo.title}
        </span>

        <button
          type="button"
          className="todo__remove"
          data-cy="TodoDelete"
          onClick={() => onDelete(todo.id)}
        >
          ×
        </button>

        {/* 'is-active' class puts this modal on top of the todo */}
        <div
          data-cy="TodoLoader"
          className={classNames('modal overlay', {
            'is-active':
              loading ||
              todo.id === deleting ||
              clearComletedId.includes(todo.id),
          })}
        >
          <div
            className="modal-background 
          has-background-white-ter"
          />
          <div className="loader" />
        </div>
      </div>
    );
  },
);

TodoItem.displayName = 'TodoItem';
