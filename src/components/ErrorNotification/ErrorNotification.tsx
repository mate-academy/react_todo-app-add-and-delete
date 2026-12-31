import classNames from 'classnames';
import { memo } from 'react';
import { ErrorValues } from '../../types/ErrorValues';

type Props = {
  errorText: ErrorValues;
  setErrorText: (erorr: ErrorValues) => void;
};

export const ErrorNotification = memo(function ErrorNotification(
  props: Props,
): React.JSX.Element {
  return (
    <div
      data-cy="ErrorNotification"
      className={classNames(
        'notification is-danger is-light has-text-weight-normal',
        { hidden: props.errorText.length === 0 },
      )}
    >
      <button
        data-cy="HideErrorButton"
        type="button"
        onClick={() => props.setErrorText(ErrorValues.clearError)}
        className="delete"
      />
      {props.errorText}
    </div>
  );
});
