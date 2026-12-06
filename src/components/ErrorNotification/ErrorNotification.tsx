import React from 'react';
import classNames from 'classnames';

type Props = {
  message: string;
  onClose: () => void;
};

export const ErrorNotification: React.FC<Props> = ({ message, onClose }) => (
  // DON'T use conditional rendering to hide the notification
  // Add the 'hidden' class to hide the message smoothly
  <div
    data-cy="ErrorNotification"
    className={classNames(
      'notification is-danger is-light has-text-weight-normal',
      { hidden: !message },
    )}
  >
    <button
      data-cy="HideErrorButton"
      type="button"
      className="delete"
      aria-label="Hide error"
      onClick={onClose}
    />
    {message}
  </div>
);
