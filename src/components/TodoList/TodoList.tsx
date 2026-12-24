import { Todo as TodoType } from '../../types/Todo';
import { Todo } from '../Todo/Todo';
import { TransitionGroup, CSSTransition } from 'react-transition-group';

type Props = {
  todos: TodoType[];
  tempTodo: TodoType | null;
  handleDelete: (id: number) => void;
  deletingIds: number[];
};

export const TodoList: React.FC<Props> = ({
  todos,
  tempTodo,
  handleDelete,
  deletingIds,
}) => {
  return (
    <section className="todoapp__main" data-cy="TodoList">
      <TransitionGroup component={null}>
        {todos.map(todo => (
          <CSSTransition key={todo.id} timeout={300} classNames="item">
            <Todo
              todo={todo}
              isLoading={deletingIds.includes(todo.id)}
              onDelete={handleDelete}
            />
          </CSSTransition>
        ))}

        {tempTodo && (
          <CSSTransition key={0} timeout={300} classNames="temp-item">
            <Todo todo={tempTodo} isLoading={true} onDelete={handleDelete} />
          </CSSTransition>
        )}
      </TransitionGroup>
    </section>
  );
};
