// src/components/Ball.tsx
import React from 'react';

interface BallProps {
  x: number;
  y: number;
  size: number;
}

const Ball: React.FC<BallProps> = ({ x, y, size }) => {
  return (
    <div
      style={{
        position: 'absolute',
        left: `${x - size / 2}px`,
        top: `${y - size / 2}px`,
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: '50%',
        backgroundColor: 'red',
      }}
    />
  );
};

export default Ball;