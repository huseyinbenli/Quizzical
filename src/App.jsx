import { useState, useEffect } from "react";

export default function App() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  console.log(questions);

  useEffect(() => {
    async function fetchQuestions() {
      try {
        const response = await fetch(
          "https://opentdb.com/api.php?amount=5&category=9&difficulty=medium&type=multiple",
        );

        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }

        const data = await response.json();
        setQuestions(data.results);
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
