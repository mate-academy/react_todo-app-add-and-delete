import type { CSSProperties } from 'react';
import { Oval } from 'react-loader-spinner';

interface LoaderProps {
  size?: number;
  color?: string;
  fullScreen?: boolean;
}

const baseStyle: CSSProperties = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
};

const fullScreenStyle: CSSProperties = {
  ...baseStyle,
  minHeight: '100vh',
};

const inlineStyle: CSSProperties = {
  ...baseStyle,
  padding: '20px',
};

export function Loader({
  size = 80,
  color = '#34b115',
  fullScreen = false,
}: LoaderProps) {
  return (
    <div style={fullScreen ? fullScreenStyle : inlineStyle}>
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
