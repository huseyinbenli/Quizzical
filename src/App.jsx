import { useState, useEffect } from "react";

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

  return <h1>LoL</h1>;
}
