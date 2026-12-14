import React from 'react';
import { Todo } from '../types/Todo';
import { TodoItem } from './TodoItem';

type Props = {
  todos: Todo[];
  todoPostIsLoading: true | false;
  onDelete: (id: number) => void;
  handleUpdateComplete: (todosCompleted: Todo) => void;
  handleCompleteErrors: () => void;
  handleUpdateTitle: (todo: Todo, newTitle: string) => void;
  handleClearLoad: () => void;
};

export const TodoList: React.FC<Props> = ({
  todos,
  todoPostIsLoading,
  handleClearLoad,
  onDelete,
  handleUpdateTitle,
  handleCompleteErrors,
  handleUpdateComplete,
}) => {
  return (
    <section className="todoapp__main" data-cy="TodoList">
      {todos?.map(todo => {
        return (
          <TodoItem
            key={todo.id}
            todo={todo}
            todoPostIsLoading={todoPostIsLoading}
            onDelete={onDelete}
            handleUpdateComplete={handleUpdateComplete}
            handleCompleteErrors={handleCompleteErrors}
            handleUpdateTitle={handleUpdateTitle}
            handleClearLoad={handleClearLoad}
          />
        );
      })}
    </section>
  );
};
