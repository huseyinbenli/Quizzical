import { useState, useEffect } from "react";
import { decode } from "html-entities";
import { fetchQuestions } from "./triviaApi";

export default function App() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedAnswers, setSelectedAnswers] = useState([]);
  const [options, setOptions] = useState({
    category: "9",
    difficulty: "medium",
  });
  const [started, setStarted] = useState(true);

  async function loadQuestions() {
    setLoading(true);
    setError("");

    try {
      const questions = await fetchQuestions({ options });
      setQuestions(questions);
      setSelectedAnswers([]);
      } catch (error) {
        setError(
          error instanceof Error ? error.message : "Something went wrong!",
        );
      } finally {
        setLoading(false);
      }
    }

  useEffect(() => {
    const initializeQuestions = async () => {
      await loadQuestions();
    };
    initializeQuestions();
  }, []);

  function newGame() {
    loadQuestions();
  }

  function startGame() {
    setStarted(!started);
  }

  function checkAnswers(formData) {
    const selectedanswers = questions.map((question, index) =>
      formData.get(`question${index}`),
    );

    setSelectedAnswers(selectedanswers);
  }

  function handleOptionChange(event) {
    event.preventDefault();
    const { id, value } = event.target;
    setOptions((prevOptions) => ({
      ...prevOptions,
      [id]: value,
    }));
  }

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>{error}</h2>;

  return (
    <div className="main-wrapper">
      {started ? (
        <div className="select-page_wrapper">
          <h1 className="title">Quizzical</h1>
          <form className="select-page_form">
            <label htmlFor="category">Select Category:</label>
            <select
              id="category"
              value={options.category}
              onChange={handleOptionChange}
            >
              <option value="">-- Select a category --</option>
              <option value="9">General Knowledge</option>
              <option value="11">Film</option>
              <option value="12">Music</option>
              <option value="21">Sports</option>
              <option value="23">History</option>
              <option value="15">Video Games</option>
            </select>

            <label htmlFor="difficulty">Select Difficulty:</label>
            <select
              id="difficulty"
              value={options.difficulty}
              onChange={handleOptionChange}
            >
              <option value="">-- Select a difficulty --</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>

            <button
              className="start-game-btn"
              type="button"
              onClick={() => {
                startGame();
                loadQuestions();
              }}
            >
              Start Game
            </button>
          </form>
        </div>
      ) : (
        <form action={checkAnswers} className="questions-wrapper">
          {questions.map((question, index) => {
            const selectedAnswer = selectedAnswers[index];
            const hasChecked = selectedAnswer !== undefined;

            return (
              <div key={index}>
                <h3>{decode(question.question)}</h3>

                {question.answers.map((answer, answerIndex) => {
                  const isCorrect = answer === question.correct_answer;
                  const isSelected = answer === selectedAnswer;

                  return (
                    <div key={answerIndex}>
                      <input
                        type="radio"
                        disabled={hasChecked}
                        id={`question${index}-answer${answerIndex}`}
                        name={`question${index}`}
                        value={answer}
                        required
                      />

                      <label
                        htmlFor={`question${index}-answer${answerIndex}`}
                        style={{
                          color: hasChecked
                            ? isCorrect
                              ? "green"
                              : isSelected
                                ? "red"
                                : "black"
                            : "black",
                        }}
                      >
                        {decode(answer)}
                      </label>
                    </div>
                  );
                })}
              </div>
            );
          })}

          {selectedAnswers.length > 0 && (
            <p>
              {` You scored 
          ${
            selectedAnswers.filter(
              (answer, index) => answer === questions[index].correct_answer,
            ).length
          }
          / ${questions.length} correct answers`}
            </p>
          )}

          <button>Check Answers</button>
          <button type="button" onClick={newGame}>
            New Game
          </button>
          <button type="button" onClick={startGame}>
            Back to Menu
          </button>
        </form>
      )}
    </div>
  );
}
