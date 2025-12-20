"use client";
import { useEffect, useState } from "react";
import { GameBoard } from "./GameBoard";
import { INITIAL_CARDS } from "@/constants/InitialCards";
import { ICard } from "@/types";
import { StatCard } from "./StatCard";
import { SuccessModal } from "./SuccessModal";
import { shuffle } from "lodash";



// success message
// pairing bug

const MemoryGame = () => {
  const [cards, setCards] = useState<ICard[]>(shuffle(INITIAL_CARDS));
  const [moveCount, setMoveCount] = useState(0);
  const [correctCards, setCorrectCards] = useState<number[]>([]);
  const [checkPoint, setCheckPoint] = useState<ICard[]>([]);
  const [timeLapsed, setTimeLapsed] = useState<number>(0);

  const resetGame = () => {
    setCards(shuffle(INITIAL_CARDS));
    setMoveCount(0);
    setCorrectCards([]);
    setCheckPoint([]);
    setTimeLapsed(0)
  };

  useEffect(() => {
    if (moveCount === 0) return
    const intervalId = setInterval(() => {
      setTimeLapsed(prev => prev + 1);
    }, 1000)
    return () => clearInterval(intervalId);
  }, [checkPoint]);

  const minuteLapsed = Math.floor(timeLapsed / 60).toString().padStart(2, '0');
  const secondLapsed = (timeLapsed % 60).toString().padStart(2, '0');
  const isGameWon = correctCards.length === 16;

  return (
    <div className="flex flex-col items-center">
      <div className="flex items-center gap-4">
        <StatCard statEmoji="👆" statName="MOVES" statValue={moveCount.toString()} />
        <StatCard statEmoji="⏰" statName="TIME" statValue={`${minuteLapsed}:${secondLapsed}`} />
        <StatCard statEmoji="🎯" statName="PAIRS" statValue={(correctCards.length / 2).toString() + "/8"} />
      </div>
      <GameBoard
        cards={cards}
        moveCount={moveCount}
        setMoveCount={setMoveCount}
        resetGame={resetGame}
        correctCards={correctCards}
        setCorrectCards={setCorrectCards}
        checkPoint={checkPoint}
        setCheckPoint={setCheckPoint}
      />

      <div className='justify-center'>
        <button
          onClick={resetGame}
          className=" px-4 py-2 bg-red-200 text-white padding-1 border-none rounded cursor-pointer font-medium"
        >
          ⚡ New Game
        </button>
      </div>
      {/* <SuccessModal moveCount={moveCount} timeLapsed={timeLapsed} /> */}
    </div>
  );
};

export default MemoryGame;
