import React, { useEffect, useRef, useState } from 'react';

import { UserWarning } from './UserWarning';
import {
  deleteTodos,
  getTodos,
  postTodos,
  updateTodos,
  USER_ID,
} from './api/todos';

import { Header } from './components/Header';
import { TodoList } from './components/TodoList';
import { Footer } from './components/Footer';
import { ErrorNotification } from './components/ErrorNotification';

import { Todo } from './types/Todo';
import { Error } from './utils/TodoError';

export const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[] | []>([]);

  const [title, setTitle] = useState('');

  const [todoPostIsLoading, setTodoPostIsLoading] = useState(false);

  const [isErrorHidden, setIsErrorHidden] = useState(true);
  const [typeOfError, setTypeOfError] = useState('');

  const [filter, setFilter] = useState('all');

  const inputRef = useRef<HTMLInputElement>(null);

  const [isLoadInput, setIsLoadInput] = useState(false);

  useEffect(() => {
    getTodos()
      .then(todosApi => {
        setTodos(todosApi);
        setIsErrorHidden(true);
      })
      .catch(() => {
        setIsErrorHidden(false);
        setTypeOfError(Error.Load);
      });
  }, []);

  useEffect(() => {
    if (!isErrorHidden) {
      const timer = setTimeout(() => {
        setIsErrorHidden(true);
      }, 3000);

      return () => {
        clearTimeout(timer);
      };
    }
  }, [isErrorHidden]);

  useEffect(() => {
    inputRef.current?.focus();
  }, [isErrorHidden, todos]);

  const handleInputNewTodo = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (title.trim() !== '') {
      const todo: Omit<Todo, 'id'> = {
        userId: USER_ID,
        title: title,
        completed: false,
      };

      setTodos(prev => [...prev, { ...todo, id: 0 }]);

      setTodoPostIsLoading(true);
      setIsLoadInput(true);

      postTodos(todo)
        .then(todoReceived => {
          setTodos(prev =>
            prev.map(prevTodo => {
              if (prevTodo.id === 0) {
                return { ...todoReceived, title: todoReceived.title.trim() };
              }

              return prevTodo;
            }),
          );

          setTitle('');
          setIsErrorHidden(true);
        })
        .catch(() => {
          setTodos(prev => prev.filter(todoFilter => todoFilter.id !== 0));

          setIsErrorHidden(false);
          setTypeOfError(Error.Add);
        })
        .finally(() => {
          setTodoPostIsLoading(false);
          setIsLoadInput(false);
          inputRef.current?.focus();
        });
    } else {
      setIsErrorHidden(false);
      setTypeOfError(Error.EmptyTitle);
    }
  };

  const handleClearLoad = () => {
    setTodoPostIsLoading(true);
  };

  const onDelete = (clearId: number) => {
    // setTodoPostIsLoading(true);

    deleteTodos(clearId)
      .then(() => {
        setTodos(todos.filter(todo => todo.id !== clearId));

        setIsErrorHidden(true);
      })
      .catch(() => {
        setIsErrorHidden(false);
        setTypeOfError(Error.Delete);
      })
      .finally(() => {
        // setTodoPostIsLoading(false);
      });
  };

  const handleUpdateTitle = (todoUpdate: Todo, newTitle: string) => {
    setTodoPostIsLoading(true);
    if (newTitle.trim() !== '') {
      updateTodos({ title: newTitle }, todoUpdate.id)
        .then(todoServer => {
          setTodos(
            todos.map(todo => {
              if (todo.id === todoUpdate.id) {
                return todoServer;
              }

              return todo;
            }),
          );

          setIsErrorHidden(true);
        })
        .catch(() => {
          setIsErrorHidden(false);
          setTypeOfError(Error.Update);
        })
        .finally(() => {
          setTodoPostIsLoading(false);
        });
    }
  };

  const handleUpdateComplete = (todoCompleted: Todo) => {
    setTodos(prev => {
      return prev.map(todo => {
        if (todo.id === todoCompleted.id) {
          return todoCompleted;
        }

        return todo;
      });
    });
  };

  const handleCompleteErrors = () => {
    setIsErrorHidden(false);
    setTypeOfError(Error.Update);
  };

  const handleErrorHidden = () => {
    setIsErrorHidden(true);
  };

  const filterTodos = () => {
    let todosByFilter: Todo[] = [...todos];

    switch (filter) {
      case 'active':
        return (todosByFilter = todosByFilter.filter(
          todo => todo.completed === false,
        ));
      case 'completed':
        return (todosByFilter = todosByFilter.filter(todo => todo.completed));
      default:
        return todosByFilter;
    }
  };

  const handleTodos = (changedTodos: Todo[]) => {
    setTodos(changedTodos);
  };

  const handleClearCompletedTodo = () => {
    const completedTodos = todos.filter(todo => todo.completed);
    const promises = completedTodos.map(todo => deleteTodos(todo.id));

    Promise.allSettled(promises)
      .then(results => {
        if (results.some(result => result.status === 'rejected')) {
          setIsErrorHidden(false);
          setTypeOfError(Error.Delete);
        }

        const deleteIds: number[] = [];

        results.forEach((result, index) => {
          if (result.status === 'fulfilled') {
            deleteIds.push(completedTodos[index].id);
          }
        });

        setTodos(prev => prev.filter(todo => !deleteIds.includes(todo.id)));

        // setIsErrorHidden(true);
      })
      .catch(() => {
        setIsErrorHidden(false);
        setTypeOfError(Error.Delete);
      })
      .finally(() => {
        setTodoPostIsLoading(false);
      });
  };

  const handleLoading = () => {
    setTodoPostIsLoading(true);
  };

  const handleFilter = (nameOfFilter: string) => {
    setFilter(nameOfFilter);
  };

  const handleCountItems = (): number => {
    return todos.filter(todo => !todo.completed && todo.id !== 0).length;
  };

  if (!USER_ID) {
    return <UserWarning />;
  }

  return (
    <div className="todoapp">
      <h1 className="todoapp__title">todos</h1>

      <div className="todoapp__content">
        <Header
          todos={todos}
          title={title}
          inputRef={inputRef}
          isLoadInput={isLoadInput}
          handleTodos={handleTodos}
          handleCompleteErrors={handleCompleteErrors}
          handleInputNewTodo={handleInputNewTodo}
          handleFormSubmit={handleFormSubmit}
        />

        <TodoList
          todos={filterTodos()}
          handleClearLoad={handleClearLoad}
          todoPostIsLoading={todoPostIsLoading}
          onDelete={onDelete}
          handleUpdateTitle={handleUpdateTitle}
          handleCompleteErrors={handleCompleteErrors}
          handleUpdateComplete={handleUpdateComplete}
        />

        {!!todos.length && (
          <Footer
            todos={todos}
            handleLoading={handleLoading}
            handleFilter={handleFilter}
            handleCountItems={handleCountItems}
            handleClearCompletedTodo={handleClearCompletedTodo}
          />
        )}
      </div>

      <ErrorNotification
        isErrorHidden={isErrorHidden}
        typeOfError={typeOfError}
        handleErrorHidden={handleErrorHidden}
      />
    </div>
  );
};
