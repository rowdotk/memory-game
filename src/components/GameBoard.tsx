import { ICard } from "@/types";
import { Dispatch, SetStateAction } from "react";
import { Card } from "../components/Card";

interface GameBoardProps {
  cards: ICard[];
  moveCount: number;
  setMoveCount: Dispatch<SetStateAction<number>>;
  resetGame: () => void;
  correctCards: number[];
  setCorrectCards: Dispatch<SetStateAction<number[]>>;
  checkPoint: ICard[];
  setCheckPoint: Dispatch<SetStateAction<ICard[]>>;

}

export const GameBoard = (props: GameBoardProps) => {
  const { cards, moveCount, setMoveCount, correctCards, setCorrectCards, checkPoint, setCheckPoint } = props;


  const checkResults = (cards: ICard[]) => {
    if (cards.length < 2) return;

    const [card1, card2] = cards;

    if (card1.image === card2.image) {
      setCorrectCards((prev) => {
        return [...prev, card1.id, card2.id];
      });
    }

    setTimeout(() => {
      setCheckPoint((prev) => prev.filter((card) => ![card1.id, card2.id].includes(card.id))) // have to remove with id instead of slice(2) because slicing is unreliable with rapid clicks, causing state update issues
    }, 1000);
  };

  const handleClick = async (card: ICard) => {
    const checkPointCards = [...checkPoint, card];
    setCheckPoint(checkPointCards);

    if (checkPointCards.length >= 2) {
      setMoveCount((prev) => (prev += 1));
      checkResults(checkPointCards);
    }
  };

  return (
    <div className="m-10">
      <div className="inline-grid grid-cols-4">
        {cards.map((card) => {
          const isCorrect = correctCards.includes(card.id);
          const isRevealed = !!checkPoint.find((c) => c.id === card.id)
          return <Card key={card.id} card={card} isRevealed={isRevealed} isCorrect={isCorrect} handleClick={handleClick} />
        })}
      </div>
    </div>
  );
};
