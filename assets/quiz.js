// Quiz component. Markup:
// <div class="quiz" data-answer="2"><p class="q">Question</p>
//   <button>A</button><button>B</button>...<p class="why">Explanation</p></div>
// data-answer is the 0-based index of the right button. Options are shuffled on load
// so their order gives no clue. Add <p class="quiz-score"></p> anywhere for a running score.
document.addEventListener("DOMContentLoaded", () => {
  const quizzes = [...document.querySelectorAll(".quiz")];
  const score = document.querySelector(".quiz-score");
  let right = 0, done = 0;
  const report = () => score && (score.textContent = `${right} of ${done} answered correctly (${quizzes.length} questions).`);
  quizzes.forEach((quiz) => {
    const buttons = [...quiz.querySelectorAll("button")];
    const correct = buttons[Number(quiz.dataset.answer)];
    const why = quiz.querySelector(".why");
    buttons.sort(() => Math.random() - 0.5).forEach((b) => quiz.insertBefore(b, why));
    buttons.forEach((b) => b.addEventListener("click", () => {
      buttons.forEach((x) => (x.disabled = true));
      correct.classList.add("right");
      if (b !== correct) b.classList.add("wrong"); else right++;
      done++;
      quiz.classList.add("answered");
      report();
    }));
  });
  report();
});
