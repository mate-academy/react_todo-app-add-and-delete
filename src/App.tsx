import React, { useRef } from 'react';
import { useState } from 'react';
import { TodoList } from './components/TodoList';

import { Header } from './components/Header';
import { Footer } from './components/Footer';
import type { Todo } from './types/Todo';
import { UserWarning } from './UserWarning';
import { deleteTodo, USER_ID } from './api/todos';
import { useApp } from './hooks/useApp';
import type { Filter } from './hooks/useApp';
import { ErrorNotification } from './components/ErrorVNotification';

function filterTodos(todos: Todo[], filter: Filter) {
  switch (filter) {
    case 'active':
      return todos.filter(todo => !todo.completed);
    case 'completed':
      return todos.filter(todo => todo.completed);
    default:
      return todos;
  }
}

export const App: React.FC = () => {
  const {
    todos,
    setTodos,
    loading,
    errorMessage,
    setErrorMessage,
    showError,
    setShowError,
    hasCompletedTodos,
    filter,
    setFilter,
    hideError,
    displayError,
  } = useApp();

  const [tempTodo, setTempTodo] = useState<Todo | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const focusInput = () => {
    inputRef.current?.focus();
  };

  if (!USER_ID) {
    return <UserWarning />;
  }

  const handleClearCompleted = () => {
    const requests = todos
      .filter(todo => todo.completed)
      .map(todo =>
        deleteTodo(todo.id)
          .then(() => {
            setTodos(prev => prev.filter(item => item.id !== todo.id));
          })
          .catch(() => {
            displayError('Unable to delete a todo');
          }),
      );

    Promise.all(requests).then(focusInput);
  };

  return (
    <div className="todoapp">
      <h1 className="todoapp__title">todos</h1>
      <Header
        todos={todos}
        setTodos={setTodos}
        setErrorMessage={setErrorMessage}
        setShowError={setShowError}
        displayError={displayError}
        setTempTodo={setTempTodo}
        inputRef={inputRef}
      />
      <div className="todoapp__content">
        <TodoList
          displayError={displayError}
          todos={filterTodos(todos, filter)}
          loading={loading}
          setTodos={setTodos}
          tempTodo={tempTodo}
          focusInput={focusInput}
        />

        {todos.length > 0 && (
          <Footer
            todos={todos}
            filter={filter}
            setFilter={setFilter}
            hasCompletedTodos={hasCompletedTodos}
            onClearCompleted={handleClearCompleted}
          />
        )}
      </div>

      <ErrorNotification
        showError={showError}
        errorMessage={errorMessage}
        hideError={hideError}
      />
    </div>
  );
};
