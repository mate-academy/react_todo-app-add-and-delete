import React, { useState } from 'react';
import { Todo } from '../types/Todo';
import classNames from 'classnames';
import { deleteTodo } from '../api/todos';

type Props = {
  todo: Todo;
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
  isTemp: boolean;
  setErrorMessage: React.Dispatch<React.SetStateAction<string>>;
  setDeleteFinished: React.Dispatch<React.SetStateAction<boolean>>;
  deletingIds: number[];
};

export const TodoItem: React.FC<Props> = ({
  todo,
  setTodos,
  isTemp,
  setErrorMessage,
  setDeleteFinished,
  deletingIds,
}) => {
  const [isDeleting, setIsDeleting] = useState(false);

  return (
    <div
      data-cy="Todo"
      className={classNames('todo', {
        completed: todo.completed,
      })}
      key={todo.id}
    >
      <label className="todo__status-label">
        <input
          data-cy="TodoStatus"
          type="checkbox"
          className="todo__status"
          checked={todo.completed}
          readOnly
          aria-label={`Mark ${todo.title} as completed`}
        />
      </label>
      <span data-cy="TodoTitle" className="todo__title">
        {todo.title}
      </span>
      <button
        type="button"
        className="todo__remove"
        data-cy="TodoDelete"
        onClick={async () => {
          setErrorMessage('') 
          setDeleteFinished(false);
          setIsDeleting(true);
          try {
            await deleteTodo(todo.id);
            setTodos(prev => prev.filter(t => t.id !== todo.id));
          } catch (error) {
            setErrorMessage('Unable to delete a todo');
          } finally {
            setIsDeleting(false);
            setDeleteFinished(true);
          }
        }}
      >
        ×
      </button>

      {/* 'is-active' class puts this modal on top of the todo */}
      <div
        data-cy="TodoLoader"
        className={classNames('modal overlay', {
          'is-active': isTemp || isDeleting || deletingIds.includes(todo.id),
        })}
      >
        <div className={'modal-background has-background-white-ter'} />
        <div className="loader" />
      </div>
    </div>
  );
};
