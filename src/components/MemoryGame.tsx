"use client";
import { useState } from "react";
import { GameBoard } from "./GameBoard";
import { INITIAL_CARDS } from "@/constants/InitialCards";
import { ICard } from "@/types";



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
    <div className="max-w-2xl mx-auto p-5 font-sans">
      <div className="flex justify-between items-center mb-5">
        <h1 className="text-3xl font-bold text-gray-800 m-0">Memory Game</h1>
        <div className="flex items-center gap-4">
          <span className="text-lg font-medium"># Moves: {moveCount}</span>
          <span className="text-lg font-medium"># Pairs: {correctCards.length / 2} / 8</span>

          <button
            onClick={resetGame}
            className="px-4 py-2 bg-blue-600 text-white border-none rounded cursor-pointer text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            New Game
          </button>
        </div>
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
    </div>
  );
};

export default MemoryGame;
