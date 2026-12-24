import { useEffect, useRef, useState } from 'react';
import { USER_ID } from '../../api/todos';
import { Todo } from '../../types/Todo';

type Props = {
  onError: (message: string) => void;
  onSubmit: (task: Todo) => Promise<boolean>;
  isLoading: boolean;
  isDeleting: boolean;
};

export const NewTodo: React.FC<Props> = ({
  onError,
  onSubmit,
  isLoading,
  isDeleting,
}) => {
  const [title, setTitle] = useState('');

  const field = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isLoading && !isDeleting) {
      field.current?.focus();
    }
  }, [isLoading, isDeleting]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const finalTitle = title.trim();

    if (!finalTitle) {
      onError('Title should not be empty');

      return;
    }

    const task = {
      id: 0,
      title: finalTitle,
      userId: USER_ID,
      completed: false,
    };

    onSubmit(task).then(responce => {
      if (responce) {
        setTitle('');
      }
    });
  }

  return (
    /* Add a todo on form submit */
    <form onSubmit={handleSubmit}>
      <input
        data-cy="NewTodoField"
        ref={field}
        value={title}
        type="text"
        className="todoapp__new-todo"
        placeholder="What needs to be done?"
        onChange={event => setTitle(event.target.value)}
        disabled={isLoading}
      />
    </form>
  );
};
