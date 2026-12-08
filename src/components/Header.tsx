import React from 'react';
import classNames from 'classnames';

type Props = {
  title: string;
  onTitleChange: (title: string) => void;
  onSubmit: () => void;
  isSubmitting: boolean;
  inputRef: React.RefObject<HTMLInputElement>;
  isAllCompleted: boolean;
};

export const Header: React.FC<Props> = ({
  title,
  onTitleChange,
  onSubmit,
  isSubmitting,
  inputRef,
  isAllCompleted,
}) => {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <header className="todoapp__header">
      <button
        type="button"
        className={classNames('todoapp__toggle-all', {
          active: isAllCompleted,
        })}
        data-cy="ToggleAllButton"
      />

      <form onSubmit={handleSubmit}>
        <input
          data-cy="NewTodoField"
          type="text"
          className="todoapp__new-todo"
          placeholder="What needs to be done?"
          ref={inputRef}
          value={title}
          onChange={event => onTitleChange(event.target.value)}
          disabled={isSubmitting}
        />
      </form>
    </header>
  );
};
