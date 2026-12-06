import React, { useEffect, useRef, useState } from 'react';
import { deleteTodo, getTodos, postTodo, USER_ID } from './api/todos';
import { Todo } from './types/Todo';
import { FilterOptions } from './types/FilterOptions';
import { Header } from './components/Header';
import { TodoList } from './components/TodoList';
import { Footer } from './components/Footer';
import { ErrorNotification } from './components/ErrorNotification';

const filterTodos = (todos: Todo[], filter: FilterOptions) => {
  switch (filter) {
    case 'active':
      return todos.filter(todo => !todo.completed);
    case 'completed':
      return todos.filter(todo => todo.completed);
    default:
      return todos;
  }
};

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

  const filteredTodos = filterTodos(todos, filter);
  const completedTodos = todos.filter(todo => todo.completed);
  const activeCount = todos.length - completedTodos.length;
  const allCompleted = todos.length > 0 && activeCount === 0;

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

  const handleClearCompleted = () => {
    completedTodos.forEach(todo => handleDelete(todo.id));
  };

  return (
    <div className="todoapp">
      <h1 className="todoapp__title">todos</h1>

      <div className="todoapp__content">
        <Header
          inputRef={formInput}
          title={name}
          onTitleChange={setName}
          onSubmit={onSubmit}
          isAddingTodo={isAddingTodo}
          allCompleted={allCompleted}
        />

        {loadingTodo ? (
          <div className="loader__container">
            <div className="loader" />
          </div>
        ) : (
          <TodoList
            todos={filteredTodos}
            tempTodo={tempTodo}
            processingIds={processingIds}
            onDelete={handleDelete}
          />
        )}

        {/* Hide the footer if there are no todos */}
        {todos.length > 0 && (
          <Footer
            activeCount={activeCount}
            completedCount={completedTodos.length}
            filter={filter}
            onFilterChange={setFilter}
            onClearCompleted={handleClearCompleted}
          />
        )}
      </div>

      <ErrorNotification message={todoError} onClose={() => setTodoError('')} />
    </div>
  );
};
