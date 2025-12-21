'use client';
import { useEffect, useRef, useState } from 'react';
import { GameBoard } from './GameBoard';
import { INITIAL_CARDS } from '@/constants/InitialCards';
import { ICard } from '@/types';
import { StatCard } from './StatCard';
import { SuccessModal } from './SuccessModal';
import { shuffle } from 'lodash';

const MemoryGame = () => {
  const [cards, setCards] = useState<ICard[]>(() => shuffle(INITIAL_CARDS));
  const [moveCount, setMoveCount] = useState(0);
  const [correctStack, setCorrectStack] = useState<number[]>([]);
  const [checkpoint, setCheckpoint] = useState<ICard[]>([]);
  const [secondLapsed, setSecondLapsed] = useState<number>(0);
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const isGameComplete = correctStack.length === INITIAL_CARDS.length;
  const timeLapsed = `${Math.floor(secondLapsed / 60)
    .toString()
    .padStart(2, '0')}:${(secondLapsed % 60).toString().padStart(2, '0')}`;

  const stopTimer = () => {
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
  };

  const resetGame = () => {
    setCards(shuffle(INITIAL_CARDS));
    setMoveCount(0);
    setCorrectStack([]);
    setCheckpoint([]);
    stopTimer();
    setSecondLapsed(0);
  };

  useEffect(() => {
    if (isGameComplete) {
      stopTimer();
      return;
    }
    if (checkpoint.length === 1 && timerIntervalRef.current === null) {
      timerIntervalRef.current = setInterval(() => {
        setSecondLapsed((prev) => prev + 1);
      }, 1000);
    }
  }, [checkpoint.length, isGameComplete]);

  useEffect(() => {
    return () => stopTimer();
  }, []);

  return (
    <div className="flex flex-col items-center">
      <div className="flex items-center gap-4 mt-10">
        <StatCard statEmoji="👆" statName="MOVES" statValue={moveCount.toString()} />
        <StatCard statEmoji="⏰" statName="TIME" statValue={timeLapsed} />
        <StatCard
          statEmoji="🎯"
          statName="MATCHES"
          statValue={`${correctStack.length / 2}/${INITIAL_CARDS.length / 2}`}
        />
      </div>
      <GameBoard
        cards={cards}
        setMoveCount={setMoveCount}
        resetGame={resetGame}
        correctStack={correctStack}
        setCorrectStack={setCorrectStack}
        checkpoint={checkpoint}
        setCheckpoint={setCheckpoint}
      />
      <button
        onClick={resetGame}
        className="px-4 py-2 bg-red-200 text-white border-0 rounded cursor-pointer font-medium hover:bg-red-300 transition-colors"
      >
        ⚡ NEW GAME
      </button>
      {isGameComplete && <SuccessModal moveCount={moveCount} timeLapsed={timeLapsed} resetGame={resetGame} />}
    </div>
  );
};

export default MemoryGame;
