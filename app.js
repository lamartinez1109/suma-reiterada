// ============================================================
//  MULTIPLICACIÓN COMO SUMA REITERADA — app.js
//  Alumnos de 2° grado | Chromebook 16:9
// ============================================================

// ─── BANCO NIVEL 1 (6 de 10 al azar) ────────────────────────
const PROBLEMS_L1 = [
  {
    group: 2, count: 3,
    emoji: "🚲",
    question: (n) => `Tengo <strong>${n} bicicletas</strong>.<br>¿Cuántas <strong>ruedas</strong> hay en total?`,
    icon: "🚲", thing: "ruedas"
  },
  {
    group: 4, count: 2,
    emoji: "🐕",
    question: (n) => `Hay <strong>${n} perros</strong> en el parque.<br>¿Cuántas <strong>patas</strong> hay en total?`,
    icon: "🐕", thing: "patas"
  },
  {
    group: 3, count: 4,
    emoji: "🌸",
    question: (n) => `Tengo <strong>${n} flores</strong>.<br>Cada una tiene <strong>3 pétalos</strong>.<br>¿Cuántos pétalos hay en total?`,
    icon: "🌸", thing: "pétalos"
  },
  {
    group: 6, count: 3,
    emoji: "🐛",
    question: (n) => `Veo <strong>${n} orugas</strong>.<br>Cada una tiene <strong>6 patas</strong>.<br>¿Cuántas patas en total?`,
    icon: "🐛", thing: "patas"
  },
  {
    group: 2, count: 5,
    emoji: "👟",
    question: (n) => `Hay <strong>${n} pares</strong> de zapatillas.<br>¿Cuántas zapatillas hay en total?`,
    icon: "👟", thing: "zapatillas"
  },
  {
    group: 5, count: 3,
    emoji: "⭐",
    question: (n) => `Dibujé <strong>${n} estrellas</strong>.<br>Cada estrella tiene <strong>5 puntas</strong>.<br>¿Cuántas puntas en total?`,
    icon: "⭐", thing: "puntas"
  },
  {
    group: 3, count: 5,
    emoji: "🎨",
    question: (n) => `Tengo <strong>${n} cajas de pinturas</strong>.<br>Cada caja tiene <strong>3 colores</strong>.<br>¿Cuántos colores en total?`,
    icon: "🎨", thing: "colores"
  },
  {
    group: 4, count: 4,
    emoji: "🍕",
    question: (n) => `Hay <strong>${n} pizzas</strong>.<br>Cada pizza tiene <strong>4 porciones</strong>.<br>¿Cuántas porciones en total?`,
    icon: "🍕", thing: "porciones"
  },
  {
    group: 2, count: 4,
    emoji: "🐣",
    question: (n) => `Veo <strong>${n} nidos</strong>.<br>Cada nido tiene <strong>2 huevitos</strong>.<br>¿Cuántos huevitos en total?`,
    icon: "🐣", thing: "huevitos"
  },
  {
    group: 3, count: 3,
    emoji: "🍦",
    question: (n) => `Hay <strong>${n} cucuruchos</strong>.<br>Cada uno tiene <strong>3 bolitas</strong>.<br>¿Cuántas bolitas en total?`,
    icon: "🍦", thing: "bolitas"
  }
];

