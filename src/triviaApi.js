export async function fetchQuestions({ options }) {
  const response = await fetch(
    `https://opentdb.com/api.php?amount=5&category=${options.category}&difficulty=${options.difficulty}&type=multiple`,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch data");
  }

  const data = await response.json();

  return data.results.map((question) => ({
    ...question,
    answers: [...question.incorrect_answers, question.correct_answer].sort(
      () => Math.random() - 0.5,
    ),
  }));
}
