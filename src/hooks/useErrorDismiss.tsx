import { useEffect } from 'react';
import { ErrorValues } from '../types/ErrorValues';

type Props = {
  errorText: ErrorValues;
  setErrorText: (errorText: ErrorValues) => void;
};

export const useErrorDismiss = ({ errorText, setErrorText }: Props): void => {
  useEffect(() => {
    if (!errorText) {
      return;
    }

    const errorClear = setTimeout(() => {
      setErrorText(ErrorValues.clearError);
    }, 3000);

    return () => clearTimeout(errorClear);
  }, [errorText, setErrorText]);
};