// ─── BANCO NIVEL 2 (los 10 completos, orden aleatorio) ───────
// count entre 2 y 9 para que quepan en la grilla de 10 casilleros.
// Los casilleros sobrantes (10 - count) quedan vacíos y bloqueados.
const PROBLEMS_L2 = [
  {
    group: 3, count: 6,
    emoji: "🐟",
    question: (n) => `Hay <strong>${n} peceras</strong>.<br>Cada pecera tiene <strong>3 peces</strong>.<br>¿Cuántos peces en total?`,
    icon: "🐟", thing: "peces"
  },
  {
    group: 7, count: 4,
    emoji: "🌈",
    question: (n) => `Dibujé <strong>${n} arcoíris</strong>.<br>Cada uno tiene <strong>7 colores</strong>.<br>¿Cuántos colores en total?`,
    icon: "🌈", thing: "colores"
  },
  {
    group: 5, count: 8,
    emoji: "🖐️",
    question: (n) => `<strong>${n} manos</strong> se saludan.<br>Cada mano tiene <strong>5 dedos</strong>.<br>¿Cuántos dedos en total?`,
    icon: "🖐️", thing: "dedos"
  },
  {
    group: 4, count: 7,
    emoji: "🚗",
    question: (n) => `Hay <strong>${n} autos</strong> en el estacionamiento.<br>¿Cuántas <strong>ruedas</strong> hay en total?`,
    icon: "🚗", thing: "ruedas"
  },
  {
    group: 6, count: 5,
    emoji: "🐝",
    question: (n) => `Veo <strong>${n} colmenas</strong>.<br>Cada colmena tiene <strong>6 abejas</strong>.<br>¿Cuántas abejas en total?`,
    icon: "🐝", thing: "abejas"
  },
  {
    group: 8, count: 3,
    emoji: "🕷️",
    question: (n) => `Hay <strong>${n} arañas</strong>.<br>Cada araña tiene <strong>8 patas</strong>.<br>¿Cuántas patas en total?`,
    icon: "🕷️", thing: "patas"
  },
  {
    group: 2, count: 9,
    emoji: "🧦",
    question: (n) => `Tengo <strong>${n} pares de medias</strong>.<br>¿Cuántas medias hay en total?`,
    icon: "🧦", thing: "medias"
  },
  {
    group: 9, count: 2,
    emoji: "🍇",
    question: (n) => `Hay <strong>${n} racimos de uvas</strong>.<br>Cada racimo tiene <strong>9 uvas</strong>.<br>¿Cuántas uvas en total?`,
    icon: "🍇", thing: "uvas"
  },
  {
    group: 6, count: 7,
    emoji: "🎲",
    question: (n) => `Tiro <strong>${n} dados</strong>.<br>Cada dado tiene <strong>6 caras</strong>.<br>¿Cuántas caras en total?`,
    icon: "🎲", thing: "caras"
  },
  {
    group: 5, count: 6,
    emoji: "🌻",
    question: (n) => `Hay <strong>${n} girasoles</strong>.<br>Cada uno tiene <strong>5 hojas</strong>.<br>¿Cuántas hojas en total?`,
    icon: "🌻", thing: "hojas"
  }
];

// Total de casilleros fijos para Nivel 2
const GRID_SIZE = 10;

// ─── ESTADO ──────────────────────────────────────────────────
let state = {
  level: 1,
  questions: [],
  currentIdx: 0,
  score: 0,
  attempts: 0,
  answered: false
};

// ─── SELECCIÓN DE NIVEL ──────────────────────────────────────
function selectLevel(lv) {
  state.level = lv;
  document.getElementById("card-lv1").classList.toggle("selected", lv === 1);
  document.getElementById("card-lv2").classList.toggle("selected", lv === 2);
}

// ─── INICIO ──────────────────────────────────────────────────
function startGame() {
  if (state.level === 1) {
    state.questions = shuffle([...PROBLEMS_L1]).slice(0, 6);
  } else {
    state.questions = shuffle([...PROBLEMS_L2]);   // los 10
  }
  state.currentIdx = 0;
  state.score = 0;
  state.attempts = 0;
  state.answered = false;

  updateScore();
  showScreen("screen-game");
  loadQuestion();
}

function restartGame() {
  startGame();
}

function goToMenu() {
  showScreen("screen-welcome");
}

// ─── CARGAR PREGUNTA ─────────────────────────────────────────
function loadQuestion() {
  const p = currentProblem();
  state.attempts = 0;
  state.answered = false;

  // Barra de progreso
  const pct = (state.currentIdx / state.questions.length) * 100;
  document.getElementById("progress-bar").style.width = pct + "%";

  // Badge
  const lvLabel = state.level === 2 ? "🚀 Nivel 2" : "🌱 Nivel 1";
  document.getElementById("level-badge").textContent =
    `${lvLabel} · ${state.currentIdx + 1}/${state.questions.length}`;

  // Enunciado
  document.getElementById("question-bubble").innerHTML =
    `<span class="q-icon">${p.icon}</span>` + p.question(p.count);

  // Dibujos
  renderDrawing(p);

  // Inputs
  if (state.level === 2) {
    renderAdditionGrid(p);
  } else {
    renderAdditionInputs(p);
  }
  renderMultInputs(p);

  hideFeedback();
  document.getElementById("btn-next").classList.add("hidden");
  document.getElementById("btn-check").classList.remove("hidden");
}

