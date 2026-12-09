(function () {
  const STORAGE_KEY = "masterclass_excel_cg_progress_v2";
  let completedIds = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  let currentLessonId = 1;
  let currentStage = "course"; // "course" | "eval"
  let gridState = [];
  let formulaMap = {};
  let selectedCell = { r: 1, c: 1 };

  // Éléments DOM principaux
  const sidebar = document.getElementById("sidebar");
  const toggleSidebarBtn = document.getElementById("toggleSidebarBtn");
  const lessonSearch = document.getElementById("lessonSearch");
  const courseNav = document.getElementById("courseNav");

  const lessonBreadcrumb = document.getElementById("lessonBreadcrumb");
  const lessonTitle = document.getElementById("lessonTitle");
  const lessonTags = document.getElementById("lessonTags");
  const lessonTheory = document.getElementById("lessonTheory");
  const markCompleteBtn = document.getElementById("markCompleteBtn");

  // Étapes pleine largeur
  const stepCourseBtn = document.getElementById("stepCourseBtn");
  const stepEvalBtn = document.getElementById("stepEvalBtn");
  const stepEvalLabel = document.getElementById("stepEvalLabel");
  const courseStage = document.getElementById("courseStage");
  const quizStage = document.getElementById("quizStage");
  const practiceStage = document.getElementById("practiceStage");
  const goToStep2Btn = document.getElementById("goToStep2Btn");
  const nextStageHint = document.getElementById("nextStageHint");

  // Audio (Web Speech API - synthèse vocale française)
  const audioPlayPauseBtn = document.getElementById("audioPlayPauseBtn");
  const audioStopBtn = document.getElementById("audioStopBtn");
  const audioStatus = document.getElementById("audioStatus");
  const audioRateSelect = document.getElementById("audioRateSelect");
  let isSpeaking = false;
  let isPaused = false;

  // Quiz
  const quizBadgeCount = document.getElementById("quizBadgeCount");
  const quizHeading = document.getElementById("quizHeading");
  const quizQuestionsContainer = document.getElementById("quizQuestionsContainer");
  const submitQuizBtn = document.getElementById("submitQuizBtn");
  const retryQuizBtn = document.getElementById("retryQuizBtn");
  const quizResultBox = document.getElementById("quizResultBox");
  const quizWhatsappBox = document.getElementById("quizWhatsappBox");

  // Pratique
  const exerciseInstructions = document.getElementById("exerciseInstructions");
  const solutionContainer = document.getElementById("solutionContainer");
  const excelGrid = document.getElementById("excelGrid");
  const activeCellRef = document.getElementById("activeCellRef");
  const formulaInput = document.getElementById("formulaInput");
  const applyFormulaBtn = document.getElementById("applyFormulaBtn");
  const checkAnswerBtn = document.getElementById("checkAnswerBtn");
  const checkFeedback = document.getElementById("checkFeedback");
  const copyForExcelBtn = document.getElementById("copyForExcelBtn");
  const resetGridBtn = document.getElementById("resetGridBtn");

  // Progression & Navigation
  const progressLabel = document.getElementById("progressLabel");
  const progressPercent = document.getElementById("progressPercent");
  const progressFill = document.getElementById("progressFill");
  const prevLessonBtn = document.getElementById("prevLessonBtn");
  const nextLessonBtn = document.getElementById("nextLessonBtn");
  const toastEl = document.getElementById("toast");

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  /* ==================== GESTION AUDIO DU COURS ==================== */
  function stopAudio() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    isSpeaking = false;
    isPaused = false;
    audioPlayPauseBtn.textContent = "▶ Écouter le cours";
    audioStopBtn.disabled = true;
    audioStatus.textContent = "Appuie sur Écouter pour entendre la lecture vocale de cette leçon";
  }

  function getLessonPlainTextForAudio() {
    const title = lessonTitle.textContent;
    const temp = document.createElement("div");
    temp.innerHTML = lessonTheory.innerHTML;
    // Nettoyer les symboles techniques pour une lecture fluide
    const cleanText = temp.textContent
      .replace(/\|/g, ", ")
      .replace(/\s+/g, " ")
      .trim();
    return `${title}. ${cleanText}`;
  }

  function toggleAudio() {
    if (!("speechSynthesis" in window)) {
      showToast("La lecture vocale n'est pas prise en charge sur ce navigateur.");
      return;
    }

    if (isSpeaking && !isPaused) {
      window.speechSynthesis.pause();
      isPaused = true;
      audioPlayPauseBtn.textContent = "▶ Reprendre";
      audioStatus.textContent = "Lecture en pause";
      return;
    }

    if (isSpeaking && isPaused) {
      window.speechSynthesis.resume();
      isPaused = false;
      audioPlayPauseBtn.textContent = "⏸ Pause";
      audioStatus.textContent = "Lecture audio en cours...";
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(getLessonPlainTextForAudio());
    utterance.lang = "fr-FR";
    utterance.rate = parseFloat(audioRateSelect.value) || 1;

    // Sélectionner une voix française si disponible
    const voices = window.speechSynthesis.getVoices();
    const frVoice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith("fr"));
    if (frVoice) utterance.voice = frVoice;

    utterance.onstart = () => {
      isSpeaking = true;
      isPaused = false;
      audioPlayPauseBtn.textContent = "⏸ Pause";
      audioStopBtn.disabled = false;
      audioStatus.textContent = "Lecture audio en cours...";
    };

    utterance.onend = () => {
      stopAudio();
      audioStatus.textContent = "Lecture terminée. Cliquez sur Suivant en bas pour continuer !";
    };

    utterance.onerror = () => {
      stopAudio();
    };

    window.speechSynthesis.speak(utterance);
  }

  audioPlayPauseBtn.addEventListener("click", toggleAudio);
  audioStopBtn.addEventListener("click", stopAudio);
  audioRateSelect.addEventListener("change", () => {
    if (isSpeaking) {
      stopAudio();
      toggleAudio();
    }
  });

  /* ==================== GESTION DES ÉTAPES (COURS -> QUIZ / PRATIQUE) ==================== */
  function setStage(stage) {
    currentStage = stage;
    const lesson = LESSONS.find(l => l.id === currentLessonId);

    stepCourseBtn.classList.toggle("active", stage === "course");
    stepEvalBtn.classList.toggle("active", stage === "eval");

    if (stage === "course") {
      courseStage.classList.remove("hidden");
      quizStage.classList.add("hidden");
      practiceStage.classList.add("hidden");
    } else {
      stopAudio();
      courseStage.classList.add("hidden");
      if (lesson.mode === "quiz") {
        quizStage.classList.remove("hidden");
        practiceStage.classList.add("hidden");
      } else {
        quizStage.classList.add("hidden");
        practiceStage.classList.remove("hidden");
      }
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  stepCourseBtn.addEventListener("click", () => setStage("course"));
  stepEvalBtn.addEventListener("click", () => setStage("eval"));
  goToStep2Btn.addEventListener("click", () => setStage("eval"));

  document.querySelectorAll(".btn-back-course").forEach(btn => {
    btn.addEventListener("click", () => setStage("course"));
  });

  /* ==================== QUIZ INTERACTIF (PARTIES I & II) ==================== */
  function renderQuiz(lesson) {
    const questions = lesson.quizzes || [];
    quizBadgeCount.textContent = `Quiz de validation (${questions.length} question${questions.length > 1 ? "s" : ""})`;
    quizHeading.textContent = `Quiz — ${lesson.title}`;
    quizResultBox.classList.add("hidden");
    quizResultBox.textContent = "";
    quizQuestionsContainer.innerHTML = "";

    questions.forEach((item, idx) => {
      const card = document.createElement("div");
      card.className = "quiz-card";
      card.id = `quiz-card-${idx}`;

      const optionsHtml = item.options
        .map(
          (opt, oIdx) => `
          <label class="quiz-option">
            <input type="radio" name="quiz_q_${idx}" value="${oIdx}" />
            <span>${opt}</span>
          </label>`
        )
        .join("");

      card.innerHTML = `
        <div class="quiz-q-title">${idx + 1}. ${item.q}</div>
        <div class="quiz-options">${optionsHtml}</div>
        <div class="quiz-explanation hidden" id="quiz-exp-${idx}"></div>
      `;
      quizQuestionsContainer.appendChild(card);
    });

    const waUrl = buildWhatsAppLink(lesson);
    quizWhatsappBox.innerHTML = `
      <h3>Besoin d'explications complémentaires ou du support complet ?</h3>
      <p>Tu peux échanger directement avec le formateur <strong>MasterClass</strong> sur WhatsApp pour poser tes questions sur ce chapitre.</p>
      <a class="wa-cta-btn" href="${waUrl}" target="_blank" rel="noopener">
        💬 Contacter le formateur sur WhatsApp (${DISPLAY_PHONE})
      </a>
    `;
  }

  submitQuizBtn.addEventListener("click", () => {
    const lesson = LESSONS.find(l => l.id === currentLessonId);
    const questions = lesson.quizzes || [];
    let score = 0;

    questions.forEach((item, idx) => {
      const card = document.getElementById(`quiz-card-${idx}`);
      const expEl = document.getElementById(`quiz-exp-${idx}`);
      const checked = document.querySelector(`input[name="quiz_q_${idx}"]:checked`);
      const chosen = checked ? parseInt(checked.value, 10) : -1;

      card.classList.remove("correct", "incorrect");
      expEl.classList.remove("hidden");

      if (chosen === item.answer) {
        score++;
        card.classList.add("correct");
        expEl.textContent = `✓ Exact ! ${item.explanation}`;
      } else {
        card.classList.add("incorrect");
        expEl.textContent = `✗ Bonne réponse : "${item.options[item.answer]}". ${item.explanation}`;
      }
    });

    const pct = Math.round((score / questions.length) * 100);
    quizResultBox.classList.remove("hidden", "pass");
    if (pct >= 70) {
      quizResultBox.classList.add("pass");
      quizResultBox.textContent = `Score : ${score} / ${questions.length} (${pct} %) — Bravo, chapitre validé ! Tu peux passer au chapitre suivant.`;
      if (!completedIds.includes(lesson.id)) {
        completedIds.push(lesson.id);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
        updateProgressUI();
        renderSidebar(lessonSearch.value);
        markCompleteBtn.textContent = "✓ Leçon terminée";
        markCompleteBtn.classList.add("done");
      }
    } else {
      quizResultBox.textContent = `Score : ${score} / ${questions.length} (${pct} %) — Relis ou réécoute le cours puis réessaie le quiz pour valider le chapitre.`;
    }
  });

  retryQuizBtn.addEventListener("click", () => {
    const lesson = LESSONS.find(l => l.id === currentLessonId);
    renderQuiz(lesson);
  });

  /* ==================== TABLEUR INTERACTIF (PARTIES III À VII) ==================== */
  function colIndexToLetter(idx) {
    let s = "";
    let n = idx + 1;
    while (n > 0) {
      const m = (n - 1) % 26;
      s = String.fromCharCode(65 + m) + s;
      n = Math.floor((n - 1) / 26);
    }
    return s;
  }

  function cellNameToCoords(ref) {
    const match = /^([A-Z]+)(\d+)$/i.exec(ref.trim());
    if (!match) return { r: 1, c: 0 };
    const letters = match[1].toUpperCase();
    const row = parseInt(match[2], 10) - 1;
    let col = 0;
    for (let i = 0; i < letters.length; i++) {
      col = col * 26 + (letters.charCodeAt(i) - 64);
    }
    return { r: row, c: col - 1 };
  }

  function coordsToCellName(r, c) {
    return `${colIndexToLetter(c)}${r + 1}`;
  }

  function expandRange(startRef, endRef) {
    const a = cellNameToCoords(startRef);
    const b = cellNameToCoords(endRef);
    const rMin = Math.min(a.r, b.r);
    const rMax = Math.max(a.r, b.r);
    const cMin = Math.min(a.c, b.c);
    const cMax = Math.max(a.c, b.c);
    const values = [];
    for (let r = rMin; r <= rMax; r++) {
      for (let c = cMin; c <= cMax; c++) {
        if (gridState[r] && gridState[r][c] !== undefined) {
          values.push(gridState[r][c]);
        }
      }
    }
    return values;
  }

  function splitArgs(argStr) {
    const args = [];
    let current = "";
    let depth = 0;
    let inQuotes = false;
    for (let i = 0; i < argStr.length; i++) {
      const ch = argStr[i];
      if (ch === '"') inQuotes = !inQuotes;
      if (!inQuotes) {
        if (ch === "(") depth++;
        else if (ch === ")") depth--;
        else if (ch === ";" && depth === 0) {
          args.push(current.trim());
          current = "";
          continue;
        }
      }
      current += ch;
    }
    if (current.trim() !== "") args.push(current.trim());
    return args;
  }

  function getCellRaw(ref) {
    const { r, c } = cellNameToCoords(ref);
    if (!gridState[r] || gridState[r][c] === undefined) return 0;
    return gridState[r][c];
  }

  function evaluateExcelFormula(rawInput, depth = 0) {
    if (depth > 15) return "#REF!";
    const str = String(rawInput).trim();
    if (!str.startsWith("=")) {
      if (str === "") return "";
      const num = Number(str.replace(/\s/g, "").replace(",", "."));
      return Number.isNaN(num) ? str : num;
    }
    let expr = str.slice(1).trim();

    try {
      const fnMatch = /^([A-ZÀ-Ÿ_.]+)\((.*)\)$/i.exec(expr);
      if (fnMatch) {
        const fn = fnMatch[1].toUpperCase();
        const args = splitArgs(fnMatch[2]);

        if (fn === "SOMME") {
          let sum = 0;
          args.forEach(a => {
            if (a.includes(":")) {
              const [s, e] = a.split(":");
              expandRange(s, e).forEach(v => { if (typeof v === "number") sum += v; });
            } else {
              const v = evaluateExcelFormula("=" + a, depth + 1);
              if (typeof v === "number") sum += v;
            }
          });
          return sum;
        }

        if (fn === "MOYENNE") {
          const nums = [];
          args.forEach(a => {
            if (a.includes(":")) {
              const [s, e] = a.split(":");
              expandRange(s, e).forEach(v => { if (typeof v === "number") nums.push(v); });
            } else {
              const v = evaluateExcelFormula("=" + a, depth + 1);
              if (typeof v === "number") nums.push(v);
            }
          });
          return nums.length ? nums.reduce((acc, x) => acc + x, 0) / nums.length : "#DIV/0!";
        }

        if (fn === "NBVAL") {
          let count = 0;
          args.forEach(a => {
            if (a.includes(":")) {
              const [s, e] = a.split(":");
              expandRange(s, e).forEach(v => { if (v !== "" && v !== null && v !== undefined) count++; });
            }
          });
          return count;
        }

        if (fn === "NB.SI" && args.length >= 2) {
          const [s, e] = args[0].split(":");
          const crit = args[1].replace(/^"|"$/g, "");
          return expandRange(s, e).filter(v => String(v) === crit).length;
        }

        if (fn === "SOMME.SI.ENS" && args.length >= 3) {
          const [sSum, eSum] = args[0].split(":");
          const [sCrit, eCrit] = args[1].split(":");
          const crit = args[2].replace(/^"|"$/g, "");
          const sumVals = expandRange(sSum, eSum);
          const critVals = expandRange(sCrit, eCrit);
          let total = 0;
          for (let i = 0; i < sumVals.length; i++) {
            if (String(critVals[i]) === crit && typeof sumVals[i] === "number") {
              total += sumVals[i];
            }
          }
          return total;
        }

        if (fn === "ARRONDI" && args.length >= 2) {
          const val = Number(evaluateExcelFormula("=" + args[0], depth + 1));
          const dec = Number(evaluateExcelFormula("=" + args[1], depth + 1));
          const factor = Math.pow(10, dec);
          return Math.round(val * factor) / factor;
        }

        if (fn === "SIERREUR" && args.length >= 2) {
          const res = evaluateExcelFormula("=" + args[0], depth + 1);
          if (typeof res === "string" && res.startsWith("#")) {
            return evaluateExcelFormula("=" + args[1], depth + 1);
          }
          return res;
        }

        if (fn === "ET") {
          return args.every(a => Boolean(evaluateExcelFormula("=" + a, depth + 1)));
        }

        if (fn === "OU") {
          return args.some(a => Boolean(evaluateExcelFormula("=" + a, depth + 1)));
        }

        if (fn === "SI" && args.length >= 2) {
          const cond = evaluateExcelFormula("=" + args[0], depth + 1);
          if (cond) {
            return evaluateExcelFormula("=" + args[1], depth + 1);
          }
          return args[2] !== undefined ? evaluateExcelFormula("=" + args[2], depth + 1) : false;
        }

        if (fn === "SUPPRESPACE" && args.length >= 1) {
          const txt = String(evaluateExcelFormula("=" + args[0], depth + 1));
          return txt.trim().replace(/\s+/g, " ");
        }

        if (fn === "NOMPROPRE" && args.length >= 1) {
          const txt = String(evaluateExcelFormula("=" + args[0], depth + 1));
          return txt.toLowerCase().replace(/\b\w/g, ch => ch.toUpperCase());
        }

        if (fn === "MAJUSCULE" && args.length >= 1) {
          return String(evaluateExcelFormula("=" + args[0], depth + 1)).toUpperCase();
        }
      }

      if (/^".*"$/.test(expr)) {
        return expr.slice(1, -1);
      }

      let jsExpr = expr.replace(/\$?([A-Z]+)\$?(\d+)/gi, (_, col, row) => {
        const val = getCellRaw(`${col}${row}`);
        if (val === "" || val === null || val === undefined) return 0;
        if (typeof val === "string") return JSON.stringify(val);
        return val;
      });

      jsExpr = jsExpr.replace(/<>/g, "!==").replace(/(?<![<>!])=(?!=)/g, "===");

      if (!/^[0-9+\-*/().,\s<>=!&|"'\wÀ-ÿ]+$/.test(jsExpr)) {
        return "#VALEUR!";
      }
      const result = Function(`"use strict"; return (${jsExpr});`)();
      if (result === Infinity || result === -Infinity || Number.isNaN(result)) {
        return "#DIV/0!";
      }
      return result;
    } catch (e) {
      return "#VALEUR!";
    }
  }

  function recomputeAllFormulas() {
    for (let pass = 0; pass < 3; pass++) {
      Object.keys(formulaMap).forEach(ref => {
        const { r, c } = cellNameToCoords(ref);
        if (gridState[r]) {
          gridState[r][c] = evaluateExcelFormula(formulaMap[ref]);
        }
      });
    }
  }

  function formatDisplayValue(val) {
    if (val === "" || val === null || val === undefined) return "";
    if (typeof val === "number") {
      return Number.isInteger(val)
        ? val.toLocaleString("fr-FR")
        : val.toLocaleString("fr-FR", { maximumFractionDigits: 2 });
    }
    return String(val);
  }

  function setCellRawValue(r, c, rawText) {
    const lesson = LESSONS.find(l => l.id === currentLessonId);
    const ref = coordsToCellName(r, c);
    const raw = String(rawText).trim();

    if (raw.startsWith("=")) {
      formulaMap[ref] = raw;
      gridState[r][c] = evaluateExcelFormula(raw);
    } else {
      delete formulaMap[ref];
      if (raw === "") {
        gridState[r][c] = "";
      } else {
        const n = Number(raw.replace(/\s/g, "").replace(",", "."));
        gridState[r][c] = Number.isNaN(n) ? raw : n;
      }
    }
    recomputeAllFormulas();
    renderGrid(lesson);
  }

  // Double-clic (ou saisie directe au clavier PC) dans une cellule de la grille
  function startInlineCellEdit(td, r, c) {
    if (r === 0) return;
    const ref = coordsToCellName(r, c);
    const initialVal = formulaMap[ref] !== undefined ? formulaMap[ref] : (gridState[r]?.[c] ?? "");
    td.innerHTML = "";
    const input = document.createElement("input");
    input.type = "text";
    input.className = "cell-inline-input";
    input.value = initialVal;
    td.appendChild(input);
    input.focus();
    input.select();

    input.addEventListener("input", () => {
      formulaInput.value = input.value;
    });

    input.addEventListener("keydown", e => {
      if (e.key === "Enter") {
        e.preventDefault();
        setCellRawValue(r, c, input.value);
        const nextR = Math.min(gridState.length - 1, r + 1);
        selectCell(nextR, c);
      } else if (e.key === "Escape") {
        const lesson = LESSONS.find(l => l.id === currentLessonId);
        renderGrid(lesson);
      }
    });

    input.addEventListener("blur", () => {
      setCellRawValue(r, c, input.value);
    });
  }

  function renderGrid(lesson) {
    excelGrid.innerHTML = "";
    const colsCount = gridState[0] ? gridState[0].length : 0;

    const thead = document.createElement("thead");
    const headRow = document.createElement("tr");
    const corner = document.createElement("th");
    headRow.appendChild(corner);

    for (let c = 0; c < colsCount; c++) {
      const th = document.createElement("th");
      th.textContent = colIndexToLetter(c);
      headRow.appendChild(th);
    }
    thead.appendChild(headRow);
    excelGrid.appendChild(thead);

    const tbody = document.createElement("tbody");
    gridState.forEach((rowArr, r) => {
      const tr = document.createElement("tr");
      const rowNumTd = document.createElement("td");
      rowNumTd.className = "row-num";
      rowNumTd.textContent = r + 1;
      tr.appendChild(rowNumTd);

      rowArr.forEach((val, c) => {
        const td = document.createElement("td");
        const ref = coordsToCellName(r, c);
        if (r === 0) td.classList.add("header-cell");
        if (ref === lesson.targetCell) td.classList.add("target-cell");
        if (selectedCell.r === r && selectedCell.c === c) td.classList.add("selected-cell");

        td.textContent = formatDisplayValue(val);

        td.addEventListener("click", () => {
          const currentInput = formulaInput.value;
          const activeRef = coordsToCellName(selectedCell.r, selectedCell.c);
          if (currentInput.startsWith("=") && ref !== activeRef && /[=(;+\-*/:]$/.test(currentInput.trim())) {
            formulaInput.value = currentInput + ref;
            formulaInput.focus();
            return;
          }
          selectCell(r, c);
        });

        td.addEventListener("dblclick", () => {
          selectCell(r, c);
          startInlineCellEdit(td, r, c);
        });

        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    excelGrid.appendChild(tbody);
  }

  function selectCell(r, c) {
    selectedCell = { r, c };
    const ref = coordsToCellName(r, c);
    activeCellRef.textContent = ref;
    formulaInput.value = formulaMap[ref] !== undefined ? formulaMap[ref] : (gridState[r]?.[c] ?? "");
    const lesson = LESSONS.find(l => l.id === currentLessonId);
    renderGrid(lesson);
  }

  function applyCurrentFormula() {
    setCellRawValue(selectedCell.r, selectedCell.c, formulaInput.value);
  }

  // Saisie directe au clavier PC dès qu'une cellule de la grille est sélectionnée
  document.addEventListener("keydown", e => {
    if (currentStage !== "eval") return;
    const lesson = LESSONS.find(l => l.id === currentLessonId);
    if (!lesson || lesson.mode !== "practice") return;
    const activeTag = document.activeElement?.tagName;
    if (activeTag === "INPUT" || activeTag === "SELECT" || activeTag === "TEXTAREA") return;

    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      formulaInput.value = e.key;
      formulaInput.focus();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      selectCell(Math.min(gridState.length - 1, selectedCell.r + 1), selectedCell.c);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      selectCell(Math.max(1, selectedCell.r - 1), selectedCell.c);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      selectCell(selectedCell.r, Math.min((gridState[0]?.length || 1) - 1, selectedCell.c + 1));
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      selectCell(selectedCell.r, Math.max(0, selectedCell.c - 1));
    }
  });

  /* ==================== MENU LATÉRAL & CHARGEMENT DES LEÇONS ==================== */
  function renderSidebar(filterText = "") {
    courseNav.innerHTML = "";
    const query = filterText.trim().toLowerCase();
    const groups = {};

    LESSONS.forEach(lesson => {
      const hay = `${lesson.part} ${lesson.title} ${lesson.tags.join(" ")}`.toLowerCase();
      if (query && !hay.includes(query)) return;
      if (!groups[lesson.part]) groups[lesson.part] = [];
      groups[lesson.part].push(lesson);
    });

    Object.keys(groups).forEach(partName => {
      const partDiv = document.createElement("div");
      partDiv.className = "part-group";

      const header = document.createElement("div");
      header.className = "part-header" + (partName.includes("Congo") ? " congo" : "");
      header.textContent = partName;
      partDiv.appendChild(header);

      groups[partName].forEach(lesson => {
        const btn = document.createElement("button");
        btn.type = "button";
        const isDone = completedIds.includes(lesson.id);
        btn.className = "lesson-item" +
          (lesson.id === currentLessonId ? " active" : "") +
          (isDone ? " completed" : "");

        btn.innerHTML = `
          <span class="lesson-status-dot">${isDone ? "✓" : ""}</span>
          <span>${lesson.title}</span>
        `;
        btn.addEventListener("click", () => {
          loadLesson(lesson.id);
          if (window.innerWidth <= 980) {
            sidebar.classList.add("collapsed");
          }
        });
        partDiv.appendChild(btn);
      });

      courseNav.appendChild(partDiv);
    });
  }

  function updateProgressUI() {
    const total = LESSONS.length;
    const done = completedIds.length;
    const pct = Math.round((done / total) * 100);
    progressLabel.textContent = `Progression : ${done} / ${total} leçons`;
    progressPercent.textContent = `${pct}%`;
    progressFill.style.width = `${pct}%`;
  }

  function buildWhatsAppLink(lesson) {
    const message = `Bonjour MasterClass, j'ai terminé la leçon "${lesson.title}" sur votre plateforme en ligne et j'aimerais recevoir le corrigé détaillé (ou faire vérifier mon exercice).`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  function loadLesson(id) {
    stopAudio();
    const lesson = LESSONS.find(l => l.id === id) || LESSONS[0];
    currentLessonId = lesson.id;
    checkFeedback.textContent = "";
    checkFeedback.className = "check-feedback";

    lessonBreadcrumb.textContent = lesson.part;
    lessonTitle.textContent = lesson.title;

    lessonTags.innerHTML = lesson.tags
      .map(t => `<span class="tag ${lesson.isCongo ? "congo-tag" : ""}">${t}</span>`)
      .join("");

    const shortcutsHtml = lesson.shortcuts && lesson.shortcuts.length
      ? `<h3>Raccourcis clavier utiles (PC)</h3>
         <div class="shortcut-grid">
           ${lesson.shortcuts.map(s => `<div class="shortcut-chip"><kbd>${s.key}</kbd> — ${s.desc}</div>`).join("")}
         </div>`
      : "";

    lessonTheory.innerHTML = lesson.theoryHtml + shortcutsHtml;

    // Adapter l'étape 2 selon le type de chapitre : Quiz (Parties I & II) vs Pratique (Parties III à VII)
    if (lesson.mode === "quiz") {
      stepEvalLabel.textContent = `Quiz de validation (${lesson.quizzes.length} questions)`;
      nextStageHint.textContent = "Cours terminé ? Passe au quiz pour vérifier que tu as bien retenu l'essentiel.";
      goToStep2Btn.textContent = "Suivant : Passer au Quiz →";
      renderQuiz(lesson);
    } else {
      stepEvalLabel.textContent = "Exercice d'application Excel";
      nextStageHint.textContent = "Cours terminé ? Passe maintenant à l'exercice pratique sur la grille Excel.";
      goToStep2Btn.textContent = "Suivant : Passer à l'Exercice d'application →";

      exerciseInstructions.innerHTML = lesson.exerciseHtml;
      gridState = lesson.grid.map(row => [...row]);
      formulaMap = {};
      const defCoords = cellNameToCoords(lesson.defaultCell);
      selectedCell = defCoords;
      activeCellRef.textContent = lesson.defaultCell;
      formulaInput.value = "";
      renderGrid(lesson);

      const waUrl = buildWhatsAppLink(lesson);
      solutionContainer.innerHTML = `
        <h3>Corrigé complet &amp; vérification personnalisée par le formateur</h3>
        <p>Une fois ton exercice réalisé, contacte directement le formateur <strong>MasterClass</strong> sur WhatsApp pour recevoir le corrigé détaillé ou faire corriger ton classeur Excel.</p>
        <a class="wa-cta-btn" href="${waUrl}" target="_blank" rel="noopener">
          💬 Demander le corrigé sur WhatsApp (${DISPLAY_PHONE})
        </a>
        <span class="wa-phone-note">Le message indique automatiquement le chapitre en cours.</span>
      `;
    }

    const isDone = completedIds.includes(lesson.id);
    markCompleteBtn.textContent = isDone ? "✓ Leçon terminée" : "✓ Marquer comme terminée";
    markCompleteBtn.classList.toggle("done", isDone);

    prevLessonBtn.disabled = lesson.id === 1;
    nextLessonBtn.disabled = lesson.id === LESSONS.length;

    // Toujours commencer par afficher le cours en pleine largeur
    setStage("course");
    renderSidebar(lessonSearch.value);
    updateProgressUI();
  }

  // Événements généraux
  toggleSidebarBtn.addEventListener("click", () => {
    sidebar.classList.toggle("collapsed");
  });

  lessonSearch.addEventListener("input", e => {
    renderSidebar(e.target.value);
  });

  document.querySelectorAll(".key-btn[data-insert]").forEach(btn => {
    btn.addEventListener("click", () => {
      const token = btn.getAttribute("data-insert");
      formulaInput.value += token;
      formulaInput.focus();
    });
  });

  document.getElementById("keypadBackspace").addEventListener("click", () => {
    formulaInput.value = formulaInput.value.slice(0, -1);
    formulaInput.focus();
  });

  applyFormulaBtn.addEventListener("click", applyCurrentFormula);
  formulaInput.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      e.preventDefault();
      applyCurrentFormula();
    }
  });

  checkAnswerBtn.addEventListener("click", () => {
    applyCurrentFormula();
    const lesson = LESSONS.find(l => l.id === currentLessonId);
    const { r, c } = cellNameToCoords(lesson.targetCell);
    const actual = gridState[r]?.[c];
    const expected = lesson.expectedValue;

    const isMatch = typeof expected === "number"
      ? typeof actual === "number" && Math.abs(actual - expected) < 0.01
      : String(actual).trim().toLowerCase() === String(expected).trim().toLowerCase();

    if (isMatch) {
      checkFeedback.textContent = `Bravo ! Résultat exact en ${lesson.targetCell} (${formatDisplayValue(actual)}).`;
      checkFeedback.className = "check-feedback ok";
      if (!completedIds.includes(lesson.id)) {
        completedIds.push(lesson.id);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
        updateProgressUI();
        renderSidebar(lessonSearch.value);
        markCompleteBtn.textContent = "✓ Leçon terminée";
        markCompleteBtn.classList.add("done");
      }
    } else {
      checkFeedback.textContent = `Pas encore : ${lesson.targetCell} affiche "${formatDisplayValue(actual)}". Vérifie ta formule ou demande le corrigé sur WhatsApp.`;
      checkFeedback.className = "check-feedback err";
    }
  });

  copyForExcelBtn.addEventListener("click", async () => {
    const tsv = gridState.map(row => row.join("\t")).join("\n");
    try {
      await navigator.clipboard.writeText(tsv);
      showToast("Tableau copié ! Ouvre Excel sur ton PC et appuie sur Ctrl + V.");
    } catch {
      showToast("Copie manuelle : sélectionne le tableau et fais Ctrl + C.");
    }
  });

  resetGridBtn.addEventListener("click", () => {
    const lesson = LESSONS.find(l => l.id === currentLessonId);
    gridState = lesson.grid.map(row => [...row]);
    formulaMap = {};
    selectCell(selectedCell.r, selectedCell.c);
    checkFeedback.textContent = "";
    showToast("Grille réinitialisée.");
  });

  markCompleteBtn.addEventListener("click", () => {
    if (completedIds.includes(currentLessonId)) {
      completedIds = completedIds.filter(x => x !== currentLessonId);
    } else {
      completedIds.push(currentLessonId);
      showToast("Progression enregistrée !");
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
    const isDone = completedIds.includes(currentLessonId);
    markCompleteBtn.textContent = isDone ? "✓ Leçon terminée" : "✓ Marquer comme terminée";
    markCompleteBtn.classList.toggle("done", isDone);
    renderSidebar(lessonSearch.value);
    updateProgressUI();
  });

  prevLessonBtn.addEventListener("click", () => {
    if (currentLessonId > 1) loadLesson(currentLessonId - 1);
  });

  nextLessonBtn.addEventListener("click", () => {
    if (currentLessonId < LESSONS.length) loadLesson(currentLessonId + 1);
  });

  if (window.innerWidth <= 980) {
    sidebar.classList.add("collapsed");
  }
  loadLesson(1);
})();
