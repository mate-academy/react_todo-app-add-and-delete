import React, { useEffect } from 'react';
import type { Todo } from '../types/Todo';
import { addTodo, USER_ID } from '../api/todos';
import type { Error } from '../hooks/useApp';
import { useState } from 'react';

interface HeaderProps {
  todos: Todo[];
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
  setErrorMessage: React.Dispatch<React.SetStateAction<Error | ''>>;
  setShowError: React.Dispatch<React.SetStateAction<boolean>>;
  displayError: (message: Error) => void;
  setTempTodo: React.Dispatch<React.SetStateAction<Todo | null>>;
  inputRef: React.RefObject<HTMLInputElement>;
}

export const Header: React.FC<HeaderProps> = ({
  todos,
  setTodos,
  setErrorMessage,
  setShowError,
  displayError,
  setTempTodo,
  inputRef,
}) => {
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    if (!isAdding) {
      inputRef.current?.focus();
    }
  }, [isAdding]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setErrorMessage('');
    setShowError(false);

    const input = event.currentTarget.elements.namedItem(
      'todo',
    ) as HTMLInputElement;
    const title = input.value.trim();

    if (!title) {
      displayError('Title should not be empty');
      input.focus();

      return;
    }

    setIsAdding(true);

    setTempTodo({ id: 0, userId: USER_ID, title, completed: false });

    // Call the API to add the new todo here
    addTodo(title)
      .then(newTodo => {
        setTodos(prevTodos => [...prevTodos, newTodo]);
        input.value = '';
      })
      .catch(() => {
        displayError('Unable to add a todo');
      })
      .finally(() => {
        setIsAdding(false);
        setTempTodo(null);
      });
  };

  return (
    <header className="todoapp__header">
      <button
        type="button"
        className={`todoapp__toggle-all ${todos.every(todo => todo.completed) ? 'active' : ''}`}
        data-cy="ToggleAllButton"
      />
      <form onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          data-cy="NewTodoField"
          type="text"
          className="todoapp__new-todo"
          name="todo"
          placeholder="What needs to be done?"
          autoFocus
          disabled={isAdding}
        />
      </form>
    </header>
  );
};
