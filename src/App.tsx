/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable jsx-a11y/control-has-associated-label */
import { USER_ID } from './api/todos';
import { TodoList } from './components/TodoList';
import { Footer } from './components/Footer';
import { ErrorNotification } from './components/ErrorNotification';
import { NewTodoField } from './components/NewTodoField';
import classNames from 'classnames';
import { useTodoFilter } from './hooks/useTodoFilter';
import { useErrorDismiss } from './hooks/useErrorDismiss';
import { useTodos } from './hooks/useTodos';
import { UserWarning } from './components/userWarning.tsx';
import { useState } from 'react';
import { Todo } from './types/Todo';

export const App: React.FC = () => {
  const {
    setTodos,
    todos,
    errorText,
    setErrorText,
    deleteTodo,
    deletedIds,
    setDeletedIds,
  } = useTodos();
  const { filteredTodos, filterValue, setFilterValue } = useTodoFilter(todos);
  const [tempTodo, setTempTodo] = useState<Todo | null>();
  const todosCounter = todos.filter((todo: Todo) => !todo.completed).length;
  const [isLoading, setIsLoading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useErrorDismiss({ errorText, setErrorText });

  if (!USER_ID) {
    return <UserWarning />;
  }

  return (
    <div className="todoapp">
      <h1 className="todoapp__title">todos</h1>

      <div className="todoapp__content">
        <header className="todoapp__header">
          <button
            type="button"
            className={classNames('todoapp__toggle-all', {
              active:
                filteredTodos.length ===
                filteredTodos.filter(todo => todo.completed).length,
            })}
            data-cy="ToggleAllButton"
          />

          <NewTodoField
            deletedIds={deletedIds}
            isDeleting={isDeleting}
            setErrorText={setErrorText}
            setTempTodo={setTempTodo}
            setTodos={setTodos}
            isLoading={isLoading}
            setIsLoading={setIsLoading}
          />
        </header>
        {(filteredTodos.length > 0 || tempTodo) && (
          <TodoList
            deleteTodo={deleteTodo}
            deletedIds={deletedIds}
            // setDeletedIds={setDeletedIds}
            todos={tempTodo ? [...filteredTodos, tempTodo] : filteredTodos}
            isLoading={isLoading}
            setErrorText={setErrorText}
            setTodos={setTodos}
          />
        )}

        {todos.length > 0 && (
          <Footer
            deleteTodo={deleteTodo}
            setErrorText={setErrorText}
            todos={todos}
            setTodos={setTodos}
            setFilterValue={setFilterValue}
            filterValue={filterValue}
            todosCounter={todosCounter}
            setDeletedIds={setDeletedIds}
            isDeleting={isDeleting}
            setIsDeleting={setIsDeleting}
          />
        )}
      </div>

      <ErrorNotification errorText={errorText} setErrorText={setErrorText} />
    </div>
  );
};
