import { useEffect, useState } from 'react';
import { addTodos, deleteTodos, getTodos, USER_ID } from '../api/todos';
import { Todo } from '../types/Todo';
import { StatusFilter } from '../types/StatusFilter';

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [tempTodo, setTempTodo] = useState<Todo | null>(null);
  const [deletingTodoIds, setDeletingTodoIds] = useState<number[]>([]);
  const [errorMessage, setErrorMessage] = useState('');
  const [currentFilter, setCurrentFilter] = useState<StatusFilter>('All');

  useEffect(() => {
    if (!USER_ID) {
      return;
    }

    setErrorMessage('');

    getTodos()
      .then(setTodos)
      .catch(() => {
        setErrorMessage('Unable to load todos');
      });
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

  const filteredTodos = todos.filter(todo => {
    switch (currentFilter) {
      case 'Active':
        return !todo.completed;

      case 'Completed':
        return todo.completed;

      default:
        return true;
    }
  });

  const activeTodosCount = todos.filter(todo => !todo.completed).length;
  const completedTodosCount = todos.length - activeTodosCount;

  const deletableCompletedTodoIds = todos
    .filter(todo => todo.completed && !deletingTodoIds.includes(todo.id))
    .map(todo => todo.id);

  function handleAddTodo(newTask: Todo) {
    setTempTodo(newTask);
    setErrorMessage('');

    return addTodos(newTask)
      .then(response => {
        setTodos(prevTodos => [...prevTodos, response]);

        return true;
      })
      .catch(() => {
        setErrorMessage('Unable to add a todo');

        return false;
      })
      .finally(() => setTempTodo(null));
  }

  function handleDeleteTodo(id: number) {
    setDeletingTodoIds(prevIds => [...prevIds, id]);
    setErrorMessage('');

    deleteTodos(id)
      .then(() =>
        setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id)),
      )
      .catch(() => {
        setErrorMessage('Unable to delete a todo');
      })
      .finally(() =>
        setDeletingTodoIds(prevIds => prevIds.filter(prevId => prevId !== id)),
      );
  }

  function handleClearCompleted() {
    deletableCompletedTodoIds.forEach(handleDeleteTodo);
  }

  return {
    todos,
    tempTodo,
    deletingTodoIds,
    errorMessage,
    setErrorMessage,
    currentFilter,
    setCurrentFilter,
    filteredTodos,
    activeTodosCount,
    completedTodosCount,
    deletableCompletedTodoIds,
    handleAddTodo,
    handleDeleteTodo,
    handleClearCompleted,
  };
}