// ─── DIBUJOS ─────────────────────────────────────────────────
function renderDrawing(p) {
  const area = document.getElementById("drawing-area");
  area.innerHTML = `<div class="drawing-title">¡Mira los grupos!</div>`;

  const container = document.createElement("div");
  // En nivel 2 con muchos grupos, usamos clase compacta
  const compact = state.level === 2 && p.count >= 5;
  container.className = "groups-container" + (compact ? " groups-compact" : "");

  const maxEmojisPerGroup = compact ? Math.min(p.group, 4) : p.group;

  for (let g = 0; g < p.count; g++) {
    if (g > 0) {
      const sep = document.createElement("div");
      sep.className = "group-sep";
      sep.textContent = "+";
      container.appendChild(sep);
    }

    const box = document.createElement("div");
    box.className = "group-box";
    box.style.animationDelay = (g * 0.06) + "s";

    const lbl = document.createElement("div");
    lbl.className = "group-label";
    lbl.textContent = "Grupo " + (g + 1);
    box.appendChild(lbl);

    for (let i = 0; i < maxEmojisPerGroup; i++) {
      const em = document.createElement("span");
      em.className = "item-emoji";
      em.textContent = p.emoji;
      em.style.animationDelay = (g * 0.06 + i * 0.04) + "s";
      box.appendChild(em);
    }

    // Si recortamos, mostrar indicador
    if (maxEmojisPerGroup < p.group) {
      const more = document.createElement("span");
      more.className = "item-emoji more-indicator";
      more.textContent = `+${p.group - maxEmojisPerGroup}`;
      box.appendChild(more);
    }

    const countLbl = document.createElement("div");
    countLbl.className = "group-count-label";
    countLbl.textContent = p.group + " " + p.thing;
    box.appendChild(countLbl);

    container.appendChild(box);
  }

  area.appendChild(container);
}

// ─── INPUTS SUMA — NIVEL 1 (dinámico, con precompletado alternado) ───
function renderAdditionInputs(p) {
  const container = document.getElementById("addition-inputs");
  container.innerHTML = "";
  container.className = "addition-inputs";

  const prefillGroups = (p.count <= 3);

  for (let g = 0; g < p.count; g++) {
    if (g > 0) {
      const op = document.createElement("span");
      op.className = "eq-op";
      op.textContent = "+";
      container.appendChild(op);
    }

    const inp = document.createElement("input");
    inp.type = "number";
    inp.min = 1; inp.max = 20;
    inp.className = "eq-input";
    inp.id = "add-g" + g;
    inp.placeholder = "?";

    if (prefillGroups && g % 2 === 0) {
      inp.value = p.group;
      inp.classList.add("prefilled");
      inp.readOnly = true;
    }
    container.appendChild(inp);
  }

  const eq = document.createElement("span");
  eq.className = "eq-op";
  eq.textContent = "=";
  container.appendChild(eq);

  const res = document.createElement("input");
  res.type = "number";
  res.min = 1; res.max = 200;
  res.className = "eq-input eq-input-result";
  res.id = "add-result";
  res.placeholder = "?";
  container.appendChild(res);
}

// ─── INPUTS SUMA — NIVEL 2 (grilla fija de 10, todos activos) ──
// Los 10 casilleros están siempre habilitados.
// El alumno decide cuántos llenar; la validación comprueba que
// usó exactamente `count` casilleros con el valor correcto
// y que los restantes quedaron vacíos.
function renderAdditionGrid(p) {
  const container = document.getElementById("addition-inputs");
  container.innerHTML = "";
  container.className = "addition-inputs addition-grid";

  // Instrucción neutra: no revela cuántos sumandos hay
  const hint = document.createElement("div");
  hint.className = "grid-hint";
  hint.innerHTML = `Usá los casilleros que necesites y dejá vacíos los demás ✏️`;
  container.appendChild(hint);

  // Grilla de 10 casilleros, todos activos
  const grid = document.createElement("div");
  grid.className = "grid-row";

  for (let i = 0; i < GRID_SIZE; i++) {
    if (i > 0) {
      const op = document.createElement("span");
      op.className = "eq-op";
      op.textContent = "+";
      grid.appendChild(op);
    }

    const inp = document.createElement("input");
    inp.type = "number";
    inp.min = 1; inp.max = 20;
    inp.className = "eq-input";
    inp.id = "add-g" + i;
    inp.placeholder = "?";
    grid.appendChild(inp);
  }

  container.appendChild(grid);

  // "= resultado"
  const eqRow = document.createElement("div");
  eqRow.className = "grid-result-row";
  eqRow.innerHTML = `<span class="eq-op">=</span>`;
  const res = document.createElement("input");
  res.type = "number";
  res.min = 1; res.max = 200;
  res.className = "eq-input eq-input-result";
  res.id = "add-result";
  res.placeholder = "?";
  eqRow.appendChild(res);
  container.appendChild(eqRow);
}

