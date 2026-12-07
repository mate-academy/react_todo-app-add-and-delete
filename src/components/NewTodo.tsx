import React from 'react';

type Props = {
  title: string;
  onChange: (title: string) => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  disabled: boolean;
  inputRef: React.RefObject<HTMLInputElement>;
};

export const NewTodo: React.FC<Props> = ({
  title,
  onChange,
  onSubmit,
  disabled,
  inputRef,
}) => (
  <form onSubmit={onSubmit}>
    <input
      ref={inputRef}
      type="text"
      className="todoapp__new-todo"
      placeholder="What needs to be done?"
      value={title}
      onChange={event => onChange(event.target.value)}
      disabled={disabled}
      data-cy="NewTodoField"
    />
  </form>
);
