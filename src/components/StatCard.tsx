import { ICard } from "@/types";

interface StatCardProps {
  statEmoji: string;
  statName: string;
  statValue: string;
}

export const StatCard = (props: StatCardProps) => {
  const { statEmoji, statName, statValue } = props;
  return (
    <div className="w-35 m-1 p-2 content-center rounded-lg bg-indigo-50 flex items-center" >
      <div className="text-2xl mr-3 ml-2">{statEmoji}</div>
      <div>
        <div className="text-xs text-gray-500">{statName}</div>
        <div className="text-2xl font-bold">{statValue}</div>
      </div>
    </div>
  );
};
