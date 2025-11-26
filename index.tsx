// src/index.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // Импортируйте ваш файл CSS
import Game from './components/Game'; // Убедитесь, что путь правильный

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(
  <React.StrictMode>
    <Game />
  </React.StrictMode>
);