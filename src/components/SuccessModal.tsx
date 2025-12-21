interface SuccessModalProps {
  moveCount: number;
  timeLapsed: string;
  resetGame: () => void;
}

export const SuccessModal = (props: SuccessModalProps) => {
  const { moveCount, timeLapsed, resetGame } = props;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-white/10 backdrop-blur-xs"
      onClick={resetGame}
    >
      <div
        className="bg-white rounded-3xl p-8 max-w-md w-full mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-center">
          <div className="text-6xl mb-4">🏆</div>
          <h2 className="text-3xl font-bold text-gray-700 mb-6">You Won!</h2>
          <div className="flex flex-row mb-10 justify-center gap-10">
            <div className="flex flex-col">
              <div className="text-3xl font-bold text-green-600">{moveCount}</div>
              <div className="text-s text-gray-700">Moves</div>
            </div>
            <div className="flex flex-col">
              <div className="text-3xl font-bold text-yellow-500">{timeLapsed}</div>
              <div className="text-s text-gray-700">Time</div>
            </div>
          </div>
          <button
            onClick={() => {
              resetGame()
            }}
            className="w-full px-6 py-3 bg-purple-300 text-white font-semibold rounded-lg cursor-pointer hover:bg-purple-400 transition-colors"
          >
            Play Again
          </button>
        </div>
      </div>
    </div>
  );
};