// ─── INPUTS MULTIPLICACIÓN ───────────────────────────────────
function renderMultInputs(p) {
  const ma = document.getElementById("mult-a");
  ma.value = p.group;
  ma.classList.add("prefilled");
  ma.readOnly = true;

  const mb = document.getElementById("mult-b");
  mb.value = "";
  mb.classList.remove("prefilled", "correct", "wrong");
  mb.placeholder = "?";
  mb.readOnly = false;

  const mr = document.getElementById("mult-result");
  mr.value = "";
  mr.classList.remove("prefilled", "correct", "wrong");
  mr.placeholder = "?";
}

// ─── VERIFICAR ───────────────────────────────────────────────
function checkAnswer() {
  if (state.answered) return;

  const p = currentProblem();
  const correctResult = p.group * p.count;
  let allCorrect = true;
  let errors = [];

  // --- Suma reiterada ---
  if (state.level === 2) {
    // Nivel 2: leer los 10 casilleros.
    // Regla: exactamente `count` casilleros deben tener el valor `group`,
    // los restantes deben estar vacíos. El orden debe ser: primero los
    // llenos, luego los vacíos (suma reiterada se escribe de corrido).
    const values = [];
    for (let i = 0; i < GRID_SIZE; i++) {
      const inp = document.getElementById("add-g" + i);
      values.push(inp ? inp.value.trim() : "");
    }

    // Detectar cuántos casilleros completó el alumno y su patrón
    const filled = values.filter(v => v !== "").length;
    const empty  = values.filter(v => v === "").length;

    // Los llenos deben estar todos al principio (contiguos desde el 0)
    // y todos valer `group`; los vacíos al final.
    let formatOk = true;
    let seenEmpty = false;
    for (let i = 0; i < GRID_SIZE; i++) {
      const inp = document.getElementById("add-g" + i);
      const v = values[i];
      if (v === "") {
        seenEmpty = true;
        inp.classList.remove("correct", "wrong");
      } else {
        if (seenEmpty) { formatOk = false; } // lleno después de vacío
        const num = parseInt(v);
        if (num === p.group) {
          inp.classList.add("correct"); inp.classList.remove("wrong");
        } else {
          inp.classList.add("wrong"); inp.classList.remove("correct");
          formatOk = false;
        }
      }
    }

    if (!formatOk || filled !== p.count) {
      allCorrect = false;
      if (filled !== p.count) errors.push("cantidad_sumandos");
      else errors.push("valor_sumando");
    }

  } else {
    // Nivel 1: validación original (dinámica, solo `count` inputs)
    for (let g = 0; g < p.count; g++) {
      const inp = document.getElementById("add-g" + g);
      if (!inp || inp.classList.contains("prefilled")) continue;
      const val = parseInt(inp.value);
      if (isNaN(val) || val !== p.group) {
        inp.classList.add("wrong"); inp.classList.remove("correct");
        allCorrect = false; errors.push("suma");
      } else {
        inp.classList.add("correct"); inp.classList.remove("wrong");
      }
    }
  }

  const addRes = document.getElementById("add-result");
  const addResVal = parseInt(addRes.value);
  if (isNaN(addResVal) || addResVal !== correctResult) {
    addRes.classList.add("wrong"); addRes.classList.remove("correct");
    allCorrect = false; errors.push("suma_resultado");
  } else {
    addRes.classList.add("correct"); addRes.classList.remove("wrong");
  }

  // --- Multiplicación ---
  const multB = document.getElementById("mult-b");
  const multR = document.getElementById("mult-result");
  const bVal = parseInt(multB.value);
  const rVal = parseInt(multR.value);

  if (isNaN(bVal) || bVal !== p.count) {
    multB.classList.add("wrong"); multB.classList.remove("correct");
    allCorrect = false; errors.push("mult_b");
  } else {
    multB.classList.add("correct"); multB.classList.remove("wrong");
  }

  if (isNaN(rVal) || rVal !== correctResult) {
    multR.classList.add("wrong"); multR.classList.remove("correct");
    allCorrect = false; errors.push("mult_resultado");
  } else {
    multR.classList.add("correct"); multR.classList.remove("wrong");
  }

  state.attempts++;

  if (allCorrect) {
    onCorrect();
  } else {
    onWrong(p, errors);
  }
}

