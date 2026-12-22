import React from 'react';
import type { Todo as TodoType } from '../types/Todo';
import { Todo } from './Todo';
import type { Error } from '../hooks/useApp';

interface TodoListProps {
  todos: TodoType[];
  loading: boolean;
  setTodos: React.Dispatch<React.SetStateAction<TodoType[]>>;
  focusInput: () => void;
  tempTodo: TodoType | null;
  displayError: (message: Error) => void;
}

export const TodoList: React.FC<TodoListProps> = ({
  todos,
  loading,
  setTodos,
  tempTodo,
  displayError,
  focusInput,
}) => (
  <section className="todoapp__main" data-cy="TodoList">
    {loading && <p>Loading...</p>}
    {!loading &&
      todos.map(todo => {
        return (
          <Todo
            displayError={displayError}
            key={todo.id}
            todo={todo}
            loading={loading}
            setTodos={setTodos}
            focusInput={focusInput}
          />
        );
      })}
    {!loading && tempTodo && (
      <Todo
        displayError={displayError}
        loading={true}
        setTodos={setTodos}
        focusInput={focusInput}
        todo={tempTodo}
        key={tempTodo.id}
      />
    )}
  </section>
);
