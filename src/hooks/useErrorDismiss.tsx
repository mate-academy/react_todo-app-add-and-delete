import { useEffect } from 'react';

type Props = {
  errorText: string;
  setErrorText: (errorText: string) => void;
};

export const useErrorDismiss = ({ errorText, setErrorText }: Props) => {
  useEffect(() => {
    if (!errorText) {
      return;
    }

    const errorClear = setTimeout(() => {
      setErrorText('');
    }, 3000);

    return () => clearTimeout(errorClear);
  }, [errorText, setErrorText]);
};
