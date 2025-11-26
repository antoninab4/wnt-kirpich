// src/components/GameOverScreen.tsx
import React from 'react';

interface GameOverScreenProps {
  score: number;
  resetGame: () => void;
}

const GameOverScreen: React.FC<GameOverScreenProps> = ({ score, resetGame }) => {
  return (
    <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-neutral-900/75 backdrop-blur-sm z-50">
      <div className="bg-neutral-800 p-8 rounded-lg shadow-lg text-center">
        <h2 className="text-3xl font-bold text-neutral-50 mb-4 font-game">Game Over!</h2>
        <p className="text-neutral-200 text-lg mb-4">Your Score: {score}</p>
        <button
          className="bg-primary-500 hover:bg-primary-700 text-neutral-50 font-bold py-2 px-4 rounded mt-2 transition-colors duration-200"
          onClick={resetGame}
        >
          Play Again
        </button>
      </div>
    </div>
  );
};

export default GameOverScreen;