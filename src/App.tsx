/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable jsx-a11y/control-has-associated-label */
import React, { useEffect, useState } from 'react';
import { UserWarning } from './UserWarning';
import { addTodo, deleteTodo, getTodos, USER_ID } from './api/todos';
import { TodoHeader } from './components/TodoHeader';
import { TodoList } from './components/TodoList';
import { TodoFooter } from './components/TodoFooter';
import { ErrorNotification } from './components/ErrorNotification';
import { Todo } from './types/Todo';
import type { Filter } from './types/Filter';

export const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [errorMessage, setErrorMessage] = useState('1');
  const [filter, setFilter] = useState<Filter>('all');
  const [query, setQuery] = useState('');
  const [tempTodo, setTempTodo] = useState<null | Todo>(null);
  const [deleteId, SetDeleteId] = useState<number[]>([]);
  const countActive = todos.filter(todo => !todo.completed).length;

  useEffect(() => {
    let timerId = 0;

    setErrorMessage('');

    getTodos()
      .then(data => {
        setTodos(data);
      })
      .catch(() => {
        setErrorMessage('Unable to load todos');

        timerId = window.setTimeout(() => {
          setErrorMessage('');
        }, 3000);
      });

    return () => {
      window.clearTimeout(timerId);
    };
  }, []);

  useEffect(() => {
    let timerId = 0;

    timerId = window.setTimeout(() => {
      setErrorMessage('');
    }, 3000);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [errorMessage]);
  if (!USER_ID) {
    return <UserWarning />;
  }

  const visibleTodos: Todo[] = todos.filter(todo => {
    if (filter === 'completed') {
      return todo.completed;
    } else if (filter === 'active') {
      return !todo.completed;
    } else {
      return true;
    }
  });

  const handleAddTodo = (title: string) => {
    setTempTodo({
      id: 0,
      title,
      completed: false,
      userId: USER_ID,
    });

    addTodo({
      title,
      completed: false,
      userId: USER_ID,
    })
      .then(newTodo => {
        setTodos(prev => [...prev, newTodo]);
        setQuery('');
      })
      .catch(() => setErrorMessage('Unable to add a todo'))
      .finally(() => setTempTodo(null));
  };

  const handleDeleteTodo = (todoid: number) => {
    SetDeleteId(prev => [...prev, todoid]);

    deleteTodo(todoid)
      .then(() => {
        setTodos(prev => prev.filter(todo => todo.id !== todoid));
      })
      .catch(() => setErrorMessage('Unable to delete a todo'))
      .finally(() => {
        SetDeleteId(prev => prev.filter(element => element !== todoid));
      });
  };

  const handleClearCompleted = () => {
    todos.forEach(todo => {
      if (todo.completed) {
        handleDeleteTodo(todo.id);
      }
    });
  };

  const hasCompleted = todos.some(todo => todo.completed);

  return (
    <div className="todoapp">
      <h1 className="todoapp__title">todos</h1>

      <div className="todoapp__content">
        <TodoHeader
          query={query}
          onQuery={setQuery}
          onErrorMessage={setErrorMessage}
          tempTodo={tempTodo}
          onAddTodo={handleAddTodo}
          todos={todos}
        />

        {todos.length > 0 && (
          <>
            <TodoList
              todos={visibleTodos}
              tempTodo={tempTodo}
              onDeleteTodo={handleDeleteTodo}
              deleteId={deleteId}
            />
            <TodoFooter
              filter={filter}
              onFilter={setFilter}
              countActive={countActive}
              hasCompleted={hasCompleted}
              onClearCompleted={handleClearCompleted}
            />
          </>
        )}
      </div>

      <ErrorNotification
        errorMessage={errorMessage}
        onErrorMessage={setErrorMessage}
      />
    </div>
  );
};
