import { ErrorMessage } from '../types/ErrorMessage';
import cn from 'classnames';

type Props = {
  errorMessage: string;
  setErrorMessage: (value: React.SetStateAction<ErrorMessage>) => void;
};

export const ErrorNotification: React.FC<Props> = ({
  errorMessage,
  setErrorMessage,
}) => {
  return (
    <div
      data-cy="ErrorNotification"
      className={cn('notification is-danger is-light has-text-weight-normal', {
        hidden: !errorMessage,
      })}
    >
      <button
        data-cy="HideErrorButton"
        type="button"
        className="delete"
        onClick={() => setErrorMessage(ErrorMessage.Reset)}
      />
      {errorMessage}
    </div>
  );
};
