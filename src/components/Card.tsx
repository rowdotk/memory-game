import { ICard } from "@/types";
import { Paper, Typography } from "@mui/material";

interface CardProps {
  card: ICard;
  isRevealed: boolean;
}

export const Card = (props: CardProps) => {
  const { card, isRevealed } = props;
  return (
    <Paper
      sx={{
        width: 100,
        height: 100,
        backgroundColor: "#27C8B4",
        justifyContent: "center",
        alignContent: "center",
      }}
    >
      <Typography variant="h4">{isRevealed ? card.image : "❔"}</Typography>
    </Paper>
  );
};
