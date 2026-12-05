const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.card');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    cards.forEach((card) => {
      const categories = card.dataset.category;
      if (filter === 'all' || categories.includes(filter)) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

function selectDirection(directionName) {
  const select = document.getElementById('directionSelect');
  select.value = directionName;
  document.getElementById('trial').scrollIntoView({ behavior: 'smooth' });
}

const trialForm = document.getElementById('trialForm');
const formResult = document.getElementById('formResult');

trialForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('clientName').value.trim();
  const dir = document.getElementById('directionSelect').value;
  const age = document.getElementById('ageGroup').value;

  formResult.textContent = `Спасибо, ${name}! Заявка на пробную тренировку («${dir}», ${age}) сформирована.`;
  trialForm.reset();
});
