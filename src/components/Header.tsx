import React, { useState } from 'react';
import { updateTodos } from '../api/todos';
import { Todo } from '../types/Todo';
import cn from 'classnames';

type Props = {
  todos: Todo[];
  title: string;
  inputRef: React.RefObject<HTMLInputElement>;
  isLoadInput: true | false;
  handleTodos: (todosServer: Todo[]) => void;
  handleCompleteErrors: () => void;
  handleInputNewTodo: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleFormSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
};

export const Header: React.FC<Props> = ({
  todos,
  title,
  inputRef,
  isLoadInput,
  handleTodos,
  handleCompleteErrors,
  handleInputNewTodo,
  handleFormSubmit,
}) => {
  const [isChanged, setIsChanged] = useState(false);

  const handleCompleteAll = () => {
    setIsChanged(prev => !prev);
    let promises;

    if (!isChanged) {
      promises = todos.map(todo => {
        if (todo.completed !== true) {
          return updateTodos({ completed: true }, todo.id);
        }

        return todo;
      });
    } else {
      promises = todos.map(todo => {
        if (todo.completed !== false) {
          return updateTodos({ completed: false }, todo.id);
        }

        return todo;
      });
    }

    Promise.all(promises)
      .then(todosServer => {
        if (todosServer.length > 0) {
          handleTodos(todosServer);
        }
      })
      .catch(() => {
        handleCompleteErrors();
      });
  };

  return (
    <header className="todoapp__header">
      {/* this button should have `active` class only if all todos are completed */}
      <button
        type="button"
        className={cn('todoapp__toggle-all', {
          active: isChanged,
        })}
        data-cy="ToggleAllButton"
        onClick={handleCompleteAll}
      />

      {/* Add a todo on form submit*/}
      <form onSubmit={handleFormSubmit}>
        <input
          data-cy="NewTodoField"
          type="text"
          className="todoapp__new-todo"
          placeholder="What needs to be done?"
          disabled={isLoadInput}
          value={title}
          ref={inputRef}
          onChange={handleInputNewTodo}
        />
      </form>
    </header>
  );
};
