import React from 'react';
import { Todo } from '../types/Todo';
import { TodoItem } from './TodoItem';

type Props = {
  todos: Todo[];
  handleFilter: (todos: Todo[]) => Todo[];
  isLoading: boolean;
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
  tempTodo: Todo | null;
  deletingIds: number[];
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
  deletingIds,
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
              setTodos={setTodos}
              isTemp={false}
              setErrorMessage={setErrorMessage}
              setDeleteFinished={setDeleteFinished}
              deletingIds={deletingIds}
            />
          );
        })
      ) : null}

      {tempTodo && (
        <TodoItem
          key={tempTodo.id}
          todo={tempTodo}
          setTodos={setTodos}
          isTemp={true}
          setErrorMessage={setErrorMessage}
          setDeleteFinished={setDeleteFinished}
          deletingIds={deletingIds}
        />
      )}
    </section>
  );
};
