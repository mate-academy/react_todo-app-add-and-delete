import React, { useRef, useEffect } from 'react';
import classNames from 'classnames';
import { USER_ID } from '../api/todos';
import { Todo } from '../types/Todo';
import { sendTodo } from '../api/todos';

type Props = {
  todos: Todo[];
  newTodo: string;
  isAdding: boolean;
  setIsAdding: React.Dispatch<React.SetStateAction<boolean>>;
  setNewTodo: React.Dispatch<React.SetStateAction<string>>;
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
  setErrorMessage: React.Dispatch<React.SetStateAction<string>>;
  setTempTodo: React.Dispatch<React.SetStateAction<Todo | null>>;
  deleteFinished: boolean;
};

export const Header: React.FC<Props> = ({
  todos,
  newTodo,
  setNewTodo,
  setTodos,
  setErrorMessage,
  isAdding,
  setIsAdding,
  setTempTodo,
  deleteFinished,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isAdding) {
      inputRef.current?.focus();
    }
  }, [isAdding]);

  useEffect(() => {
    if (deleteFinished) {
      inputRef.current?.focus();
    }
  }, [deleteFinished]);

  return (
    <header className="todoapp__header">
      {/* this button should have `active` class only if all todos are completed */}
      {todos.length > 0 && (
        <button
          type="button"
          className={classNames('todoapp__toggle-all', {
            active: todos.every(todo => todo.completed),
          })}
          data-cy="ToggleAllButton"
          onClick={() => {
            const allCompleted = todos.every(todo => todo.completed);

            setTodos(prev =>
              prev.map(todo => ({
                ...todo,
                completed: !allCompleted,
              })),
            );
          }}
        />
      )}

      <form
        onSubmit={async e => {
          e.preventDefault();

          if (!newTodo.trim()) {
            setErrorMessage('Title should not be empty');

            return;
          }

          setErrorMessage('');
          setIsAdding(true);
          setTempTodo({
            id: 0,
            userId: USER_ID,
            title: newTodo.trim(),
            completed: false,
          });

          try {
            const createdTodo = await sendTodo({
              userId: USER_ID,
              title: newTodo.trim(),
              completed: false,
            });

            setTodos(prev => [...prev, createdTodo]);

            setNewTodo('');
          } catch (error) {
            setErrorMessage('Unable to add a todo');
          } finally {
            setIsAdding(false);
            setTempTodo(null);
          }
        }}
      >
        <input
          data-cy="NewTodoField"
          ref={inputRef}
          type="text"
          className="todoapp__new-todo"
          placeholder="What needs to be done?"
          disabled={isAdding}
          value={newTodo}
          autoFocus
          onChange={e => {
            setNewTodo(e.target.value);
          }}
        />
      </form>
    </header>
  );
};
