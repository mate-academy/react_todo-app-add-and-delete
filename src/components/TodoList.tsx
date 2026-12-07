import type { Todo } from '../types/Todo';
import TodoItem from './TodoItem';

type Props = {
  todos: Todo[];
  onDelete: (todoId: number) => void;
  isDeleting: (todoId: number) => boolean;
  tempTodo: Todo | null;
};

export default function TodoList({
  todos,
  onDelete,
  isDeleting,
  tempTodo,
}: Props) {
  return (
    <section className="todoapp__main" data-cy="TodoList">
      {todos.map(todo => (
        <TodoItem
          todo={todo}
          key={todo.id}
          isLoading={isDeleting(todo.id)}
          onDelete={onDelete}
        />
      ))}

      {tempTodo && <TodoItem todo={tempTodo} isLoading={true} />}
    </section>
  );
}
