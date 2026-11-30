/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable jsx-a11y/control-has-associated-label */
import React from 'react';
import { UserWarning } from './UserWarning';
import { USER_ID } from './api/todos';
import { Footer } from './components/Footer';
import { TodoList } from './components/TodoList';
import { TodoForm } from './components/TodoForm';
import { ErrorNotification } from './components/ErrorNotification';
import { useTodos } from './hooks/useTodos';

export const App: React.FC = () => {
  const {
    allTodos,
    visibleTodos,
    tempTodo,
    processingIds,
    errorMessage,
    setErrorMessage,
    selectedFilterType,
    onFilterButton,
    onDeleteButton,
    onMainSubmit,
    onClearCompletedTodos,
  } = useTodos();

  if (!USER_ID) {
    return <UserWarning />;
  }

  return (
    <div className="todoapp">
      <h1 className="todoapp__title">todos</h1>

      <div className="todoapp__content">
        <TodoForm
          allTodos={allTodos}
          processingIds={processingIds}
          onMainSubmit={onMainSubmit}
        />
        <TodoList
          visibleTodos={visibleTodos}
          tempTodo={tempTodo}
          processingIds={processingIds}
          onDeleteButton={onDeleteButton}
        />
        {allTodos.length > 0 && (
          <Footer
            allTodos={allTodos}
            selectedFilterType={selectedFilterType}
            onFilterButton={onFilterButton}
            onClearCompletedTodos={onClearCompletedTodos}
          />
        )}
      </div>

      <ErrorNotification
        errorMessage={errorMessage}
        setErrorMessage={setErrorMessage}
      />
    </div>
  );
};
