import { ICard } from "@/types";

interface CardProps {
  card: ICard;
  isRevealed: boolean;
  handleClick: (card: ICard) => void;
}

export const Card = (props: CardProps) => {
  const { card, isRevealed, handleClick } = props;
  return (
    <button className={`w-24 h-24 m-1 justify-center content-center rounded-lg cursor-pointer
     ${isRevealed ? "bg-indigo-50 border-blue-200 border-5" : "bg-blue-200"}
      `}
      key={card.id}
      disabled={isRevealed}
      onClick={() => handleClick(card)}>
      <div className="text-2xl">{isRevealed ? card.image : "❔"}</div>
    </button>
  );
};
