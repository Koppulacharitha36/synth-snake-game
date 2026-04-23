import { useState, useEffect, useCallback, useRef } from 'react';
import { Trophy, Play, RotateCcw } from 'lucide-react';

export type Point = { x: number; y: number };
export type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

const GRID_SIZE = 20;

function randomFood(snake: Point[]): Point {
  let newFood: Point;
  while (true) {
    newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
    if (!snake.some(s => s.x === newFood.x && s.y === newFood.y)) break;
  }
  return newFood;
}

export const SnakeGame = () => {
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [direction, setDirection] = useState<Direction>('RIGHT');
  // Initialize food somewhere far from start
  const [food, setFood] = useState<Point>({ x: 15, y: 10 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [started, setStarted] = useState(false);

  const directionRef = useRef<Direction>('RIGHT');
  directionRef.current = direction;

  const resetGame = useCallback(() => {
    setSnake([{ x: 10, y: 10 }]);
    setDirection('RIGHT');
    directionRef.current = 'RIGHT';
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    setStarted(true);
    setFood({ x: 15, y: 10 });
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent default scrolling for arrow keys
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (!started && e.key !== ' ') return;

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
          if (directionRef.current !== 'DOWN') setDirection('UP');
          break;
        case 'ArrowDown':
        case 's':
          if (directionRef.current !== 'UP') setDirection('DOWN');
          break;
        case 'ArrowLeft':
        case 'a':
          if (directionRef.current !== 'RIGHT') setDirection('LEFT');
          break;
        case 'ArrowRight':
        case 'd':
          if (directionRef.current !== 'LEFT') setDirection('RIGHT');
          break;
        case ' ':
          if (gameOver) {
            resetGame();
          } else if (!started) {
            setStarted(true);
          } else {
            setIsPaused(p => !p);
          }
          break;
      }
    };
    window.addEventListener('keydown', handleKeyDown, { passive: false });
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [started, gameOver, resetGame]);

  useEffect(() => {
    if (gameOver || isPaused || !started) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = { ...head };

        switch (direction) {
          case 'UP': newHead.y -= 1; break;
          case 'DOWN': newHead.y += 1; break;
          case 'LEFT': newHead.x -= 1; break;
          case 'RIGHT': newHead.x += 1; break;
        }

        // Collision with walls
        if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
          setGameOver(true);
          return prevSnake;
        }

        // Collision with self
        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Eat food
        if (newHead.x === food.x && newHead.y === food.y) {
          const newScore = score + 10;
          setScore(newScore);
          if (newScore > highScore) setHighScore(newScore);
          setFood(randomFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    // Increase speed slightly as snake gets longer
    const speed = Math.max(50, 150 - Math.floor(snake.length / 5) * 10);
    const interval = setInterval(moveSnake, speed);
    return () => clearInterval(interval);
  }, [direction, food, gameOver, isPaused, started, score, highScore, snake.length]);

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-2xl mx-auto">
      {/* Header/Scoreboard */}
      <div className="glass px-6 py-2 flex items-center space-x-8 mb-4 w-fit mx-auto">
        <div className="flex flex-col items-center">
          <span className="text-[10px] uppercase tracking-widest text-gray-500">Current Score</span>
          <span className="text-xl font-mono neon-magenta">
            {score.toString().padStart(3, '0')}
          </span>
        </div>
        <div className="w-[1px] h-8 bg-white/10"></div>
        <div className="flex flex-col items-center">
          <span className="text-[10px] uppercase tracking-widest text-gray-500">High Score</span>
          <span className="text-xl font-mono text-white">
            {highScore.toString().padStart(3, '0')}
          </span>
        </div>
      </div>

      {/* Game Board */}
      <div className="relative group">
        <div 
          className="relative neon-border-cyan rounded-lg bg-[#000] p-1"
          style={{
            width: 'min(90vw, 400px)',
            height: 'min(90vw, 400px)',
          }}
        >
          <div 
            className="w-full h-full grid bg-black rounded overflow-hidden relative"
            style={{ 
              gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
              gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`,
              imageRendering: 'pixelated'
            }}
          >
            {/* Food */}
            <div 
              className="bg-[#ff00ff] rounded-sm"
              style={{
                boxShadow: '0 0 15px #ff00ff',
                gridColumnStart: food.x + 1,
                gridRowStart: food.y + 1,
                transform: 'scale(1)'
              }}
            />

            {/* Snake */}
            {snake.map((segment, index) => {
              const isHead = index === 0;
              return (
                <div
                  key={`${segment.x}-${segment.y}-${index}`}
                  className={`bg-[#00f3ff] rounded-sm`}
                  style={{
                    boxShadow: isHead ? '0 0 10px #00f3ff' : 'none',
                    gridColumnStart: segment.x + 1,
                    gridRowStart: segment.y + 1,
                    transform: isHead ? 'scale(1)' : 'scale(0.95)'
                  }}
                />
              );
            })}
          </div>

          {/* Overlays */}
          {(!started || gameOver || isPaused) && (
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm rounded-lg flex flex-col items-center justify-center p-6 text-center z-20">
              {!started ? (
                <>
                  <h2 className="text-3xl font-black neon-cyan mb-8 tracking-tighter italic uppercase">Synth Snake</h2>
                  <button 
                    onClick={() => setStarted(true)}
                    className="glass px-8 py-3 flex items-center gap-2 hover:bg-white/10 transition-colors text-white text-sm uppercase tracking-widest font-bold"
                  >
                    Start Game
                  </button>
                </>
              ) : gameOver ? (
                <>
                  <h2 className="text-4xl font-black neon-magenta mb-4 tracking-tighter uppercase italic">
                    Game Over
                  </h2>
                  <p className="text-xl text-white mb-8 font-mono">Score: <span className="neon-cyan">{score.toString().padStart(3, '0')}</span></p>
                  <button 
                    onClick={resetGame}
                    className="glass px-8 py-3 flex items-center gap-2 hover:bg-white/10 transition-colors text-white text-sm uppercase tracking-widest font-bold"
                  >
                    Try Again
                  </button>
                </>
              ) : isPaused ? (
                <>
                  <h2 className="text-3xl font-black text-white mb-8 tracking-tighter italic uppercase">PAUSED</h2>
                  <button 
                    onClick={() => setIsPaused(false)}
                    className="glass px-8 py-3 flex items-center gap-2 hover:bg-white/10 transition-colors text-white text-sm uppercase tracking-widest font-bold"
                  >
                    Resume
                  </button>
                </>
              ) : null}
            </div>
          )}
        </div>
      </div>
      
      <div className="text-center mt-2">
        <p className="text-[10px] uppercase tracking-widest text-white/40">Use Arrow Keys to Navigate the Grid</p>
      </div>
    </div>
  );
}
