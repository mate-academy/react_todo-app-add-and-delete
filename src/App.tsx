import React from 'react';
import { UserWarning } from './UserWarning';
import { USER_ID } from './api/todos';
import { ErrorMessage } from './types/ErrorMessage';
import { Header } from './component/Header';
import { TodoList } from './component/TodoList';
import { Footer } from './component/Footer';
import { ErrorNotification } from './component/ErrorNofitication';
import { useTodos } from './hooks/useTodos';

export const App: React.FC = () => {
  const {
    todos,
    visibleTodos,
    tempTodo,
    activeCount,
    hasCompleted,
    allCompleted,
    title,
    setTitle,
    isSubmitting,
    inputRef,
    status,
    setStatus,
    loadingIds,
    errorMessage,
    setErrorMessage,
    handleSubmit,
    handleDelete,
    handleToggle,
    handleRename,
    handleToggleAll,
    handleClearCompleted,
  } = useTodos();

  if (!USER_ID) {
    return <UserWarning />;
  }

  return (
    <div className="todoapp">
      <h1 className="todoapp__title">todos</h1>

      <div className="todoapp__content">
        <Header
          hasTodos={todos.length > 0}
          allCompleted={allCompleted}
          title={title}
          isSubmitting={isSubmitting}
          inputRef={inputRef}
          onTitleChange={setTitle}
          onSubmit={handleSubmit}
          onToggleAll={handleToggleAll}
        />

        <TodoList
          todos={visibleTodos}
          tempTodo={tempTodo}
          loadingIds={loadingIds}
          onDelete={handleDelete}
          onToggle={handleToggle}
          onRename={handleRename}
        />

        {todos.length > 0 && (
          <Footer
            activeCount={activeCount}
            hasCompleted={hasCompleted}
            status={status}
            onStatusChange={setStatus}
            onClearCompleted={handleClearCompleted}
          />
        )}
      </div>

      <ErrorNotification
        errorMessage={errorMessage}
        onClose={() => setErrorMessage(ErrorMessage.None)}
      />
    </div>
  );
};
