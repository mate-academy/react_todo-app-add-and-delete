import React from 'react';
import cn from 'classnames';

type Props = {
  error: string;
  hidden: boolean;
  onClose: () => void;
};

export const ErrorNotification: React.FC<Props> = ({
  error,
  hidden,
  onClose,
}) => {
  return (
    <div
      data-cy="ErrorNotification"
      className={cn('notification is-danger is-light has-text-weight-normal', {
        hidden,
      })}
    >
      <button
        data-cy="HideErrorButton"
        type="button"
        className="delete"
        onClick={onClose}
      />

      {error}
    </div>
  );
};
