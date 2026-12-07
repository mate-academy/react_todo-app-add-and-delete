type Props = {
  title: string;
  isAdding: boolean;
  inputRef: React.RefObject<HTMLInputElement>;
  onTitleChange: (title: string) => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
};

export default function NewTodo({
  title,
  isAdding,
  inputRef,
  onTitleChange,
  onSubmit,
}: Props) {
  return (
    <form onSubmit={onSubmit}>
      <input
        data-cy="NewTodoField"
        type="text"
        className="todoapp__new-todo"
        placeholder="What needs to be done?"
        ref={inputRef}
        disabled={isAdding}
        value={title}
        onChange={event => onTitleChange(event.target.value)}
      />
    </form>
  );
}
