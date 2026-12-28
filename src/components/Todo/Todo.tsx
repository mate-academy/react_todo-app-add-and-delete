import { memo, type Dispatch, type SetStateAction } from 'react';
import { Todo as TodoType } from '../../types/Todo';
import classNames from 'classnames';
import { TodoLoader } from '../TodoLoader';
import { ErrorValues } from '../../types/ErrorValues';

type Props = {
  todo: TodoType;
  isLoading: boolean;
  setErrorText: (errorText: ErrorValues) => void;
  setTodos: Dispatch<SetStateAction<TodoType[]>>;
  deleteTodo: (id: number) => void;
  deletedIds: number[];
};

export const Todo = memo(function Todo({
  todo,
  isLoading,
  deleteTodo,
  deletedIds,
}: Props) {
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

      <button
        type="button"
        className="todo__remove"
        onClick={() => {
          deleteTodo(todo.id);
        }}
        data-cy="TodoDelete"
      >
        ×
      </button>

      <TodoLoader
        isLoading={isLoading}
        isDeleting={deletedIds.includes(todo.id)}
      />
    </div>
  );
});
