// ============================================================
//  FILTER & SPIN LOGIC
// ============================================================

let selectedLevel = 'all';
let selectedDuration = 'all';

const durationMap = {
  short: ['short'],
  medium: ['medium'],
  long: ['long'],
  extended: ['extended']
};

function setupChips() {
  document.querySelectorAll('#level-chips .chip').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#level-chips .chip').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedLevel = btn.dataset.val;
      updateCount();
    });
  });

  document.querySelectorAll('#duration-chips .chip').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#duration-chips .chip').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedDuration = btn.dataset.val;
      updateCount();
    });
  });
}

function getFiltered() {
  return activities.filter(a => {
    const levelOk = selectedLevel === 'all' || a.levels.includes(selectedLevel);
    const durOk = selectedDuration === 'all' || a.durationKey === selectedDuration;
    return levelOk && durOk;
  });
}

function updateCount() {
  document.getElementById('count-display').textContent = getFiltered().length;
}

function spinActivity() {
  const filtered = getFiltered();
  if (!filtered.length) {
    document.getElementById('result-area').style.display = 'block';
    document.getElementById('result-card').innerHTML = `<div class="no-result">😔 Нет активностей с такими параметрами. Попробуйте изменить фильтры.</div>`;
    return;
  }
  const pick = filtered[Math.floor(Math.random() * filtered.length)];
  renderActivity(pick);
}

function renderActivity(a) {
  const levelLabels = { beginner: 'Beginner A1-A2', intermediate: 'Intermediate B1-B2', advanced: 'Advanced C1-C2' };
  const levelsStr = a.levels.map(l => levelLabels[l] || l).join(' + ');

  let stepsHtml = '';
  if (a.procedure && a.procedure.length) {
    stepsHtml = `
      <div class="section-heading">Ход урока</div>
      <ol class="step-list">
        ${a.procedure.map(s => `<li>${s}</li>`).join('')}
      </ol>`;
  }

  let examplesHtml = '';
  if (a.examples && a.examples.length) {
    examplesHtml = `
      <div class="section-heading">Примеры</div>
      <div class="examples-box">
        ${a.examples.map(e => `<p>"${e}"</p>`).join('')}
      </div>`;
  }

  let possHtml = '';
  if (a.possibilities) {
    possHtml = `
      <div class="result-divider"></div>
      <div class="section-heading">Вариации и продолжение</div>
      <div class="result-body"><p>${a.possibilities}</p></div>`;
  }

  const tagsHtml = a.tags ? `<div class="tag-list">${a.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>` : '';

  document.getElementById('result-card').innerHTML = `
    <div class="result-meta">
      <span class="badge badge-level">${levelsStr}</span>
      <span class="badge badge-duration">⏱ ${a.durationLabel}</span>
      <span class="badge badge-chapter">${a.chapter}</span>
    </div>
    <h2 class="result-title">${a.title}</h2>
    <p class="result-tagline">${a.tagline}</p>
    <div class="result-divider"></div>
    <div class="section-heading">Цель активности</div>
    <div class="result-body"><p>${a.purpose}</p></div>
    ${stepsHtml}
    ${examplesHtml}
    ${possHtml}
    ${tagsHtml}
    <br>
    <button class="again-btn" onclick="spinActivity()">
      🎲 Ещё одна активность
    </button>
  `;

  document.getElementById('result-area').style.display = 'block';
  document.getElementById('result-area').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Init
setupChips();
updateCount();
