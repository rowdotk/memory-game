import { ICard } from '@/types';

interface CardProps {
  card: ICard;
  isCorrect: boolean;
  isRevealed: boolean;
  handleClick: (card: ICard) => void;
}

const getCardAttributes = (isCorrect: boolean, isRevealed: boolean) => {
  if (isCorrect) return 'bg-green-100 border-green-200 border-5';
  if (isRevealed) return 'bg-indigo-50 border-blue-200 border-5';
  return 'bg-blue-200';
};

export const Card = (props: CardProps) => {
  const { card, isRevealed, isCorrect, handleClick } = props;
  return (
    <button
      className={`w-24 h-24 m-1 justify-center content-center rounded-lg cursor-pointer
     ${getCardAttributes(isCorrect, isRevealed)}
      `}
      disabled={isRevealed || isCorrect}
      onClick={() => handleClick(card)}
    >
      <div className="text-2xl">{isRevealed || isCorrect ? card.image : '❔'}</div>
    </button>
  );
};
