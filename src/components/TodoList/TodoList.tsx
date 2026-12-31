import { memo } from 'react';
import { Todo } from '../Todo/Todo';
import { Todo as TodoType } from '../../types/Todo';

type Props = {
  todos: TodoType[];
  deleteTodo: (id: number) => void;
  isLoading: boolean;
  deletedIds: number[];
};

export const TodoList = memo(function TodoList({
  todos,
  isLoading,
  deleteTodo,
  deletedIds,
}: Props): React.JSX.Element {
  return (
    <section className="todoapp__main" data-cy="TodoList">
      {todos.map(todo => (
        <Todo
          deletedIds={deletedIds}
          deleteTodo={deleteTodo}
          key={todo.id}
          todo={todo}
          isLoading={isLoading && todo.id === 0}
        />
      ))}
    </section>
  );
});
