// src/components/PauseMenu.tsx
import React from 'react';

interface PauseMenuProps {
    onResume: () => void;
    onRestart: () => void;
    onMainMenu: () => void;
}

const PauseMenu: React.FC<PauseMenuProps> = ({ onResume, onRestart, onMainMenu }) => {
    return (
        <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-neutral-900/75 backdrop-blur-sm z-50">
            <div className="bg-neutral-800 p-8 rounded-lg shadow-lg text-center">
                <h2 className="text-3xl font-bold text-neutral-50 mb-4 font-game">Paused</h2>
                <button
                    className="bg-primary-500 hover:bg-primary-700 text-neutral-50 font-bold py-2 px-4 rounded mt-2 transition-colors duration-200 mb-2"
                    onClick={onResume}
                >
                    Resume
                </button>
                <button
                    className="bg-accent-500 hover:bg-accent-700 text-neutral-50 font-bold py-2 px-4 rounded mt-2 transition-colors duration-200 mb-2"
                    onClick={onRestart}
                >
                    Restart
                </button>
                <button
                    className="bg-neutral-500 hover:bg-neutral-700 text-neutral-50 font-bold py-2 px-4 rounded mt-2 transition-colors duration-200"
                    onClick={onMainMenu}
                >
                    Main Menu
                </button>
            </div>
        </div>
    );
};

export default PauseMenu;