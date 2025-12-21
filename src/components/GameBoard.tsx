import { ICard } from '@/types';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { Card } from '../components/Card';

interface GameBoardProps {
  cards: ICard[];
  setMoveCount: Dispatch<SetStateAction<number>>;
  resetGame: () => void;
  correctStack: number[];
  setCorrectStack: Dispatch<SetStateAction<number[]>>;
  checkpoint: ICard[];
  setCheckpoint: Dispatch<SetStateAction<ICard[]>>;
}

export const GameBoard = (props: GameBoardProps) => {
  const { cards, setMoveCount, correctStack, setCorrectStack, checkpoint, setCheckpoint } = props;
  const [incorrectStack, setIncorrectStack] = useState<number[]>([]);

  const checkResults = (cards: ICard[]) => {
    if (cards.length < 2) return;

    const [card1, card2] = cards;
    if (card1.image === card2.image) {
      setCorrectStack((prev) => {
        return [...prev, card1.id, card2.id];
      });
    } else {
      setIncorrectStack((prev) => [...prev, card1.id, card2.id]);
    }

    setCheckpoint((prev) => prev.slice(2));
  };

  const handleClick = async (card: ICard) => {
    const checkPointCards = [...checkpoint, card];
    setCheckpoint(checkPointCards);

    if (checkPointCards.length >= 2) {
      setMoveCount((prev) => prev + 1);
      checkResults(checkPointCards);
    }
  };

  useEffect(() => {
    if (incorrectStack.length === 0) return;

    const id = setTimeout(() => {
      setIncorrectStack((prev) => prev.slice(2));
    }, 500);

    return () => clearTimeout(id);
  }, [incorrectStack]);

  return (
    <div className="m-6">
      <div className="inline-grid grid-cols-4">
        {cards.map((card) => {
          const isCorrect = correctStack.includes(card.id);
          const isRevealed = !!checkpoint.find((c) => c.id === card.id) || incorrectStack.includes(card.id);
          return (
            <Card key={card.id} card={card} isRevealed={isRevealed} isCorrect={isCorrect} handleClick={handleClick} />
          );
        })}
      </div>
    </div>
  );
};
