const FinishScreen = ({ points, maxPoints, dispatch, highscore }) => {
  const percentageResults = (points / maxPoints) * 100;
  return (
    <>
      <p className="result">
        You scored <strong>{points}</strong> points out of{" "}
        <strong>{maxPoints}</strong> {Math.ceil(percentageResults)}%
      </p>
      <p className="highscore">(Highscore : {highscore} points)</p>
      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: "restart", payload: null })}
      >
        Restart
      </button>
    </>
  );
};

export default FinishScreen;
