import React, { useEffect, useRef, useState } from 'react';
import classNames from 'classnames';

type Props = {
  hasTodos: boolean;
  areAllCompleted: boolean;
  isSubmitting: boolean;
  todosCount: number;
  onAdd: (title: string) => Promise<boolean>;
  onEmptyTitle: () => void;
};

export const Header: React.FC<Props> = ({
  hasTodos,
  areAllCompleted,
  isSubmitting,
  todosCount,
  onAdd,
  onEmptyTitle,
}) => {
  const [title, setTitle] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isSubmitting) {
      inputRef.current?.focus();
    }
  }, [isSubmitting, todosCount]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      onEmptyTitle();

      return;
    }

    onAdd(trimmedTitle).then(isAdded => {
      if (isAdded) {
        setTitle('');
      }
    });
  };

  return (
    <header className="todoapp__header">
      {hasTodos && (
        <button
          type="button"
          className={classNames('todoapp__toggle-all', {
            active: areAllCompleted,
          })}
          data-cy="ToggleAllButton"
          aria-label="Toggle all todos"
        />
      )}

      <form onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          data-cy="NewTodoField"
          type="text"
          className="todoapp__new-todo"
          placeholder="What needs to be done?"
          value={title}
          disabled={isSubmitting}
          onChange={event => setTitle(event.target.value)}
        />
      </form>
    </header>
  );
};
