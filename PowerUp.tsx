// src/components/PowerUp.tsx
import React from 'react';

interface PowerUpProps {
  x: number;
  y: number;
  width: number;
  height: number;
  type: string;
}

const PowerUp: React.FC<PowerUpProps> = ({ x, y, width, height, type }) => {
  return (
    <div
      style={{
        position: 'absolute',
        left: `${x}px`,
        top: `${y}px`,
        width: `${width}px`,
        height: `${height}px`,
        backgroundColor: 'green',
      }}
    />
  );
};

export default PowerUp;