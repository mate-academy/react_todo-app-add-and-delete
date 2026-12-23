/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable jsx-a11y/control-has-associated-label */
import React, { useEffect, useState } from 'react';
import { UserWarning } from './UserWarning';
import { getTodos, USER_ID } from './api/todos';
import { Todo } from './types/Todo';
import { Filter } from './types/Todo';
import classNames from 'classnames';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { TodoList } from './components/TodoList';

export const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [filter, setFilter] = useState<Filter>(Filter.All);
  const [isLoading, setIsLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [tempTodo, setTempTodo] = useState<Todo | null>(null);
  const [deleteFinished, setDeleteFinished] = useState(false);
  const [deletingIds, setdeletingIds] = useState<number[]>([]);

  useEffect(() => {
    setIsLoading(true);

    getTodos()
      .then(data => {
        setTodos(data);
        setIsLoading(false);
      })
      .catch(() => {
        setIsLoading(false);
        setErrorMessage('Unable to load todos');
      });
  }, []);

  useEffect(() => {
    if (!errorMessage) {
      return;
    }

    const timer = setTimeout(() => {
      setErrorMessage('');
    }, 3000);

    return () => clearTimeout(timer);
  }, [errorMessage]);

  function handleFilter(todosList: Todo[]) {
    if (filter === Filter.All) {
      return todosList;
    } else if (filter === Filter.Active) {
      return todosList.filter(todo => !todo.completed);
    } else if (filter === Filter.Completed) {
      return todosList.filter(todo => todo.completed);
    }

    return todosList;
  }

  if (!USER_ID) {
    return <UserWarning />;
  }

  return (
    <div className="todoapp">
      <h1 className="todoapp__title">todos</h1>

      <div className="todoapp__content">
        <Header
          todos={todos}
          newTodo={newTodo}
          isAdding={isAdding}
          setNewTodo={setNewTodo}
          setTodos={setTodos}
          setErrorMessage={setErrorMessage}
          setIsAdding={setIsAdding}
          setTempTodo={setTempTodo}
          deleteFinished={deleteFinished}
        />

        <TodoList
          todos={todos}
          isLoading={isLoading}
          handleFilter={handleFilter}
          setTodos={setTodos}
          tempTodo={tempTodo}
          setErrorMessage={setErrorMessage}
          setDeleteFinished={setDeleteFinished}
          deletingIds={deletingIds}
        />

        <Footer
          todos={todos}
          setTodos={setTodos}
          filter={filter}
          setFilter={setFilter}
          setErrorMessage={setErrorMessage}
          setDeleteFinished={setDeleteFinished}
          deletingIds={deletingIds}
          setdeletingIds={setdeletingIds}
        />
      </div>

      {/* DON'T use conditional rendering to hide the notification */}
      {/* Add the 'hidden' class to hide the message smoothly */}

      <div
        data-cy="ErrorNotification"
        className={classNames(
          'notification is-danger is-light has-text-weight-normal',
          {
            hidden: !errorMessage,
          },
        )}
      >
        <button
          data-cy="HideErrorButton"
          type="button"
          className="delete"
          onClick={() => setErrorMessage('')}
        />

        {/* show only one message at a time */}

        {errorMessage}
      </div>
    </div>
  );
};
