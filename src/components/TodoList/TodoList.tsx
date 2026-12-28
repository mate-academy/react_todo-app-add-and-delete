import { memo, type Dispatch, type SetStateAction } from 'react';
import { Todo } from '../Todo/Todo';
import { Todo as TodoType } from '../../types/Todo';
import { ErrorValues } from '../../types/ErrorValues';

type Props = {
  todos: TodoType[];
  deleteTodo: (id: number) => void;
  isLoading: boolean;
  setErrorText: (errorValue: ErrorValues) => void;
  setTodos: Dispatch<SetStateAction<TodoType[]>>;
  deletedIds: number[];
};

export const TodoList = memo(function TodoList({
  todos,
  isLoading,
  setErrorText,
  setTodos,
  deleteTodo,
  deletedIds,
}: Props) {
  return (
    <section className="todoapp__main" data-cy="TodoList">
      {todos.map(todo => (
        <Todo
          deletedIds={deletedIds}
          deleteTodo={deleteTodo}
          setTodos={setTodos}
          key={todo.id}
          todo={todo}
          isLoading={isLoading && todo.id === 0}
          setErrorText={setErrorText}
        />
      ))}
    </section>
  );
});
