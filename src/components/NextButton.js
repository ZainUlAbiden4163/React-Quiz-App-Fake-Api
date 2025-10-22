const NextButton = ({ dispatch, answer, numQuestion, index }) => {
  if (answer === null) return null;
  if (index < numQuestion - 1)
    return (
      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: "nextQuestion" })}
      >
        Next
      </button>
    );
  return (
    <button
      className="btn btn-ui"
      onClick={() => dispatch({ type: "results" })}
    >
      Finish
    </button>
  );
};

export default NextButton;
