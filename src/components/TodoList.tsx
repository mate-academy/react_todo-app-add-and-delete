import { Todo } from '../types/Todo';
import { TodoItem } from './TodoItem';

type Props = {
  visibleTodos: Todo[];
  tempTodo: Todo | null;
  processingIds: number[];
  onDeleteButton: (todoId: number) => void;
};

export const TodoList: React.FC<Props> = ({
  visibleTodos,
  tempTodo,
  processingIds,
  onDeleteButton,
}) => {
  return (
    <section className="todoapp__main" data-cy="TodoList">
      {visibleTodos.map(todo => {
        return (
          <TodoItem
            key={todo.id}
            todo={todo}
            isLoading={processingIds.includes(todo.id)}
            onDeleteButton={onDeleteButton}
          />
        );
      })}

      {tempTodo && (
        <TodoItem
          key={tempTodo.id}
          todo={tempTodo}
          isLoading
          onDeleteButton={() => {}}
        />
      )}
    </section>
  );
};
