import React from 'react';
import { Todo } from '../types/Todo';
import { TodoItem } from './TodoItem';

type Props = {
  todos: Todo[];
  handleFilter: (todos: Todo[]) => Todo[];
  isLoading: boolean;
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
  tempTodo: Todo | null;
  setErrorMessage: React.Dispatch<React.SetStateAction<string>>;
  setDeleteFinished: React.Dispatch<React.SetStateAction<boolean>>;
};

export const TodoList: React.FC<Props> = ({
  todos,
  handleFilter,
  isLoading,
  setTodos,
  tempTodo,
  setErrorMessage,
  setDeleteFinished,
}) => {
  return (
    <section className="todoapp__main" data-cy="TodoList">
      {isLoading ? (
        <div className="loader" />
      ) : todos.length > 0 ? (
        handleFilter(todos).map(todo => {
          return (
            <TodoItem
              key={todo.id}
              todo={todo}
              todos={todos}
              setTodos={setTodos}
              isTemp={false}
              setErrorMessage={setErrorMessage}
              setDeleteFinished={setDeleteFinished}
            />
          );
        })
      ) : null}

      {tempTodo && (
        <TodoItem
          key={tempTodo.id}
          todo={tempTodo}
          todos={todos}
          setTodos={setTodos}
          isTemp={true}
          setErrorMessage={setErrorMessage}
          setDeleteFinished={setDeleteFinished}
        />
      )}

    </section>
  );
};
