interface SuccessModalProps {
  moveCount: number;
  timeLapsed: number;
}

export const SuccessModal = (props: SuccessModalProps) => {
  const { moveCount, timeLapsed, } = props;
  return (

    <div
      data-dialog="modal"
      className="relative m-4 p-4 w-2/5 min-w-[40%] max-w-[40%] rounded-lg bg-white shadow-sm"
    >
      <div>
        🏆
        You Won!
      </div>
      <div className="text-2xl">
        Moves: {moveCount}
        Time: {timeLapsed}
      </div>
    </div>

  );
};
