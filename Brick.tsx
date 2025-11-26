// src/components/Brick.tsx
import React from 'react';

interface BrickProps {
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
}

const Brick: React.FC<BrickProps> = ({ x, y, width, height, color }) => {
  return (
    <div
      style={{
        position: 'absolute',
        left: `${x}px`,
        top: `${y}px`,
        width: `${width}px`,
        height: `${height}px`,
        backgroundColor: color,
      }}
    />
  );
};

export default Brick;