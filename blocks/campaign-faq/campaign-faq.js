export default function decorate(block) {
  const questions = document.createDocumentFragment();
  [...block.children].forEach((row) => {
    const [question, ...answers] = row.children;
    if (!question?.textContent.trim() || !answers.some((cell) => cell.textContent.trim() || cell.querySelector('img'))) return;

    const details = document.createElement('details');
    const summary = document.createElement('summary');
    const label = question.childElementCount === 1 && question.firstElementChild.matches('p')
      ? question.firstElementChild : question;
    summary.append(...label.childNodes);
    details.append(summary, ...answers);
    questions.append(details);
  });
  block.replaceChildren(questions);
}
