/* eslint-disable prettier/prettier */
import React from "react";
import classNames from "classnames";

type Props = {
  hasTodos: boolean;
  allCompleted: boolean;
  title: string;
  isSubmitting: boolean;
  inputRef: React.RefObject<HTMLInputElement>;
  onTitleChange: (title: string) => void;
  onSubmit: (event: React.FormEvent) => void;
  onToggleAll: () => void;
};

export const Header: React.FC<Props> = ({
  hasTodos,
  allCompleted,
  title,
  isSubmitting,
  inputRef,
  onTitleChange,
  onSubmit,
  onToggleAll
}) => (
  <header className="todoapp__header">
    {hasTodos && (
      <button
        type="button"
        className={classNames('todoapp__toggle-all',
          {
            active: allCompleted

          })}
        data-cy='ToggleAllButton'
        onClick={onToggleAll}
      />
    )}

    <form onSubmit={onSubmit}>
      <input
        data-cy="NewTodoField"
        type="text"
        className="todoapp__new-todo"
        placeholder="What needs to be done?"
        ref={inputRef}
        value={title}
        disabled={isSubmitting}
        onChange={event => onTitleChange(event.target.value)}
      />
    </form>
  </header >
);
