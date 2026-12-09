(function () {
  const STORAGE_KEY = "masterclass_excel_cg_progress_v1";
  let completedIds = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  let currentLessonId = 1;
  let gridState = [];
  let formulaMap = {};
  let selectedCell = { r: 1, c: 1 };

  const sidebar = document.getElementById("sidebar");
  const toggleSidebarBtn = document.getElementById("toggleSidebarBtn");
  const lessonSearch = document.getElementById("lessonSearch");
  const courseNav = document.getElementById("courseNav");

  const lessonBreadcrumb = document.getElementById("lessonBreadcrumb");
  const lessonTitle = document.getElementById("lessonTitle");
  const lessonTags = document.getElementById("lessonTags");
  const lessonTheory = document.getElementById("lessonTheory");
  const exerciseInstructions = document.getElementById("exerciseInstructions");
  const solutionContainer = document.getElementById("solutionContainer");
  const markCompleteBtn = document.getElementById("markCompleteBtn");

  const progressLabel = document.getElementById("progressLabel");
  const progressPercent = document.getElementById("progressPercent");
  const progressFill = document.getElementById("progressFill");

  const excelGrid = document.getElementById("excelGrid");
  const activeCellRef = document.getElementById("activeCellRef");
  const formulaInput = document.getElementById("formulaInput");
  const applyFormulaBtn = document.getElementById("applyFormulaBtn");
  const checkAnswerBtn = document.getElementById("checkAnswerBtn");
  const checkFeedback = document.getElementById("checkFeedback");
  const copyForExcelBtn = document.getElementById("copyForExcelBtn");
  const resetGridBtn = document.getElementById("resetGridBtn");
  const prevLessonBtn = document.getElementById("prevLessonBtn");
  const nextLessonBtn = document.getElementById("nextLessonBtn");
  const toastEl = document.getElementById("toast");

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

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
      // Fonctions courantes MasterClass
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

      // Chaîne littérale entre guillemets
      if (/^".*"$/.test(expr)) {
        return expr.slice(1, -1);
      }

      // Remplacer les références de cellules ($A$1, B2, etc.)
      let jsExpr = expr.replace(/\$?([A-Z]+)\$?(\d+)/gi, (_, col, row) => {
        const val = getCellRaw(`${col}${row}`);
        if (val === "" || val === null || val === undefined) return 0;
        if (typeof val === "string") return JSON.stringify(val);
        return val;
      });

      // Comparaisons Excel (=, <>) hors <= >= !=
      jsExpr = jsExpr.replace(/<>/g, "!==").replace(/(?<![<>!])=(?!=)/g, "===");

      // Sécurité d'évaluation arithmétique / comparaison simple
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

  function renderGrid(lesson) {
    excelGrid.innerHTML = "";
    const colsCount = gridState[0] ? gridState[0].length : 0;

    const thead = document.createElement("thead");
    const headRow = document.createElement("tr");
    const corner = document.createElement("th");
    corner.textContent = "";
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
          // Si l'utilisateur est en train d'éditer une formule commençant par '=', insérer la référence touchée !
          const currentInput = formulaInput.value;
          const activeRef = coordsToCellName(selectedCell.r, selectedCell.c);
          if (currentInput.startsWith("=") && ref !== activeRef && /[=(;+\-*/:]$/.test(currentInput.trim())) {
            formulaInput.value = currentInput + ref;
            formulaInput.focus();
            return;
          }
          selectCell(r, c);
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
    const lesson = LESSONS.find(l => l.id === currentLessonId);
    const ref = coordsToCellName(selectedCell.r, selectedCell.c);
    const raw = formulaInput.value.trim();

    if (raw.startsWith("=")) {
      formulaMap[ref] = raw;
      gridState[selectedCell.r][selectedCell.c] = evaluateExcelFormula(raw);
    } else {
      delete formulaMap[ref];
      if (raw === "") {
        gridState[selectedCell.r][selectedCell.c] = "";
      } else {
        const n = Number(raw.replace(/\s/g, "").replace(",", "."));
        gridState[selectedCell.r][selectedCell.c] = Number.isNaN(n) ? raw : n;
      }
    }
    recomputeAllFormulas();
    renderGrid(lesson);
  }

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
    const message = `Bonjour MasterClass, j'ai suivi la leçon "${lesson.title}" sur votre plateforme en ligne et j'aimerais recevoir le corrigé détaillé (ou faire vérifier mon exercice).`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  function loadLesson(id) {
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
    exerciseInstructions.innerHTML = lesson.exerciseHtml;

    // Initialiser la grille de la leçon
    gridState = lesson.grid.map(row => [...row]);
    formulaMap = {};
    const defCoords = cellNameToCoords(lesson.defaultCell);
    selectedCell = defCoords;
    activeCellRef.textContent = lesson.defaultCell;
    formulaInput.value = "";
    renderGrid(lesson);

    // Corrigé : affiché uniquement sur les 2 premiers chapitres (démonstration), sinon redirection WhatsApp pré-remplie
    if (lesson.showPublicSolution) {
      solutionContainer.className = "solution-box";
      solutionContainer.innerHTML = lesson.publicSolutionHtml;
    } else {
      const waUrl = buildWhatsAppLink(lesson);
      solutionContainer.className = "solution-box wa-mode";
      solutionContainer.innerHTML = `
        <h3>Corrigé complet &amp; correction personnalisée par le formateur</h3>
        <p>Pour favoriser la vraie pratique et vous accompagner individuellement, le corrigé détaillé de cette leçon est remis directement par le formateur <strong>MasterClass</strong>.</p>
        <a class="wa-cta-btn" href="${waUrl}" target="_blank" rel="noopener">
          💬 Demander le corrigé sur WhatsApp (${DISPLAY_PHONE})
        </a>
        <span class="wa-phone-note">Le message indique automatiquement le chapitre en cours. Vous pouvez aussi envoyer votre fichier Excel (.xlsx) pour vérification.</span>
      `;
    }

    const isDone = completedIds.includes(lesson.id);
    markCompleteBtn.textContent = isDone ? "✓ Leçon terminée" : "✓ Marquer comme terminée";
    markCompleteBtn.classList.toggle("done", isDone);

    prevLessonBtn.disabled = lesson.id === 1;
    nextLessonBtn.disabled = lesson.id === LESSONS.length;

    renderSidebar(lessonSearch.value);
    updateProgressUI();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Événements
  toggleSidebarBtn.addEventListener("click", () => {
    sidebar.classList.toggle("collapsed");
  });

  lessonSearch.addEventListener("input", e => {
    renderSidebar(e.target.value);
  });

  // Clavier virtuel tactile pour mobile sans clavier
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
    } else {
      checkFeedback.textContent = `Pas encore : ${lesson.targetCell} affiche "${formatDisplayValue(actual)}". Vérifie ta formule ou demande de l'aide sur WhatsApp.`;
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
    loadLesson(currentLessonId);
  });

  prevLessonBtn.addEventListener("click", () => {
    if (currentLessonId > 1) loadLesson(currentLessonId - 1);
  });

  nextLessonBtn.addEventListener("click", () => {
    if (currentLessonId < LESSONS.length) loadLesson(currentLessonId + 1);
  });

  // Onglets mobile Cours / Pratique
  document.querySelectorAll(".switch-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".switch-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      const target = tab.getAttribute("data-target");
      document.getElementById("theoryPanel").classList.toggle("active-pane", target === "theoryPanel");
      document.getElementById("practicePanel").classList.toggle("active-pane", target === "practicePanel");
    });
  });

  // Démarrage sur la leçon 1
  if (window.innerWidth <= 980) {
    sidebar.classList.add("collapsed");
  }
  loadLesson(1);
})();
