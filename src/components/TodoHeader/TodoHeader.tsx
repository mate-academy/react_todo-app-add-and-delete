import React, { useEffect, useRef } from 'react';
import { Todo } from '../../types/Todo';

interface Props {
  query: string;
  onQuery: React.Dispatch<React.SetStateAction<string>>;
  onErrorMessage: React.Dispatch<React.SetStateAction<string>>;
  tempTodo: Todo | null;
  onAddTodo: (title: string) => void;
  todos: Todo[];
}

export const TodoHeader: React.FC<Props> = ({
  query,
  onQuery,
  onErrorMessage,
  tempTodo,
  onAddTodo,
  todos,
}) => {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const queryTrim = query.trim();

    if (!queryTrim) {
      onErrorMessage('Title should not be empty');

      return 0;
    }

    onAddTodo(queryTrim);
  };

  const focus = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (tempTodo === null) {
      focus.current?.focus();
    }
  }, [tempTodo, todos.length]);

  return (
    <header className="todoapp__header">
      {/* this button should have `active` class only if all todos are completed */}
      <button
        type="button"
        className="todoapp__toggle-all active"
        data-cy="ToggleAllButton"
      />

      {/* Add a todo on form submit */}
      <form onSubmit={event => handleSubmit(event)}>
        <input
          data-cy="NewTodoField"
          type="text"
          className="todoapp__new-todo"
          placeholder="What needs to be done?"
          autoFocus
          disabled={Boolean(tempTodo)}
          value={query}
          onChange={event => onQuery(event.target.value)}
          ref={focus}
        />
      </form>
    </header>
  );
};
