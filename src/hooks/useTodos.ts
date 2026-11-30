import { useEffect, useState } from 'react';
import * as todoService from '../api/todos';
import { USER_ID } from '../api/todos';
import { Todo } from '../types/Todo';
import { FilterType } from '../types/FilterType';
import { ErrorMessage } from '../types/ErrorMessage';

export const useTodos = () => {
  const [visibleTodos, setVisibleTodos] = useState<Todo[]>([]);
  const [allTodos, setAllTodos] = useState<Todo[]>([]);
  const [tempTodo, setTempTodo] = useState<Todo | null>(null);
  const [processingIds, setProcessingIds] = useState<number[]>([]);
  const [errorMessage, setErrorMessage] = useState(ErrorMessage.Reset);
  const [selectedFilterType, setSelectedFilterType] = useState(FilterType.All);

  useEffect(() => {
    setErrorMessage(ErrorMessage.Reset);

    todoService
      .getTodos()
      .then(todos => {
        setAllTodos(todos);
        setVisibleTodos(todos);
      })
      .catch(() => setErrorMessage(ErrorMessage.UnableToLoad));
  }, []);

  useEffect(() => {
    if (!errorMessage) {
      return;
    }

    const timerId = setTimeout(() => setErrorMessage(ErrorMessage.Reset), 3000);

    return () => clearTimeout(timerId);
  }, [errorMessage]);

  const onFilterButton = (query: FilterType) => {
    setSelectedFilterType(query);

    if (query === FilterType.All) {
      setVisibleTodos(allTodos);
    } else if (query === FilterType.Active) {
      setVisibleTodos(allTodos.filter(t => !t.completed));
    } else {
      setVisibleTodos(allTodos.filter(t => t.completed));
    }
  };

  const deleteTodoById = (todoId: number) => {
    setProcessingIds(currentIds => [...currentIds, todoId]);

    return todoService
      .deleteTodo(todoId)
      .then(() => {
        setVisibleTodos(currentPosts =>
          currentPosts.filter(post => post.id !== todoId),
        );
        setAllTodos(currentPosts =>
          currentPosts.filter(post => post.id !== todoId),
        );
      })
      .catch(() => {
        setErrorMessage(ErrorMessage.UnableToDelete);
      })
      .finally(() => {
        setProcessingIds(currentIds => currentIds.filter(id => id !== todoId));
      });
  };

  const onMainSubmit = (title: string) => {
    const normalizedTitle = title.trim();

    if (!normalizedTitle) {
      setErrorMessage(ErrorMessage.EmptyTitle);

      return Promise.reject();
    }

    setTempTodo({
      id: 0,
      userId: USER_ID,
      title: normalizedTitle,
      completed: false,
    });

    return todoService
      .createTodo({ userId: USER_ID, title: normalizedTitle, completed: false })
      .then(newTodo => {
        setVisibleTodos(currentTodos => [...currentTodos, newTodo]);
        setAllTodos(currentTodos => [...currentTodos, newTodo]);
      })
      .catch(error => {
        setErrorMessage(ErrorMessage.UnableToAdd);
        throw error;
      })
      .finally(() => setTempTodo(null));
  };

  const onClearCompletedTodos = () => {
    allTodos
      .filter(t => t.completed)
      .forEach(todo => {
        deleteTodoById(todo.id);
      });
  };

  return {
    allTodos,
    visibleTodos,
    tempTodo,
    processingIds,
    errorMessage,
    setErrorMessage,
    selectedFilterType,
    onFilterButton,
    onDeleteButton: deleteTodoById,
    onMainSubmit,
    onClearCompletedTodos,
  };
};
