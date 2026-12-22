import React from 'react';
import type { Todo as TodoType } from '../types/Todo';
import { deleteTodo } from '../api/todos';
import type { Error } from '../hooks/useApp';

interface TodoProps {
  todo: TodoType;
  loading: boolean;
  setTodos: React.Dispatch<React.SetStateAction<TodoType[]>>;
  displayError: (message: Error) => void;
  focusInput: () => void;
}

export const Todo: React.FC<TodoProps> = ({
  todo,
  loading,
  setTodos,
  displayError,
  focusInput,
}) => {
  const [isDeleting, setIsDeleting] = React.useState(false);

  const handleDelete = () => {
    setIsDeleting(true);
    deleteTodo(todo.id)
      .then(() => {
        setTodos(prevTodos => prevTodos.filter(t => t.id !== todo.id));
      })
      .catch(() => {
        displayError('Unable to delete a todo');
      })
      .finally(() => {
        setIsDeleting(false);
        focusInput();
      });
  };

  return (
    <div
      key={todo.id}
      data-cy="Todo"
      className={`todo ${todo.completed ? 'completed' : ''}`}
    >
      <label
        className="todo__status-label"
        htmlFor={`todo-${todo.id}`}
        aria-label="Todo status"
      >
        <input
          id={`todo-${todo.id}`}
          data-cy="TodoStatus"
          type="checkbox"
          className="todo__status"
          checked={todo.completed}
          onChange={() => {}}
        />
      </label>

      <span data-cy="TodoTitle" className="todo__title">
        {todo.title}
      </span>

      <button
        type="button"
        className="todo__remove"
        data-cy="TodoDelete"
        onClick={handleDelete}
      >
        ×
      </button>

      <div
        data-cy="TodoLoader"
        className={
          loading || isDeleting ? 'modal overlay is-active' : 'modal overlay'
        }
      >
        <div className="modal-background has-background-white" />
        <div className="loader" />
      </div>
    </div>
  );
};
