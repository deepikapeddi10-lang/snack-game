import { useEffect, useRef, useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';

const GRID_SIZE = 20;
const GAME_SPEED = 120;

type Point = { x: number; y: number };

export function SnakeGame() {
    const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
    const [food, setFood] = useState<Point>({ x: 15, y: 5 });
    const [direction, setDirection] = useState<Point>({ x: 0, y: -1 });
    const [score, setScore] = useState(0);
    const [highScore, setHighScore] = useState(0);
    const [isGameOver, setIsGameOver] = useState(false);
    const [isPaused, setIsPaused] = useState(true);
    const [hasStarted, setHasStarted] = useState(false);

    const directionRef = useRef(direction);
    const foodRef = useRef(food);

    useEffect(() => {
        foodRef.current = food;
    }, [food]);

    const resetGame = () => {
        setSnake([{ x: Math.floor(GRID_SIZE / 2), y: Math.floor(GRID_SIZE / 2) }]);
        setDirection({ x: 0, y: -1 });
        directionRef.current = { x: 0, y: -1 };
        setScore(0);
        setIsGameOver(false);
        setIsPaused(false);
        setHasStarted(true);
        generateFood([{ x: Math.floor(GRID_SIZE / 2), y: Math.floor(GRID_SIZE / 2) }]);
    };

    const generateFood = (currentSnake: Point[]) => {
        let newFood;
        while(true) {
            newFood = {
                x: Math.floor(Math.random() * GRID_SIZE),
                y: Math.floor(Math.random() * GRID_SIZE)
            };
            // eslint-disable-next-line no-loop-func
            if (!currentSnake.some(seg => seg.x === newFood.x && seg.y === newFood.y)) break;
        }
        setFood(newFood);
    };

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
                e.preventDefault();
            }

            if (isGameOver) {
                if (e.key === ' ' || e.key === 'Enter') resetGame();
                return;
            }

            if ([' ', 'Enter'].includes(e.key)) {
                if (!hasStarted) {
                    resetGame();
                } else {
                    setIsPaused(p => !p);
                }
                return;
            }

            const dir = directionRef.current;
            switch (e.key) {
                case 'ArrowUp':
                case 'w':
                case 'W':
                    if (dir.y !== 1) directionRef.current = { x: 0, y: -1 };
                    break;
                case 'ArrowDown':
                case 's':
                case 'S':
                    if (dir.y !== -1) directionRef.current = { x: 0, y: 1 };
                    break;
                case 'ArrowLeft':
                case 'a':
                case 'A':
                    if (dir.x !== 1) directionRef.current = { x: -1, y: 0 };
                    break;
                case 'ArrowRight':
                case 'd':
                case 'D':
                    if (dir.x !== -1) directionRef.current = { x: 1, y: 0 };
                    break;
                default:
                    break;
            }
        };

        window.addEventListener('keydown', handleKeyDown, { passive: false });
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isGameOver, hasStarted]);

    useEffect(() => {
        if (isPaused || isGameOver) return;

        const moveSnake = () => {
            setSnake(prev => {
                const head = prev[0];
                const nextHead = {
                    x: head.x + directionRef.current.x,
                    y: head.y + directionRef.current.y
                };

                // Walls collision check
                if (
                    nextHead.x < 0 || nextHead.x >= GRID_SIZE ||
                    nextHead.y < 0 || nextHead.y >= GRID_SIZE
                ) {
                    handleGameOver();
                    return prev;
                }

                // Self collision check
                if (prev.some(seg => seg.x === nextHead.x && seg.y === nextHead.y)) {
                    handleGameOver();
                    return prev;
                }

                const newSnake = [nextHead, ...prev];

                // Eating food check
                if (nextHead.x === foodRef.current.x && nextHead.y === foodRef.current.y) {
                    setScore(s => {
                        const newScore = s + 10;
                        setHighScore(h => Math.max(h, newScore));
                        return newScore;
                    });
                    generateFood(newSnake);
                } else {
                    newSnake.pop();
                }

                return newSnake;
            });
        };

        const interval = setInterval(moveSnake, GAME_SPEED);
        return () => clearInterval(interval);
    }, [isPaused, isGameOver]);

    const handleGameOver = () => {
        setIsGameOver(true);
        setIsPaused(true);
    };

    return (
        <>
            <div className="absolute top-8 right-8 flex gap-6 z-10 hidden md:flex">
                <div className="text-right">
                    <p className="text-xs font-bold text-emerald-500 uppercase tracking-tighter">Current Score</p>
                    <p className="text-4xl font-mono font-bold leading-none">{score.toString().padStart(4, '0')}</p>
                </div>
                <div className="text-right">
                    <p className="text-xs font-bold text-zinc-500 uppercase tracking-tighter">Session Best</p>
                    <p className="text-4xl font-mono font-bold leading-none text-zinc-400">{highScore.toString().padStart(4, '0')}</p>
                </div>
            </div>
            
            {/* Mobile score display */}
            <div className="flex justify-between w-full max-w-md px-4 items-end mb-6 md:hidden">
                <div className="flex flex-col">
                    <span className="text-emerald-500 text-xs font-bold tracking-tighter uppercase">Current Score</span>
                    <span className="text-3xl font-mono font-bold text-white">{score.toString().padStart(4, '0')}</span>
                </div>
                <div className="flex flex-col text-right">
                    <span className="text-zinc-500 text-xs font-bold tracking-tighter uppercase">Session Best</span>
                    <span className="text-3xl font-mono font-bold text-zinc-400">{highScore.toString().padStart(4, '0')}</span>
                </div>
            </div>

            <div className="relative w-full max-w-[500px] aspect-square bg-zinc-900 border-2 border-zinc-800 rounded-lg overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)", backgroundSize: "25px 25px" }} />

                <div
                    className="absolute bg-rose-500 rounded-full shadow-[0_0_15px_#f43f5e] transition-all duration-100"
                    style={{
                        left: `${(food.x / GRID_SIZE) * 100}%`,
                        top: `${(food.y / GRID_SIZE) * 100}%`,
                        width: `${100 / GRID_SIZE}%`,
                        height: `${100 / GRID_SIZE}%`,
                        transform: 'scale(0.8)'
                    }}
                />

                {snake.map((segment, idx) => {
                    const isHead = idx === 0;
                    return (
                        <div
                            key={`${segment.x}-${segment.y}-${idx}`}
                            className={`absolute rounded-sm transition-all duration-75 ${
                                isHead
                                    ? 'bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.8)] z-10'
                                    : 'bg-emerald-500/80 z-0'
                            }`}
                            style={{
                                left: `${(segment.x / GRID_SIZE) * 100}%`,
                                top: `${(segment.y / GRID_SIZE) * 100}%`,
                                width: `${100 / GRID_SIZE}%`,
                                height: `${100 / GRID_SIZE}%`,
                                transform: isHead ? 'scale(0.95)' : 'scale(0.85)'
                            }}
                        />
                    );
                })}

                {(!hasStarted || isGameOver || isPaused) && (
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center z-20">
                        {isGameOver ? (
                            <div className="text-center">
                                <p className="text-3xl font-black uppercase text-white mb-2 italic">Game Over</p>
                                <button
                                    onClick={resetGame}
                                    className="px-6 py-2 bg-emerald-500 text-black font-bold rounded-full hover:bg-emerald-400 transition-colors uppercase text-sm mt-4 cursor-pointer shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                                >
                                    Restart Space
                                </button>
                            </div>
                        ) : !hasStarted ? (
                            <div className="text-center">
                                <h2 className="text-3xl font-black uppercase text-white mb-2 italic">Ready</h2>
                                <button
                                    onClick={resetGame}
                                    className="px-8 py-3 bg-emerald-500 text-black font-bold rounded-full hover:bg-emerald-400 transition-colors uppercase text-sm mt-4 cursor-pointer shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                                >
                                    Play Space
                                </button>
                            </div>
                        ) : (
                            <div className="text-center">
                                <h2 className="text-3xl font-black uppercase text-white mb-2 italic">Paused</h2>
                                <button
                                    onClick={() => setIsPaused(false)}
                                    className="px-8 py-3 bg-emerald-500 text-black font-bold rounded-full hover:bg-emerald-400 transition-colors uppercase text-sm mt-4 cursor-pointer shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                                >
                                    Resume Space
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-6 md:gap-12 text-zinc-500 hidden md:flex absolute bottom-8">
                <div className="flex items-center gap-3">
                    <div className="flex gap-1">
                        <span className="w-8 h-8 rounded border border-zinc-700 flex items-center justify-center font-bold text-sm">W</span>
                        <span className="w-8 h-8 rounded border border-zinc-700 flex items-center justify-center font-bold text-sm">A</span>
                        <span className="w-8 h-8 rounded border border-zinc-700 flex items-center justify-center font-bold text-sm">S</span>
                        <span className="w-8 h-8 rounded border border-zinc-700 flex items-center justify-center font-bold text-sm">D</span>
                    </div>
                    <p className="text-xs uppercase font-semibold tracking-widest">To Move</p>
                </div>
                <div className="flex items-center gap-3">
                    <span className="px-3 h-8 rounded border border-zinc-700 flex items-center justify-center font-bold text-sm uppercase">Space</span>
                    <p className="text-xs uppercase font-semibold tracking-widest">Pause Game</p>
                </div>
            </div>
        </>
    );
}
