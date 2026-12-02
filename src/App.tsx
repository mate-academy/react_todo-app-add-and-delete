/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable jsx-a11y/control-has-associated-label */
import React, { useEffect, useRef, useState } from 'react';
import { UserWarning } from './UserWarning';
import { addTodo, getTodos, deleteTodo, USER_ID } from './api/todos';
import type { Todo } from './types/Todo';
import { Filter } from './types/Filter';
import classNames from 'classnames';
import ErrorNotification from './components/ErrorNotification';
import TodoList from './components/TodoList';
import TodoItem from './components/TodoItem';
import TodoFooter from './components/TodoFooter';
import NewTodo from './components/NewTodo';

const errorMessages = {
  LOAD_TODOS: 'Unable to load todos',
  ADD_TODO: 'Unable to add a todo',
  DELETE_TODO: 'Unable to delete a todo',
  UPDATE_TODO: 'Unable to update a todo',
};

export const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [errorMessage, setErrorMessage] = useState('');
  const [filter, setFilter] = useState<Filter>(Filter.ALL);
  const [title, setTitle] = useState<string>('');
  const [isAdding, setIsAdding] = useState(false);
  const [tempTodo, setTempTodo] = useState<Todo | null>(null);
  const [deletingTodoIds, setDeletingTodoIds] = useState<number[]>([]);

  const inputRef = useRef<HTMLInputElement>(null);
  const trimmedTitle = title.trim();

  const visibleTodos = todos.filter(todo => {
    if (filter === Filter.COMPLETED) {
      return todo.completed;
    }

    if (filter === Filter.ACTIVE) {
      return !todo.completed;
    }

    return true;
  });

  const hasTodos = todos.length > 0;
  const itemsLeft = todos.filter(todo => !todo.completed).length;
  const completedCount = todos.filter(todo => todo.completed).length;

  const handleClearCompleted = () => {
    const completedTodos = todos.filter(todo => todo.completed);

    setDeletingTodoIds(currentIds => [
      ...currentIds,
      ...completedTodos.map(todo => todo.id),
    ]);

    Promise.allSettled(completedTodos.map(todo => deleteTodo(todo.id)))
      .then(results => {
        const successfulIds: number[] = [];

        results.forEach((result, index) => {
          if (result.status === 'fulfilled') {
            successfulIds.push(completedTodos[index].id);
          }
        });

        setTodos(currentTodos =>
          currentTodos.filter(todo => !successfulIds.includes(todo.id)),
        );

        if (results.some(result => result.status === 'rejected')) {
          setErrorMessage(errorMessages.DELETE_TODO);
        }
      })
      .finally(() => {
        setDeletingTodoIds(currentIds =>
          currentIds.filter(id => !completedTodos.some(todo => todo.id === id)),
        );
        inputRef.current?.focus();
      });
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (trimmedTitle.length === 0) {
      setErrorMessage('Title should not be empty');

      return;
    }

    setTempTodo({
      id: 0,
      userId: USER_ID,
      title: trimmedTitle,
      completed: false,
    });

    setIsAdding(true);

    addTodo(trimmedTitle)
      .then(newTodo => {
        setTodos(currentTodos => [...currentTodos, newTodo]);
        setTitle('');
      })
      .catch(() => {
        setErrorMessage(errorMessages.ADD_TODO);
      })
      .finally(() => {
        setIsAdding(false);
        setTempTodo(null);
      });
  };

  const handleDelete = (todoId: number) => {
    setDeletingTodoIds(currentIds => [...currentIds, todoId]);
    deleteTodo(todoId)
      .then(() => {
        setTodos(currentTodos =>
          currentTodos.filter(todo => todo.id !== todoId),
        );
      })
      .catch(() => {
        setErrorMessage(errorMessages.DELETE_TODO);
      })
      .finally(() => {
        setDeletingTodoIds(currentIds =>
          currentIds.filter(id => id !== todoId),
        );
        inputRef.current?.focus();
      });
  };

  useEffect(() => {
    if (!isAdding) {
      inputRef.current?.focus();
    }
  }, [isAdding]);

  useEffect(() => {
    getTodos()
      .then(result => {
        setTodos(result);
      })
      .catch(() => setErrorMessage(errorMessages.LOAD_TODOS));
  }, []);

  useEffect(() => {
    if (!errorMessage) {
      return;
    }

    const timerId = setTimeout(() => {
      setErrorMessage('');
    }, 3000);

    return () => clearTimeout(timerId);
  }, [errorMessage]);

  if (!USER_ID) {
    return <UserWarning />;
  }

  return (
    <div className="todoapp">
      <h1 className="todoapp__title">todos</h1>

      <div className="todoapp__content">
        <header className="todoapp__header">
          {hasTodos && (
            <button
              type="button"
              className={classNames('todoapp__toggle-all', {
                active: hasTodos && todos.every(todo => todo.completed),
              })}
              data-cy="ToggleAllButton"
            />
          )}
          <NewTodo
            title={title}
            isAdding={isAdding}
            inputRef={inputRef}
            onTitleChange={setTitle}
            onSubmit={handleSubmit}
          />
        </header>

        {hasTodos && (
          <>
            <TodoList
              todos={visibleTodos}
              onDelete={handleDelete}
              isDeleting={todoId => deletingTodoIds.includes(todoId)}
            />

            <TodoFooter
              itemsLeft={itemsLeft}
              setFilter={setFilter}
              filter={filter}
              completedCount={completedCount}
              onClearCompleted={handleClearCompleted}
            />
          </>
        )}
        {tempTodo && (
          <TodoItem todo={tempTodo} isLoading={true} onDelete={handleDelete} />
        )}
      </div>

      <ErrorNotification
        errorMessage={errorMessage}
        onClose={() => setErrorMessage('')}
      />
    </div>
  );
};
