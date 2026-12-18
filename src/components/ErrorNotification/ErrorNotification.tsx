import classNames from 'classnames';

interface Props {
  errorMessage: string;
  onErrorMessage: React.Dispatch<React.SetStateAction<string>>;
}

export const ErrorNotification: React.FC<Props> = ({
  errorMessage,
  onErrorMessage,
}) => {
  return (
    <>
      {/* DON'T use conditional rendering to hide the notification */}
      {/* Add the 'hidden' class to hide the message smoothly */}
      <div
        data-cy="ErrorNotification"
        className={classNames(
          'notification is-danger is-light has-text-weight-normal',
          { hidden: !errorMessage },
        )}
      >
        <button
          data-cy="HideErrorButton"
          type="button"
          className="delete"
          onClick={() => onErrorMessage('')}
        />
        {/* show only one message at a time */}
        {errorMessage}
      </div>
    </>
  );
};
