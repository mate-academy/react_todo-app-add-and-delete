import React from 'react';
import classNames from 'classnames';

interface ErrorNotificationProps {
  showError: boolean;
  errorMessage: string;
  hideError: () => void;
}

export const ErrorNotification: React.FC<ErrorNotificationProps> = ({
  showError,
  errorMessage,
  hideError,
}) => (
  <div
    data-cy="ErrorNotification"
    className={classNames(
      'notification is-danger is-light has-text-weight-normal',
      { hidden: !showError },
    )}
  >
    <button
      data-cy="HideErrorButton"
      type="button"
      className="delete"
      onClick={hideError}
    />
    {errorMessage}
  </div>
);
