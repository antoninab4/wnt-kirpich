// src/components/Paddle.tsx
import React from 'react';

interface PaddleProps {
  x: number;
  y: number;
  width: number;
  height: number;
}

const Paddle: React.FC<PaddleProps> = ({ x, y, width, height }) => {
  return (
    <div
      style={{
        position: 'absolute',
        left: `${x}px`,
        top: `${y}px`,
        width: `${width}px`,
        height: `${height}px`,
        backgroundColor: 'blue',
      }}
    />
  );
};

export default Paddle;