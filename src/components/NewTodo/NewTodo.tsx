import { useState, useRef, useEffect } from 'react';

type Props = {
  onError: (message: string) => void;
  onAdd: (title: string) => Promise<void>;
  focusRequest: number;
};

export const NewTodo: React.FC<Props> = ({ onError, onAdd, focusRequest }) => {
  const [title, setTitle] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isSubmitting) {
      inputRef.current?.focus();
    }
  }, [isSubmitting, focusRequest]);

  return (
    <form
      onSubmit={e => {
        e.preventDefault();
        if (isSubmitting) {
          return;
        }

        if (!title.trim()) {
          onError('Title should not be empty');

          return;
        }

        setIsSubmitting(true);
        onAdd(title.trim())
          .then(() => {
            setTitle('');
          })
          .catch(() => {
            return;
          })
          .finally(() => {
            setIsSubmitting(false);
          });
      }}
    >
      <input
        data-cy="NewTodoField"
        type="text"
        className="todoapp__new-todo"
        placeholder="What needs to be done?"
        autoFocus
        value={title}
        onChange={e => setTitle(e.target.value)}
        disabled={isSubmitting}
        ref={inputRef}
      />
    </form>
  );
};
