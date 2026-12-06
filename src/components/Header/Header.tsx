import React from 'react';
import classNames from 'classnames';

type Props = {
  inputRef: React.RefObject<HTMLInputElement>;
  title: string;
  onTitleChange: (value: string) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  isAddingTodo: boolean;
  allCompleted: boolean;
};

export const Header: React.FC<Props> = ({
  inputRef,
  title,
  onTitleChange,
  onSubmit,
  isAddingTodo,
  allCompleted,
}) => (
  <header className="todoapp__header">
    {/* this button should have `active` class only if all todos are completed */}
    <button
      type="button"
      className={classNames('todoapp__toggle-all', { active: allCompleted })}
      data-cy="ToggleAllButton"
      aria-label="Toggle all todos"
    />

    {/* Add a todo on form submit */}
    <form onSubmit={onSubmit}>
      <input
        ref={inputRef}
        data-cy="NewTodoField"
        type="text"
        className="todoapp__new-todo"
        placeholder="What needs to be done?"
        autoFocus
        value={title}
        onChange={e => onTitleChange(e.target.value)}
        disabled={isAddingTodo}
      />
    </form>
  </header>
);
