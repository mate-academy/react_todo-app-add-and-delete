import React from 'react';
import { Todo } from '../../types/Todo';
import { TodoItem } from '../TodoItem';

/* eslint-disable jsx-a11y/label-has-associated-control */
interface Props {
  todos: Todo[];
  tempTodo: Todo | null;
  onDeleteTodo: (todoid: number) => void;
  deleteId: number[];
}

export const TodoList: React.FC<Props> = ({
  todos,
  tempTodo,
  onDeleteTodo,
  deleteId,
}) => {
  return (
    <section className="todoapp__main" data-cy="TodoList">
      {/* This is a completed todo */}
      {todos.map(todo => (
        <TodoItem
          todo={todo}
          key={todo.id}
          onDeleteTodo={onDeleteTodo}
          isLoading={deleteId.includes(todo.id)}
        />
      ))}
      {tempTodo !== null ? (
        <TodoItem
          todo={tempTodo}
          key={tempTodo.id}
          onDeleteTodo={onDeleteTodo}
          isLoading={true}
        />
      ) : (
        ''
      )}
    </section>
  );
};
