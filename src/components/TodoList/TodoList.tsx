import React from 'react';
import { Todo } from '../../types/Todo';
import { TodoItem } from '../TodoItem';

type Props = {
  todos: Todo[];
  tempTodo: Todo | null;
  processingIds: number[];
  onDelete: (id: number) => void;
};

export const TodoList: React.FC<Props> = ({
  todos,
  tempTodo,
  processingIds,
  onDelete,
}) => (
  <>
    {todos.length > 0 ? (
      <section className="todoapp__main" data-cy="TodoList">
        {todos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            isLoading={processingIds.includes(todo.id)}
            onDelete={onDelete}
          />
        ))}
      </section>
    ) : (
      <div className="todoapp__empty">No todos found</div>
    )}

    {tempTodo && <TodoItem todo={tempTodo} isLoading />}
  </>
);
