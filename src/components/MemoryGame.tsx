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
  const [correctCards, setCorrectCards] = useState<number[]>([]);
  const [checkpoint, setCheckpoint] = useState<ICard[]>([]);
  const [secondLapsed, setTimeLapsed] = useState<number>(0);
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const isGameComplete = correctCards.length === INITIAL_CARDS.length;
  const timeLapsed = `${Math.floor(secondLapsed / 60)
    .toString()
    .padStart(2, '0')}:${(secondLapsed % 60).toString().padStart(2, '0')}`;

  const resetTimer = () => {
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
  };

  const resetGame = () => {
    setCards(shuffle(INITIAL_CARDS));
    setMoveCount(0);
    setCorrectCards([]);
    setCheckpoint([]);
    setTimeLapsed(0);
    resetTimer();
  };

  useEffect(() => {
    if (checkpoint.length === 1 && timerIntervalRef.current === null) {
      timerIntervalRef.current = setInterval(() => {
        setTimeLapsed((prev) => prev + 1);
      }, 1000);
    }
  }, [checkpoint.length]);

  useEffect(() => {
    if (isGameComplete) {
      resetTimer();
    }
  }, [isGameComplete]);

  return (
    <div className="flex flex-col items-center">
      <div className="flex items-center gap-4 mt-10">
        <StatCard statEmoji="👆" statName="MOVES" statValue={moveCount.toString()} />
        <StatCard statEmoji="⏰" statName="TIME" statValue={timeLapsed} />
        <StatCard
          statEmoji="🎯"
          statName="MATCHES"
          statValue={`${correctCards.length / 2}/${INITIAL_CARDS.length / 2}`}
        />
      </div>
      <GameBoard
        cards={cards}
        setMoveCount={setMoveCount}
        resetGame={resetGame}
        correctCards={correctCards}
        setCorrectCards={setCorrectCards}
        checkpoint={checkpoint}
        setCheckpoint={setCheckpoint}
      />
      <div className="justify-center">
        <button
          onClick={resetGame}
          className=" px-4 py-2 bg-red-200 text-white padding-1 border-none rounded cursor-pointer font-medium"
        >
          ⚡ NEW GAME
        </button>
      </div>
      {isGameComplete && <SuccessModal moveCount={moveCount} timeLapsed={timeLapsed} resetGame={resetGame} />}
    </div>
  );
};

export default MemoryGame;