// ─── CORRECTO ────────────────────────────────────────────────
function onCorrect() {
  state.answered = true;
  const p = currentProblem();
  const correctResult = p.group * p.count;
  const stars = state.attempts === 1 ? 3 : state.attempts === 2 ? 2 : 1;
  state.score += stars;
  updateScore();

  const starsStr = "⭐".repeat(stars);
  showFeedback("ok",
    `🎉 ¡Excelente! ${starsStr}<br>` +
    Array(p.count).fill(p.group).join(" + ") +
    ` = <strong>${p.group} × ${p.count} = ${correctResult}</strong>`
  );

  document.getElementById("drawing-area").classList.add("celebrate");
  setTimeout(() => document.getElementById("drawing-area").classList.remove("celebrate"), 600);

  document.getElementById("btn-check").classList.add("hidden");
  document.getElementById("btn-next").classList.remove("hidden");
}

// ─── INCORRECTO ──────────────────────────────────────────────
function onWrong(p, errors) {
  if (state.attempts >= 2) {
    const additionStr = Array(p.count).fill(p.group).join(" + ");
    const result = p.group * p.count;
    showFeedback("hint",
      `💡 <strong>Pista:</strong> Tenemos ${p.count} grupos con ${p.group} en cada uno.<br>` +
      `${additionStr} = <strong>${p.group} × ${p.count} = ${result}</strong>`
    );
  } else {
    let hintMsg = "";
    if (errors.includes("cantidad_sumandos")) {
      hintMsg = `🤔 Fijate cuántos grupos hay en el dibujo y usá esa cantidad de casilleros.`;
    } else if (errors.includes("valor_sumando")) {
      hintMsg = `🤔 Revisá el número en cada casillero: ¿cuánto hay en cada grupo?`;
    } else if (errors.includes("suma")) {
      hintMsg = `🤔 Recordá: cada grupo tiene <strong>${p.group}</strong>.`;
    } else {
      hintMsg = `🤔 Revisá el resultado final.`;
    }
    showFeedback("err", "¡Casi! Inténtalo de nuevo. " + hintMsg);
  }
}

// ─── SIGUIENTE ───────────────────────────────────────────────
function nextQuestion() {
  state.currentIdx++;
  if (state.currentIdx >= state.questions.length) {
    endGame();
  } else {
    loadQuestion();
  }
}

// ─── FIN ─────────────────────────────────────────────────────
function endGame() {
  const total = state.questions.length * 3;
  const pct = state.score / total;

  let emoji, title, msg;
  if (pct >= .9) {
    emoji = "🏆"; title = "¡Eres una superestrella!";
    msg = `¡Completaste el Nivel ${state.level} con ${state.score} puntos! ¡Increíble!`;
  } else if (pct >= .65) {
    emoji = "🎉"; title = "¡Muy bien!";
    msg = `Lograste ${state.score} puntos en el Nivel ${state.level}. ¡Cada vez mejoras más!`;
  } else {
    emoji = "💪"; title = "¡Buen esfuerzo!";
    msg = `Obtuviste ${state.score} puntos. ¡Podés volver a intentarlo!`;
  }

  const starsCount = Math.round(pct * 5);
  document.getElementById("end-emoji").textContent = emoji;
  document.getElementById("end-title").textContent = title;
  document.getElementById("end-msg").textContent = msg;
  document.getElementById("end-stars").textContent =
    "⭐".repeat(starsCount) + "☆".repeat(5 - starsCount);

  document.getElementById("progress-bar").style.width = "100%";
  showScreen("screen-end");
}

// ─── HELPERS ─────────────────────────────────────────────────
function currentProblem() { return state.questions[state.currentIdx]; }

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function showFeedback(type, html) {
  const box = document.getElementById("feedback-box");
  box.className = "feedback-box show " + type;
  const iconMap = { ok: "✅", err: "❌", hint: "💡" };
  box.innerHTML = `<span class="feedback-icon">${iconMap[type]}</span><span>${html}</span>`;
}

function hideFeedback() {
  const box = document.getElementById("feedback-box");
  box.className = "feedback-box";
  box.innerHTML = "";
}

function updateScore() {
  document.getElementById("score").textContent = state.score;
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    if (!document.getElementById("btn-check").classList.contains("hidden")) checkAnswer();
    else if (!document.getElementById("btn-next").classList.contains("hidden")) nextQuestion();
  }
});
