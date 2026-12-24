import { memo } from 'react';

export const NewTodoField = memo(function NewTodoField() {
  return (
    <form>
      <input
        data-cy="NewTodoField"
        type="text"
        className="todoapp__new-todo"
        placeholder="What needs to be done?"
      />
    </form>
  );
});
