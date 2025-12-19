import { Box, Button } from "@mui/material";
import { ICard } from "@/types";
import { Dispatch, SetStateAction, useState } from "react";
import { Card } from "../components/Card";

interface GameBoardProps {
  cards: ICard[];
  setMoveCount: Dispatch<SetStateAction<number>>;
  resetGame: () => void;
}

export const GameBoard = (props: GameBoardProps) => {
  const { cards, setMoveCount } = props;
  const [correctCards, setCorrectCards] = useState<number[]>([]);
  const [revealedCards, setRevealedCards] = useState<ICard[]>([]);

  const checkResults = async (cards: ICard[]) => {
    if (cards.length !== 2) return;
    const isMatch = cards[0].image === cards[1].image;
    if (isMatch) {
      setCorrectCards((prev) => {
        return [...prev, cards[0].id, cards[1].id];
      });
    }
    setTimeout(() => setRevealedCards([]), isMatch ? 0 : 1000);
  };

  const handleClick = async (card: ICard) => {
    if (revealedCards.length >= 2) {
      return;
    }
    setMoveCount((prev) => (prev += 1));
    const newRevealedCards = [...revealedCards, card];
    setRevealedCards(newRevealedCards);

    if (newRevealedCards.length === 2) {
      checkResults(newRevealedCards);
    }
  };

  return (
    <Box
      display={"grid"}
      gridTemplateColumns={"repeat(4, 1fr)"}
      columnGap={0}
      rowGap={2}
    >
      {cards.map((card) => {
        const isRevealed = [
          ...correctCards,
          ...revealedCards.map((card) => card.id),
        ].includes(card.id);

        return (
          <Button
            key={card.id}
            onClick={() => {
              handleClick(card);
            }}
          >
            <Card card={card} isRevealed={isRevealed} />
          </Button>
        );
      })}
    </Box>
  );
};
