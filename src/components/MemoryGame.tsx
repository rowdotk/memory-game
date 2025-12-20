"use client";
import { useState } from "react";
import { GameBoard } from "./GameBoard";
import { INITIAL_CARDS } from "@/constants/InitialCards";
import { ICard } from "@/types";
import { StatCard } from "./StatCard";



// success message
// timer
// pairing bug
const MemoryGame = () => {
  const [cards, setCards] = useState<ICard[]>(INITIAL_CARDS);
  const [moveCount, setMoveCount] = useState(0);
  const [correctCards, setCorrectCards] = useState<number[]>([]);
  const [checkPoint, setCheckPoint] = useState<ICard[]>([]);

  const resetGame = () => {
    setCards(INITIAL_CARDS);
    setMoveCount(0);
    setCorrectCards([]);
    setCheckPoint([]);
  };

  console.log('---correctCards', correctCards);

  return (
    <div className="flex flex-col items-center">
      <div className="flex items-center gap-4">
        <StatCard statEmoji="👆" statName="MOVES" statValue={moveCount.toString()} />
        <StatCard statEmoji="⏰" statName="TIME" statValue={'00:00'} />
        <StatCard statEmoji="🎯" statName="PAIRS" statValue={(correctCards.length / 2).toString() + "/8"} />
      </div>
      <GameBoard
        cards={cards}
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
    </div>
  );
};

export default MemoryGame;
