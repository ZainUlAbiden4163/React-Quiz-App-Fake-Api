const StartScreen = ({ questions, dispatch }) => {
  return (
    <div className="start">
      <h2>Welcome to the React Quiz !</h2>
      <h3>{questions.length} question to test your Reeact Mastery</h3>
      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: "start" })}
      >
        Lets starts
      </button>
    </div>
  );
};

export default StartScreen;
