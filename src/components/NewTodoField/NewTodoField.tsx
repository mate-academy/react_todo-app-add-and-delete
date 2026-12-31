import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { postTodos } from '../../api/todos';
import { USER_ID } from '../../utils/constants';
import { Todo } from '../../types/Todo';
import { ErrorValues } from '../../types/ErrorValues';

type Props = {
  setErrorText: (errorText: ErrorValues) => void;
  setTempTodo: (todo: Todo | null) => void;
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
  isLoading: boolean;
  setIsLoading: (isLoading: boolean) => void;
  isDeleting: boolean;
  deletedIds: number[];
};

export const NewTodoField = memo(function NewTodoField({
  setErrorText,
  setTempTodo,
  setTodos,
  isLoading,
  setIsLoading,
  isDeleting,
  deletedIds,
}: Props): React.JSX.Element {
  const [fieldValue, setFieldValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isLoading && !isDeleting && !deletedIds.length) {
      inputRef.current?.focus();
    }
  }, [isLoading, isDeleting, deletedIds]);

  const formSubmit = useCallback(
    (value: string, event: React.FormEvent<HTMLFormElement>): void => {
      event.preventDefault();
      if (value.length === 0) {
        setErrorText(ErrorValues.titleError);

        return;
      }

      setIsLoading(true);
      postTodos(value)
        .then((response: Todo) => {
          setTodos(prevTodos => [...prevTodos, response]);
          setFieldValue('');
        })
        .catch(() => {
          setErrorText(ErrorValues.postError);
        })
        .finally(() => {
          setIsLoading(false);
          setTempTodo(null);
        });
      setTempTodo({
        id: 0,
        userId: USER_ID,
        title: value,
        completed: false,
      });
    },
    [setErrorText, setTempTodo, setTodos, setIsLoading],
  );

  return (
    <form onSubmit={event => formSubmit(fieldValue.trim(), event)}>
      <input
        value={fieldValue}
        data-cy="NewTodoField"
        type="text"
        className="todoapp__new-todo"
        placeholder="What needs to be done?"
        onChange={event => setFieldValue(event.target.value)}
        ref={inputRef}
        autoFocus
        disabled={isLoading}
      />
    </form>
  );
});
