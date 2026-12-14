import React from 'react';
import cn from 'classnames';

type Props = {
  isErrorHidden: true | false;
  typeOfError: string;
  handleErrorHidden: () => void;
};

export const ErrorNotification: React.FC<Props> = ({
  isErrorHidden,
  typeOfError,
  handleErrorHidden,
}) => {
  return (
    <div
      data-cy="ErrorNotification"
      className={cn('notification is-danger is-light has-text-weight-normal', {
        hidden: isErrorHidden, //true has to be change to useState
      })}
    >
      <button
        data-cy="HideErrorButton"
        type="button"
        className="delete"
        onClick={handleErrorHidden}
      />
      {typeOfError}
    </div>
  );
};
