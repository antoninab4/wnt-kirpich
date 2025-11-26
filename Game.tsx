// src/components/Game.tsx
import React, { useState, useEffect, useRef } from 'react';
import Paddle from './Paddle';
import Ball from './Ball';
import Brick from './Brick';
import PowerUp from './PowerUp';
import { Level } from '../models/level'; // Импорт интерфейса Level
import axios from 'axios'; // Установите axios: npm install axios
import GameOverScreen from './GameOverScreen';
import PauseMenu from './PauseMenu';

// Конфигурация игры
const GAME_WIDTH = 800;
const GAME_HEIGHT = 600;
const PADDLE_WIDTH = 100;
const PADDLE_HEIGHT = 20;
const BALL_SIZE = 20;
const BALL_SPEED = 5;
const BRICK_WIDTH = 70;
const BRICK_HEIGHT = 30;
const BRICK_PADDING = 5;
const BRICK_OFFSET_TOP = 50;
const BRICK_OFFSET_LEFT = 30;

interface GameObject {
  x: number;
  y: number;
  width: number;
  height: number;
}

const Game: React.FC = () => {
  // Состояние игры
  const [paddle, setPaddle] = useState<GameObject>({
    x: GAME_WIDTH / 2 - PADDLE_WIDTH / 2,
    y: GAME_HEIGHT - PADDLE_HEIGHT - 20,
    width: PADDLE_WIDTH,
    height: PADDLE_HEIGHT,
  });
  const [ball, setBall] = useState({
    x: GAME_WIDTH / 2,
    y: GAME_HEIGHT / 2,
    size: BALL_SIZE,
    speedX: BALL_SPEED,
    speedY: BALL_SPEED,
  });
  const [bricks, setBricks] = useState<
    { x: number; y: number; width: number; height: number; hitPoints: number; type: string }[]
  >([]);
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [lives, setLives] = useState(3);
  const [powerUps, setPowerUps] = useState<
    { x: number; y: number; width: number; height: number; type: string }[]
  >([]);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
    const [isPaused, setIsPaused] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Загрузка уровня
  useEffect(() => {
    const loadLevel = async () => {
      try {
        const response = await axios.get<Level>(`http://localhost:3000/levels/${level}`);
        const levelData = JSON.parse(response.data.data.level_data);

        // Преобразуйте данные уровня в формат, подходящий для состояния bricks
        const newBricks = levelData.bricks.map((brick: any) => ({
          x: brick.x * (BRICK_WIDTH + BRICK_PADDING) + BRICK_OFFSET_LEFT,
          y: brick.y * (BRICK_HEIGHT + BRICK_PADDING) + BRICK_OFFSET_TOP,
          width: BRICK_WIDTH,
          height: BRICK_HEIGHT,
          hitPoints: brick.health,
          type: brick.type,
        }));
        setBricks(newBricks);
      } catch (error) {
        console.error('Error loading level:', error);
        // Обработка ошибки загрузки уровня
      }
    };

    loadLevel();
  }, [level]);

  // Инициализация игры
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = GAME_WIDTH;
    canvas.height = GAME_HEIGHT;

    // Функция для обновления игры
    const update = () => {
      if (!gameStarted || gameOver || isPaused) return;

      // Очистка canvas
      ctx.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

      // Движение мяча
      setBall((prevBall) => {
        let newX = prevBall.x + prevBall.speedX;
        let newY = prevBall.y + prevBall.speedY;

        // Отскок от стенок
        if (newX + prevBall.size > GAME_WIDTH || newX - prevBall.size < 0) {
          return { ...prevBall, speedX: -prevBall.speedX };
        }
        if (newY - prevBall.size < 0) {
          return { ...prevBall, speedY: -prevBall.speedY };
        }

        // Отскок от платформы
        if (
          newY + prevBall.size > paddle.y &&
          newX > paddle.x &&
          newX < paddle.x + paddle.width
        ) {
          return { ...prevBall, speedY: -prevBall.speedY };
        }

        // Проверка на проигрыш
        if (newY + prevBall.size > GAME_HEIGHT) {
          setLives((prevLives) => {
            if (prevLives - 1 <= 0) {
              setGameOver(true);
              return 0;
            } else {
              // Reset ball position
              setBall({
                x: GAME_WIDTH / 2,
                y: GAME_HEIGHT / 2,
                size: BALL_SIZE,
                speedX: BALL_SPEED,
                speedY: BALL_SPEED,
              });
              return prevLives - 1;
            }
          });
          return prevBall; // Не меняем состояние мяча сразу после потери жизни
        }

        return { ...prevBall, x: newX, y: newY };
      });

      // Обработка столкновений мяча и кирпичей
      setBricks((prevBricks) => {
        const newBricks = prevBricks.filter((brick) => {
          if (
            ball.x + ball.size > brick.x &&
            ball.x - ball.size < brick.x + brick.width &&
            ball.y + ball.size > brick.y &&
            ball.y - ball.size < brick.y + brick.height
          ) {
            setBall((prevBall) => ({ ...prevBall, speedY: -prevBall.speedY }));
            setScore((prevScore) => prevScore + 10);

            // Логика обработки попадания в кирпич
            if (brick.type === 'bomb') {
              // Обработка взрыва бомбы
              const explosionRadius = 1; // Радиус взрыва
              const explodedBricks = prevBricks.filter(
                (otherBrick) =>
                  Math.abs(brick.x - otherBrick.x) <= explosionRadius * (BRICK_WIDTH + BRICK_PADDING) &&
                  Math.abs(brick.y - otherBrick.y) <= explosionRadius * (BRICK_HEIGHT + BRICK_PADDING)
              );

              explodedBricks.forEach((explodedBrick) => {
                setScore((prevScore) => prevScore + 5); // Меньше очков за взрыв
              });

              // Возвращаем только те кирпичи, которые не взорвались
              return !explodedBricks.includes(brick);
            } else {
              // Уменьшаем прочность кирпича или удаляем его
              if (brick.hitPoints > 1) {
                brick.hitPoints -= 1; // Уменьшаем здоровье
                return true; // Кирпич остается
              } else {
                // Кирпич уничтожен
                // Шанс выпадения бонуса
                if (Math.random() < 0.2) {
                  setPowerUps((prevPowerUps) => [
                    ...prevPowerUps,
                    {
                      x: brick.x + brick.width / 2,
                      y: brick.y + brick.height / 2,
                      width: 20,
                      height: 20,
                      type: 'increasePaddle', // Пример бонуса
                    },
                  ]);
                }
                return false; // Кирпич удаляется
              }
            }
          }
          return true;
        });

        if (newBricks.length === 0) {
          // Условие завершения уровня
          setLevel((prevLevel) => prevLevel + 1);
          setGameStarted(false); // Пауза перед следующим уровнем
        }

        return newBricks;
      });

      // Движение и сбор бонусов
      setPowerUps((prevPowerUps) => {
        return prevPowerUps
          .map((powerUp) => ({ ...powerUp, y: powerUp.y + 2 })) // Движение вниз
          .filter((powerUp) => {
            // Проверка столкновения с платформой
            if (
              powerUp.x + powerUp.width > paddle.x &&
              powerUp.x < paddle.x + paddle.width &&
              powerUp.y + powerUp.height > paddle.y &&
              powerUp.y < paddle.y + paddle.height
            ) {
              // Применение бонуса
              if (powerUp.type === 'increasePaddle') {
                setPaddle((prevPaddle) => ({ ...prevPaddle, width: prevPaddle.width * 1.2 }));
                setTimeout(() => {
                  setPaddle((prevPaddle) => ({ ...prevPaddle, width: PADDLE_WIDTH })); // Возвращаем размер
                }, 5000); // Время действия бонуса
              }
              return false; // Удаляем бонус
            }
            // Удаляем, если бонус ушел за нижний край
            return powerUp.y < GAME_HEIGHT;
          });
      });
    };

    // Функция для отрисовки игры
    const draw = () => {
      if (!ctx) return;

      // Очистка canvas
      ctx.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

      // Рисуем платформу
      ctx.fillStyle = '#00f';
      ctx.fillRect(paddle.x, paddle.y, paddle.width, paddle.height);

      // Рисуем мяч
      ctx.fillStyle = '#f00';
      ctx.beginPath();
      ctx.arc(ball.x, ball.y, ball.size, 0, Math.PI * 2);
      ctx.fill();

      // Рисуем кирпичи
      bricks.forEach((brick) => {
        switch (brick.type) {
          case 'standard':
            ctx.fillStyle = '#e74c3c'; // Красный
            break;
          case 'reinforced':
            ctx.fillStyle = '#34495e'; // Темно-синий
            break;
          case 'bomb':
            ctx.fillStyle = '#f1c40f'; // Желтый
            break;
          default:
            ctx.fillStyle = '#9b59b6'; // Фиолетовый
            break;
        }
        ctx.fillRect(brick.x, brick.y, brick.width, brick.height);
      });

      // Рисуем бонусы
      powerUps.forEach((powerUp) => {
        ctx.fillStyle = '#27ae60'; // Зеленый
        ctx.fillRect(powerUp.x, powerUp.y, powerUp.width, powerUp.height);
      });

      // Отображение счета и жизней
      ctx.fillStyle = '#fff';
      ctx.font = '20px Arial';
      ctx.fillText(`Score: ${score}`, 10, 20);
      ctx.fillText(`Lives: ${lives}`, 10, 40);
      ctx.fillText(`Level: ${level}`, 10, 60);
    };

    // Основной цикл игры
    const gameLoop = () => {
      update();
      draw();
      requestAnimationFrame(gameLoop);
    };

    gameLoop();

    // Обработка движения платформы
    const handleMouseMove = (e: MouseEvent) => {
      if (!gameStarted || gameOver || isPaused) return;
      setPaddle((prevPaddle) => {
        const newX = e.clientX - canvas.offsetLeft - prevPaddle.width / 2;
        return {
          ...prevPaddle,
          x: Math.max(0, Math.min(newX, GAME_WIDTH - prevPaddle.width)),
        };
      });
    };

    // Слушаем события мыши
    document.addEventListener('mousemove', handleMouseMove);

    // Запуск игры по клику
    const handleClick = () => {
      if (!gameStarted) {
        setGameStarted(true);
      }
    };
    document.addEventListener('click', handleClick);

        // Обработчик клавиш
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setIsPaused(!isPaused);
            }
        };

        document.addEventListener('keydown', handleKeyDown);

    // Функция очистки
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('click', handleClick);
            document.removeEventListener('keydown', handleKeyDown);
    };
  }, [ball, bricks, gameStarted, gameOver, paddle, powerUps, score, lives, level, isPaused]);

    const resetGame = () => {
        setGameStarted(false);
        setGameOver(false);
        setScore(0);
        setLevel(1);
        setLives(3);
        setPaddle({
            x: GAME_WIDTH / 2 - PADDLE_WIDTH / 2,
            y: GAME_HEIGHT - PADDLE_HEIGHT - 20,
            width: PADDLE_WIDTH,
            height: PADDLE_HEIGHT,
        });
        setBall({
            x: GAME_WIDTH / 2,
            y: GAME_HEIGHT / 2,
            size: BALL_SIZE,
            speedX: BALL_SPEED,
            speedY: BALL_SPEED,
        });
    };

  // JSX
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-neutral-900">
      <h1 className="text-4xl font-bold text-neutral-50 mb-4 font-game">Brick Breaker</h1>
      <canvas
        ref={canvasRef}
        className="border-4 border-neutral-500 rounded-md shadow-lg"
      />
      {!gameStarted && !gameOver && (
        <button
          className="bg-primary-500 hover:bg-primary-700 text-neutral-50 font-bold py-2 px-4 rounded mt-4 transition-colors duration-200"
          onClick={() => setGameStarted(true)}
        >
          Start Game
        </button>
      )}
      {gameOver && (
        <GameOverScreen score={score} resetGame={resetGame} />
      )}
        {isPaused && (
            <PauseMenu
                onResume={() => setIsPaused(false)}
                onRestart={resetGame}
                onMainMenu={() => {
                    resetGame();
                    setIsPaused(false);
                }} // Добавьте обработчик для возврата в главное меню
            />
        )}
    </div>
  );
};

export default Game;