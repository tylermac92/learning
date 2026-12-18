// Quiz: <div class="quiz"><div class="q"><p>Question</p><button data-correct>…</button><button>…</button><div class="why">…</div></div>…<p class="score"></p></div>
// First click locks the answer; the correct one is always revealed.
document.querySelectorAll('.quiz').forEach(quiz => {
  const qs = quiz.querySelectorAll('.q'), score = quiz.querySelector('.score');
  let answered = 0, right = 0;
  qs.forEach(q => q.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
    q.querySelectorAll('button').forEach(x => { x.disabled = true; if (x.hasAttribute('data-correct')) x.classList.add('right'); });
    if (b.hasAttribute('data-correct')) right++; else b.classList.add('wrong');
    q.classList.add('done');
    if (++answered === qs.length && score) score.textContent = `${right} / ${qs.length}. Tell your teacher this score next session.`;
  })));
});
