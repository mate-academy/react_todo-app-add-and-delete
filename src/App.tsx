/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable jsx-a11y/control-has-associated-label */
import React, { useEffect, useRef, useState } from 'react';
import classNames from 'classnames';
import { deleteTodo, getTodos, postTodo, USER_ID } from './api/todos';
import { Todo } from './types/Todo';
import { TodoItem } from './components/TodoItem';

type FilterOptions = 'all' | 'completed' | 'active';

export const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loadingTodo, setLoadingTodo] = useState(true);
  const [todoError, setTodoError] = useState('');
  const [filter, setFilter] = useState<FilterOptions>('all');
  const [name, setName] = useState('');
  const [tempTodo, setTempTodo] = useState<Todo | null>(null);
  const [isAddingTodo, setIsAddingTodo] = useState(false);
  const [processingIds, setProcessingIds] = useState<number[]>([]);
  const formInput = useRef<HTMLInputElement>(null);

  const visibleTodos = () => {
    if (filter === 'active') {
      return todos.filter(todo => !todo.completed);
    }

    if (filter === 'completed') {
      return todos.filter(todo => todo.completed);
    }

    return todos;
  };

  const filteredTodos = visibleTodos();

  useEffect(() => {
    setTodoError('');
    setLoadingTodo(true);

    getTodos()
      .then(setTodos)
      .catch(() => {
        setTodoError('Unable to load todos');
      })
      .finally(() => setLoadingTodo(false));
  }, []);

  useEffect(() => {
    if (!todoError) {
      return;
    }

    const timer = setTimeout(() => {
      setTodoError('');
    }, 3000);

    return () => clearTimeout(timer);
  }, [todoError]);

  useEffect(() => {
    if (!isAddingTodo) {
      formInput.current?.focus();
    }
  }, [isAddingTodo]);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = name.trim();

    if (!trimmedName) {
      setTodoError('Title should not be empty');

      return;
    }

    try {
      setIsAddingTodo(true);
      setTempTodo({
        id: 0,
        userId: USER_ID,
        title: trimmedName,
        completed: false,
      });

      const createdTodo = await postTodo(trimmedName);

      setTodos(currentTodos => [...currentTodos, createdTodo]);
      setName('');

      return;
    } catch (error) {
      setTodoError('Unable to add a todo');
    } finally {
      setTempTodo(null);
      setIsAddingTodo(false);
    }
  };

  const handleDelete = async (id: number) => {
    setProcessingIds(current => [...current, id]);

    try {
      await deleteTodo(id);
      setTodos(current => current.filter(todo => todo.id !== id));
    } catch {
      setTodoError('Unable to delete a todo');
    } finally {
      setProcessingIds(current => current.filter(todoId => todoId !== id));
      formInput.current?.focus();
    }
  };

  const completedTodos = todos.filter(todo => todo.completed);

  const handleClearCompleted = () => {
    completedTodos.forEach(todo => handleDelete(todo.id));
  };

  return (
    <div className="todoapp">
      <h1 className="todoapp__title">todos</h1>

      <div className="todoapp__content">
        <header className="todoapp__header">
          {/* this button should have `active` class only if all todos are completed */}
          <button
            type="button"
            className={`todoapp__toggle-all ${
              todos.length > 0 && todos.every(todo => todo.completed)
                ? 'active'
                : ''
            }`}
            data-cy="ToggleAllButton"
          />

          {/* Add a todo on form submit */}
          <form onSubmit={onSubmit}>
            <input
              ref={formInput}
              data-cy="NewTodoField"
              type="text"
              className="todoapp__new-todo"
              placeholder="What needs to be done?"
              autoFocus
              value={name}
              onChange={e => setName(e.target.value)}
              disabled={isAddingTodo}
            />
          </form>
        </header>

        {loadingTodo ? (
          <div className="loader__container">
            <div className="loader" />
          </div>
        ) : filteredTodos.length > 0 ? (
          <section className="todoapp__main" data-cy="TodoList">
            {filteredTodos.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                isLoading={processingIds.includes(todo.id)}
                onDelete={handleDelete}
              />
            ))}
          </section>
        ) : (
          <div className="todoapp__empty">No todos found</div>
        )}
        {tempTodo && <TodoItem todo={tempTodo} isLoading />}

        {/* Hide the footer if there are no todos */}
        {todos.length > 0 && (
          <footer className="todoapp__footer" data-cy="Footer">
            <span className="todo-count" data-cy="TodosCounter">
              {todos.filter(todo => !todo.completed).length} items left
            </span>

            {/* Active link should have the 'selected' class */}
            <nav className="filter" data-cy="Filter">
              <a
                href="#/"
                className={classNames('filter__link', {
                  selected: filter === 'all',
                })}
                data-cy="FilterLinkAll"
                onClick={() => setFilter('all')}
              >
                All
              </a>

              <a
                href="#/active"
                className={classNames('filter__link', {
                  selected: filter === 'active',
                })}
                data-cy="FilterLinkActive"
                onClick={() => setFilter('active')}
              >
                Active
              </a>

              <a
                href="#/completed"
                className={classNames('filter__link', {
                  selected: filter === 'completed',
                })}
                data-cy="FilterLinkCompleted"
                onClick={() => setFilter('completed')}
              >
                Completed
              </a>
            </nav>

            {/* this button should be disabled if there are no completed todos */}
            <button
              type="button"
              className="todoapp__clear-completed"
              data-cy="ClearCompletedButton"
              disabled={completedTodos.length === 0}
              onClick={handleClearCompleted}
            >
              Clear completed
            </button>
          </footer>
        )}
      </div>

      {/* DON'T use conditional rendering to hide the notification */}
      {/* Add the 'hidden' class to hide the message smoothly */}
      <div
        data-cy="ErrorNotification"
        className={classNames(
          'notification is-danger is-light has-text-weight-normal',
          { hidden: !todoError },
        )}
      >
        <button
          data-cy="HideErrorButton"
          type="button"
          className="delete"
          onClick={() => setTodoError('')}
        />
        {todoError}
        {/* {Unable to update a todo */}
      </div>
    </div>
  );
};
