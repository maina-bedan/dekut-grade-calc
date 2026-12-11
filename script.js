const UNIT_COUNT = 6;
const MAX_CAT = 30;
const MAX_EXAM = 70;

const unitsListEl = document.getElementById("units-list");
const overallAvgEl = document.getElementById("overall-average");
const overallGradeEl = document.getElementById("overall-grade");
const errorBannerEl = document.getElementById("error-banner");
const sampleBtn = document.getElementById("sample-btn");
const resetBtn = document.getElementById("reset-btn");

function getGrade(score) {
  if (score >= 70) return "A";
  if (score >= 60) return "B";
  if (score >= 50) return "C";
  if (score >= 40) return "D";
  return "E";
}

function buildRows() {
  for (let i = 1; i <= UNIT_COUNT; i++) {
    const row = document.createElement("div");
    row.className = "unit-row";
    row.dataset.index = String(i);

    row.innerHTML = `
      <div class="field">
        <label for="unit-name-${i}">Unit ${i} Name</label>
        <input id="unit-name-${i}" type="text" placeholder="e.g. Unit ${i}" />
      </div>
      <div class="marks-grid">
        <div class="field">
          <label for="cat-${i}">CAT (0–30)</label>
          <input id="cat-${i}" type="number" min="0" max="30" step="0.5" placeholder="0–30" />
        </div>
        <div class="field">
          <label for="exam-${i}">Exam (0–70)</label>
          <input id="exam-${i}" type="number" min="0" max="70" step="0.5" placeholder="0–70" />
        </div>
      </div>
      <div class="result-box">
        <span>Total: <strong class="unit-total">--</strong></span>
        <span class="grade-badge unit-grade">--</span>
      </div>
    `;

    unitsListEl.appendChild(row);
  }

  unitsListEl.addEventListener("input", calculateAll);
}

function parseMark(inputEl, maxVal) {
  const raw = inputEl.value.trim();
  if (raw === "") {
    inputEl.classList.remove("invalid");
    return { value: null, error: null };
  }

  const num = Number(raw);
  if (Number.isNaN(num) || num < 0 || num > maxVal) {
    inputEl.classList.add("invalid");
    return { value: null, error: `Enter a value between 0 and ${maxVal}.` };
  }

  inputEl.classList.remove("invalid");
  return { value: num, error: null };
}

function calculateAll() {
  const rows = unitsListEl.querySelectorAll(".unit-row");
  const completedTotals = [];
  const errors = [];

  rows.forEach((row, idx) => {
    const n = idx + 1;
    const catInput = document.getElementById(`cat-${n}`);
    const examInput = document.getElementById(`exam-${n}`);
    const totalEl = row.querySelector(".unit-total");
    const gradeEl = row.querySelector(".unit-grade");

    const catRes = parseMark(catInput, MAX_CAT);
    const examRes = parseMark(examInput, MAX_EXAM);

    if (catRes.error) errors.push(`Unit ${n} CAT: ${catRes.error}`);
    if (examRes.error) errors.push(`Unit ${n} Exam: ${examRes.error}`);

    if (!catRes.error && !examRes.error && catRes.value !== null && examRes.value !== null) {
      const total = Number((catRes.value + examRes.value).toFixed(2));
      totalEl.textContent = `${total}%`;
      gradeEl.textContent = getGrade(total);
      completedTotals.push(total);
    } else {
      totalEl.textContent = "--";
      gradeEl.textContent = "--";
    }
  });

  if (errors.length > 0) {
    errorBannerEl.textContent = errors[0];
    errorBannerEl.classList.remove("hidden");
  } else {
    errorBannerEl.textContent = "";
    errorBannerEl.classList.add("hidden");
  }

  if (completedTotals.length > 0) {
    const sum = completedTotals.reduce((acc, val) => acc + val, 0);
    const avg = Number((sum / completedTotals.length).toFixed(2));
    overallAvgEl.textContent = `${avg}%`;
    overallGradeEl.textContent = getGrade(avg);
  } else {
    overallAvgEl.textContent = "--";
    overallGradeEl.textContent = "--";
  }
}

function loadSample() {
  const samples = [
    { name: "Data Structures", cat: 24, exam: 48 },
    { name: "Discrete Math", cat: 20, exam: 44 },
    { name: "Operating Systems", cat: 18, exam: 39 },
    { name: "Database Systems", cat: 26, exam: 52 }
  ];

  resetAll();

  samples.forEach((item, i) => {
    const n = i + 1;
    document.getElementById(`unit-name-${n}`).value = item.name;
    document.getElementById(`cat-${n}`).value = item.cat;
    document.getElementById(`exam-${n}`).value = item.exam;
  });

  calculateAll();
}

function resetAll() {
  for (let i = 1; i <= UNIT_COUNT; i++) {
    document.getElementById(`unit-name-${i}`).value = "";
    document.getElementById(`cat-${i}`).value = "";
    document.getElementById(`exam-${i}`).value = "";
  }
  calculateAll();
}

sampleBtn.addEventListener("click", loadSample);
resetBtn.addEventListener("click", resetAll);

buildRows();
calculateAll();
