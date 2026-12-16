/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable jsx-a11y/control-has-associated-label */

import { Todo } from '../types/Todo';

import cn from 'classnames';
import { updateTodos } from '../api/todos';
import { useState } from 'react';

type Props = {
  key: number;
  todo: Todo;
  todoPostIsLoading: true | false;
  onDelete: (id: number) => void;
  handleUpdateComplete: (todosCompleted: Todo) => void;
  handleCompleteErrors: () => void;
  handleUpdateTitle: (todo: Todo, newTitle: string) => void;
  handleClearLoad: () => void;
};

export const TodoItem: React.FC<Props> = ({
  todo,
  todoPostIsLoading,
  onDelete,
  handleUpdateComplete,
  handleCompleteErrors,
  handleUpdateTitle,
  handleClearLoad,
}) => {
  const [edit, setEdit] = useState<true | false>(false);
  const [editId, setEditId] = useState(-1);
  const [deleteId, setDeleteId] = useState(-1);

  const [currentTitle, setCurrentTitle] = useState('');

  const onDoubleClickTitle = () => {
    setEdit(true);
    setCurrentTitle(todo.title);
    setEditId(todo.id);
  };

  const handleUpdatePost = () => {
    if (currentTitle === '') {
      handleUpdateTitle(todo, '');
      onDelete(todo.id);
    } else {
      handleUpdateTitle(todo, currentTitle);
    }

    setEdit(false);
  };

  const handleChangeTitle = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentTitle(e.target.value);
  };

  const handleChangeTodoComplete = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateTodos({ completed: e.target.checked }, todo.id)
      .then(todoServer => {
        handleUpdateComplete(todoServer);
      })
      .catch(() => {
        handleCompleteErrors();
      });
  };

  const handleEnterEdit = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleUpdatePost();
    }
  };

  const handleDeleteByButton = () => {
    onDelete(todo.id);
    handleClearLoad();
    setDeleteId(todo.id);
  };

  return (
    <div
      key={todo.id}
      data-cy="Todo"
      className={cn('todo', {
        'todo completed': todo.completed,
      })}
    >
      <label className="todo__status-label">
        <input
          data-cy="TodoStatus"
          type="checkbox"
          className="todo__status"
          checked={todo.completed}
          onChange={handleChangeTodoComplete}
        />
      </label>

      {edit && editId === todo.id ? (
        <form>
          <input
            data-cy="TodoTitleField"
            type="text"
            className="todo__title-field"
            placeholder="Empty todo will be deleted"
            value={currentTitle}
            onChange={handleChangeTitle}
            onBlur={() => handleUpdatePost()}
            onKeyUp={handleEnterEdit}
          />
        </form>
      ) : (
        <>
          <span
            data-cy="TodoTitle"
            className="todo__title"
            onDoubleClick={() => {
              onDoubleClickTitle();
            }}
          >
            {todo.title}
          </span>

          <button //delete by button
            type="button"
            className="todo__remove"
            data-cy="TodoDelete"
            onClick={handleDeleteByButton}
          >
            ×
          </button>
        </>
      )}

      <div
        data-cy="TodoLoader"
        className={cn('modal overlay', {
          'is-active':
            (todoPostIsLoading && todo.id === 0) ||
            (todoPostIsLoading && todo.id === editId) ||
            todo.id === deleteId,
        })}
      >
        <div className="modal-background has-background-white-ter" />
        <div className="loader" />
      </div>
    </div>
  );
};
