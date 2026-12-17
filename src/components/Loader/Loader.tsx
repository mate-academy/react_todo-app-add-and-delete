import type { CSSProperties } from 'react';
import { Oval } from 'react-loader-spinner';

interface LoaderProps {
  size?: number;
  color?: string;
  fullScreen?: boolean;
}

export function Loader({
  size = 80,
  color = '#34b115',
  fullScreen = false,
}: LoaderProps) {
  const wrapperStyle: CSSProperties = fullScreen
    ? {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
      }
    : {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '20px',
      };

  return (
    <div style={wrapperStyle}>
      <Oval
        visible
        height={size}
        width={size}
        color={color}
        secondaryColor={color}
        ariaLabel="loading"
      />
    </div>
  );
}
