(function () {
  const USERS_KEY = "masterclass_excel_cg_users_v7";
  const ACTIVE_USER_KEY = "masterclass_excel_cg_active_user_v7";
  const CLOUD_CFG_KEY = "masterclass_excel_cg_cloud_cfg_v7";
  const CREATOR_PIN = "2026"; // Code PIN de l'espace Créateur / Formateur

  // Tu peux aussi coller tes clés Supabase directement ici en dur pour qu'elles soient actives automatiquement pour tous les visiteurs :
  const DEFAULT_SUPABASE_URL = "https://uhvjcdhhiexwoxyohayj.supabase.co";
  const DEFAULT_SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVodmpjZGhpaGlld294eW9oYXlqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY5MDA1MzAsImV4cCI6MjExMjQ3NjUzMH0.2lvjqZpMscSyFdONGiXS7B3KA3AKBDQXcqV-isG3SwY";

  function getCloudConfig() {
    const saved = JSON.parse(localStorage.getItem(CLOUD_CFG_KEY) || "{}");
    let rawUrl = (saved.url || DEFAULT_SUPABASE_URL || "").trim().replace(/\/+$/, "");
    let rawKey = (saved.key || DEFAULT_SUPABASE_ANON_KEY || "").trim();
    // Nettoyage automatique si une URL mal formatée a été collée
    if (rawUrl.includes("supabase.com/dashboard")) {
      rawUrl = DEFAULT_SUPABASE_URL;
    }
    rawUrl = rawUrl.replace(/\/v1$/i, "");
    if (rawKey.startsWith("sb_publishable_") && DEFAULT_SUPABASE_ANON_KEY) {
      rawKey = DEFAULT_SUPABASE_ANON_KEY;
    }
    return {
      url: rawUrl,
      key: rawKey
    };
  }

  function isCloudEnabled() {
    const cfg = getCloudConfig();
    return Boolean(cfg.url && cfg.key);
  }

  let users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  let activeUserId = localStorage.getItem(ACTIVE_USER_KEY) || null;
  let creatorUnlocked = false;

  let currentLessonId = 1;

  let currentLevelIndex = 0; // 0: Débutant, 1: Amateur, 2: Semi-professionnel, 3: Professionnel
  const levelTabsBar = document.getElementById("levelTabsBar");

  function getLevelProgressMap() {
    const u = getActiveUser();
    if (!u) return {};
    u.levelProgress = u.levelProgress || {};
    return u.levelProgress;
  }

  function getValidatedLevelsForLesson(lessonId) {
    const map = getLevelProgressMap();
    const arr = map[String(lessonId)] || [];
    return Array.isArray(arr) ? arr : [];
  }

  function isLessonFullyCompleted(lesson) {
    if (!lesson) return false;
    if (lesson.mode === "quiz") {
      return getCompletedIds().includes(lesson.id);
    }
    const doneLevels = getValidatedLevelsForLesson(lesson.id);
    return doneLevels.length >= 4 || getCompletedIds().includes(lesson.id);
  }

  function markLevelValidated(lesson, lvlIdx) {
    const u = getActiveUser();
    if (!u) return;
    u.levelProgress = u.levelProgress || {};
    const key = String(lesson.id);
    const set = new Set(u.levelProgress[key] || []);
    set.add(lvlIdx);
    u.levelProgress[key] = Array.from(set).sort((a, b) => a - b);

    if (u.levelProgress[key].length >= 4) {
      markLessonCompleted(lesson.id);
    } else {
      u.lastUpdated = new Date().toISOString();
      saveUsers();
      pushUserToCloud(u);
    }
  }

  function getActivePracticeSpec(lesson) {
    if (lesson && Array.isArray(lesson.levels) && lesson.levels[currentLevelIndex]) {
      return lesson.levels[currentLevelIndex];
    }
    return lesson;
  }

  function renderLevelTabs(lesson) {
    if (!levelTabsBar) return;
    if (!lesson || lesson.mode !== "practice" || !Array.isArray(lesson.levels)) {
      levelTabsBar.classList.add("hidden");
      return;
    }
    levelTabsBar.classList.remove("hidden");
    levelTabsBar.innerHTML = "";
    const validated = getValidatedLevelsForLesson(lesson.id);

    lesson.levels.forEach((lvl, idx) => {
      const isDone = validated.includes(idx);
      const isUnlocked = idx === 0 || validated.includes(idx - 1) || isDone;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "level-tab-btn" +
        (idx === currentLevelIndex ? " active" : "") +
        (isDone ? " done" : "") +
        (!isUnlocked ? " locked" : "");

      const statusIcon = isDone ? "✓ " : (!isUnlocked ? "🔒 " : "");
      btn.innerHTML = `
        <span class="level-tab-tag">${statusIcon}${lvl.badge}</span>
        <span class="level-tab-name">${lvl.title.split("—")[0].trim()}</span>
      `;
      btn.addEventListener("click", () => {
        if (!isUnlocked) {
          showToast("Valide d'abord le niveau précédent pour débloquer ce niveau.");
          return;
        }
        currentLevelIndex = idx;
        applyPracticeLevelToUI(lesson);
      });
      levelTabsBar.appendChild(btn);
    });
  }

  function applyPracticeLevelToUI(lesson) {
    const spec = getActivePracticeSpec(lesson);
    checkFeedback.textContent = "";
    checkFeedback.className = "check-feedback";
    exerciseInstructions.innerHTML = spec.instructionsHtml;
    gridState = spec.grid.map(row => [...row]);
    formulaMap = {};
    const defCoords = cellNameToCoords(spec.defaultCell);
    selectedCell = defCoords;
    activeCellRef.textContent = spec.defaultCell;
    formulaInput.value = "";
    renderLevelTabs(lesson);
    renderGrid(lesson);
  }

  let currentStage = "course";
  let gridState = [];
  let formulaMap = {};
  let selectedCell = { r: 1, c: 1 };

  // Éléments Auth
  const authModal = document.getElementById("authModal");
  const tabRegisterBtn = document.getElementById("tabRegisterBtn");
  const tabLoginBtn = document.getElementById("tabLoginBtn");
  const registerForm = document.getElementById("registerForm");
  const loginForm = document.getElementById("loginForm");
  const authError = document.getElementById("authError");
  const loginError = document.getElementById("loginError");
  const currentUserBadge = document.getElementById("currentUserBadge");
  const userBadgeBtn = document.getElementById("userBadgeBtn");
  const sidebarUserCard = document.getElementById("sidebarUserCard");

  // Éléments Espace Créateur & Cloud
  const openCreatorBtn = document.getElementById("openCreatorBtn");
  const creatorModal = document.getElementById("creatorModal");
  const closeCreatorBtn = document.getElementById("closeCreatorBtn");
  const creatorPinGate = document.getElementById("creatorPinGate");
  const creatorPinInput = document.getElementById("creatorPinInput");
  const unlockCreatorBtn = document.getElementById("unlockCreatorBtn");
  const creatorPinError = document.getElementById("creatorPinError");
  const creatorDashboard = document.getElementById("creatorDashboard");
  const lockCreatorBtn = document.getElementById("lockCreatorBtn");
  const creatorSearchInput = document.getElementById("creatorSearchInput");
  const creatorCityFilter = document.getElementById("creatorCityFilter");
  const creatorTableBody = document.getElementById("creatorTableBody");
  const exportCsvBtn = document.getElementById("exportCsvBtn");
  const supabaseUrlInput = document.getElementById("supabaseUrlInput");
  const supabaseKeyInput = document.getElementById("supabaseKeyInput");
  const saveCloudConfigBtn = document.getElementById("saveCloudConfigBtn");
  const syncNowBtn = document.getElementById("syncNowBtn");
  const cloudStatusBadge = document.getElementById("cloudStatusBadge");

  // Éléments Cours & Simulateur
  const sidebar = document.getElementById("sidebar");
  const toggleSidebarBtn = document.getElementById("toggleSidebarBtn");
  const lessonSearch = document.getElementById("lessonSearch");
  const courseNav = document.getElementById("courseNav");

  const lessonBreadcrumb = document.getElementById("lessonBreadcrumb");
  const lessonTitle = document.getElementById("lessonTitle");
  const lessonTags = document.getElementById("lessonTags");
  const lessonTheory = document.getElementById("lessonTheory");
  const markCompleteBtn = document.getElementById("markCompleteBtn");

  const stepCourseBtn = document.getElementById("stepCourseBtn");
  const stepEvalBtn = document.getElementById("stepEvalBtn");
  const stepEvalLabel = document.getElementById("stepEvalLabel");
  const courseStage = document.getElementById("courseStage");
  const quizStage = document.getElementById("quizStage");
  const practiceStage = document.getElementById("practiceStage");
  const goToStep2Btn = document.getElementById("goToStep2Btn");
  const nextStageHint = document.getElementById("nextStageHint");

  const audioPlayPauseBtn = document.getElementById("audioPlayPauseBtn");
  const audioStopBtn = document.getElementById("audioStopBtn");
  const audioStatus = document.getElementById("audioStatus");
  const audioRateSelect = document.getElementById("audioRateSelect");
  let isSpeaking = false;
  let isPaused = false;

  const quizBadgeCount = document.getElementById("quizBadgeCount");
  const quizHeading = document.getElementById("quizHeading");
  const quizQuestionsContainer = document.getElementById("quizQuestionsContainer");
  const submitQuizBtn = document.getElementById("submitQuizBtn");
  const retryQuizBtn = document.getElementById("retryQuizBtn");
  const quizResultBox = document.getElementById("quizResultBox");
  const quizWhatsappBox = document.getElementById("quizWhatsappBox");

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

  function saveUsers() {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  /* ==================== SYNCHRONISATION SUPABASE ==================== */
  async function pushUserToCloud(user) {
    if (!isCloudEnabled() || !user) return false;
    const cfg = getCloudConfig();
    const basePayload = {
      id: user.id,
      full_name: user.fullName,
      phone: user.phone,
      email: user.email,
      city: user.city,
      completed_ids: user.completedIds || [],
      created_at: user.createdAt || new Date().toISOString(),
      last_updated: user.lastUpdated || new Date().toISOString()
    };
    const fullPayload = { ...basePayload, level_progress: user.levelProgress || {} };

    try {
      let resp = await fetch(`${cfg.url}/rest/v1/masterclass_students`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "apikey": cfg.key,
          "Authorization": `Bearer ${cfg.key}`,
          "Prefer": "resolution=merge-duplicates"
        },
        body: JSON.stringify(fullPayload)
      });
      // Si la colonne level_progress n'existe pas encore dans Supabase, on réessaie sans elle pour ne jamais perdre l'inscription
      if (!resp.ok) {
        resp = await fetch(`${cfg.url}/rest/v1/masterclass_students`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "apikey": cfg.key,
            "Authorization": `Bearer ${cfg.key}`,
            "Prefer": "resolution=merge-duplicates"
          },
          body: JSON.stringify(basePayload)
        });
      }
      return resp.ok;
    } catch (err) {
      console.warn("Erreur synchronisation cloud (push):", err);
      return false;
    }
  }

  async function pullAllUsersFromCloud() {
    if (!isCloudEnabled()) return false;
    const cfg = getCloudConfig();
    try {
      const resp = await fetch(`${cfg.url}/rest/v1/masterclass_students?select=*&order=created_at.desc`, {
        headers: {
          "apikey": cfg.key,
          "Authorization": `Bearer ${cfg.key}`
        }
      });
      if (!resp.ok) return false;
      const remoteRows = await resp.json();
      if (!Array.isArray(remoteRows)) return false;

      const byKey = new Map();
      users.forEach(u => {
        const k = (u.phone || "").replace(/\s+/g, "") || u.email;
        byKey.set(k, u);
      });

      remoteRows.forEach(r => {
        const k = (r.phone || "").replace(/\s+/g, "") || r.email;
        const mapped = {
          id: r.id,
          fullName: r.full_name,
          phone: r.phone,
          email: r.email,
          city: r.city,
          completedIds: Array.isArray(r.completed_ids) ? r.completed_ids : [],
          levelProgress: (r.level_progress && typeof r.level_progress === 'object') ? r.level_progress : {},
          createdAt: r.created_at,
          lastUpdated: r.last_updated
        };
        const existing = byKey.get(k);
        if (!existing || new Date(mapped.lastUpdated) >= new Date(existing.lastUpdated || 0)) {
          byKey.set(k, mapped);
        }
      });

      users = Array.from(byKey.values());
      saveUsers();
      return true;
    } catch (err) {
      console.warn("Erreur synchronisation cloud (pull):", err);
      return false;
    }
  }

  function updateCloudStatusUI() {
    const cfg = getCloudConfig();
    if (supabaseUrlInput) supabaseUrlInput.value = cfg.url;
    if (supabaseKeyInput) supabaseKeyInput.value = cfg.key;
    if (!cloudStatusBadge) return;
    if (isCloudEnabled()) {
      cloudStatusBadge.textContent = "Connecté (Multi-appareils actif)";
      cloudStatusBadge.className = "cloud-badge online";
    } else {
      cloudStatusBadge.textContent = "Mode local uniquement";
      cloudStatusBadge.className = "cloud-badge offline";
    }
  }

  function getActiveUser() {
    return users.find(u => u.id === activeUserId) || null;
  }

  function getCompletedIds() {
    const u = getActiveUser();
    return u ? (u.completedIds || []) : [];
  }

  function markLessonCompleted(lessonId) {
    const u = getActiveUser();
    if (!u) return;
    u.completedIds = u.completedIds || [];
    if (!u.completedIds.includes(lessonId)) {
      u.completedIds.push(lessonId);
      u.lastUpdated = new Date().toISOString();
      saveUsers();
      pushUserToCloud(u);
    }
  }

  function toggleLessonCompleted(lessonId) {
    const u = getActiveUser();
    if (!u) return false;
    u.completedIds = u.completedIds || [];
    if (u.completedIds.includes(lessonId)) {
      u.completedIds = u.completedIds.filter(id => id !== lessonId);
    } else {
      u.completedIds.push(lessonId);
      showToast("Progression enregistrée pour " + u.fullName + " !");
    }
    u.lastUpdated = new Date().toISOString();
    saveUsers();
    pushUserToCloud(u);
    return u.completedIds.includes(lessonId);
  }

  function computeLevelLabel(completedCount, total) {
    if (completedCount === 0) return "Débutant (0/" + total + ")";
    if (completedCount <= 8) return "Fondations (" + completedCount + "/" + total + ")";
    if (completedCount <= 17) return "Intermédiaire (" + completedCount + "/" + total + ")";
    return "Avancé / Expert (" + completedCount + "/" + total + ")";
  }

  function updateUserHeaderUI() {
    const u = getActiveUser();
    if (!u) {
      currentUserBadge.textContent = "S'enregistrer";
      sidebarUserCard.innerHTML = "<strong>Non connecté</strong> • Enregistre-toi pour sauvegarder ta progression.";
      return;
    }
    const done = (u.completedIds || []).length;
    currentUserBadge.textContent = `${u.fullName.split(" ")[0]} (${u.city})`;
    sidebarUserCard.innerHTML = `
      <div><strong>${u.fullName}</strong> • <span style="color:#0f4c81;font-weight:700;">${u.city}</span></div>
      <div style="color:#5a6b63;margin-top:2px;">Tél : ${u.phone} • ${computeLevelLabel(done, LESSONS.length)}</div>
    `;
  }

  function openAuthModal(defaultTab = "register") {
    authModal.classList.remove("hidden");
    if (defaultTab === "login") {
      tabLoginBtn.click();
    } else {
      tabRegisterBtn.click();
    }
  }

  tabRegisterBtn.addEventListener("click", () => {
    tabRegisterBtn.classList.add("active");
    tabLoginBtn.classList.remove("active");
    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
    authError.classList.add("hidden");
  });

  tabLoginBtn.addEventListener("click", () => {
    tabLoginBtn.classList.add("active");
    tabRegisterBtn.classList.remove("active");
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");
    loginError.classList.add("hidden");
  });

  registerForm.addEventListener("submit", async e => {
    e.preventDefault();
    const fullName = document.getElementById("regFullName").value.trim();
    const phone = document.getElementById("regPhone").value.trim();
    const email = document.getElementById("regEmail").value.trim().toLowerCase();
    const city = document.getElementById("regCity").value;

    if (!fullName || !phone || !email || !city) {
      authError.textContent = "Merci de remplir tous les champs obligatoires (nom et prénom, téléphone, e-mail, ville).";
      authError.classList.remove("hidden");
      return;
    }

    if (isCloudEnabled()) {
      await pullAllUsersFromCloud();
    }

    const cleanPhone = phone.replace(/\s+/g, "");
    let existing = users.find(u => u.phone.replace(/\s+/g, "") === cleanPhone || u.email === email);

    let targetUser;
    if (existing) {
      existing.fullName = fullName;
      existing.phone = phone;
      existing.email = email;
      existing.city = city;
      existing.lastUpdated = new Date().toISOString();
      activeUserId = existing.id;
      targetUser = existing;
    } else {
      targetUser = {
        id: "usr_" + Date.now(),
        fullName,
        phone,
        email,
        city,
        completedIds: [],
        createdAt: new Date().toISOString(),
        lastUpdated: new Date().toISOString()
      };
      users.push(targetUser);
      activeUserId = targetUser.id;
    }

    saveUsers();
    localStorage.setItem(ACTIVE_USER_KEY, activeUserId);
    pushUserToCloud(targetUser);

    authError.classList.add("hidden");
    authModal.classList.add("hidden");
    updateUserHeaderUI();
    loadLesson(currentLessonId);
    showToast("Bienvenue " + fullName + " (" + city + ") !");
  });

  loginForm.addEventListener("submit", async e => {
    e.preventDefault();
    if (isCloudEnabled()) {
      await pullAllUsersFromCloud();
    }
    const ident = document.getElementById("loginIdentifier").value.trim().toLowerCase();
    const cleanIdent = ident.replace(/\s+/g, "");
    const found = users.find(
      u => u.email === ident || u.phone.replace(/\s+/g, "").toLowerCase() === cleanIdent
    );

    if (!found) {
      loginError.textContent = "Aucun profil trouvé avec ce numéro ou cet e-mail. Clique sur « Nouvel enregistrement ».";
      loginError.classList.remove("hidden");
      return;
    }

    activeUserId = found.id;
    localStorage.setItem(ACTIVE_USER_KEY, activeUserId);
    loginError.classList.add("hidden");
    authModal.classList.add("hidden");
    updateUserHeaderUI();
    loadLesson(currentLessonId);
    showToast("Ravi de te revoir, " + found.fullName + " !");
  });

  userBadgeBtn.addEventListener("click", () => {
    openAuthModal(getActiveUser() ? "login" : "register");
  });

  /* ==================== ESPACE CRÉATEUR / FORMATEUR ==================== */
  function renderCreatorDashboard() {
    updateCloudStatusUI();
    const total = users.length;
    const bzv = users.filter(u => u.city === "Brazzaville").length;
    const pnr = users.filter(u => u.city === "Pointe-Noire").length;

    const avgPct = total
      ? Math.round(
          users.reduce((acc, u) => acc + (((u.completedIds || []).length / LESSONS.length) * 100), 0) / total
        )
      : 0;

    document.getElementById("kpiTotalUsers").textContent = String(total);
    document.getElementById("kpiBzvUsers").textContent = String(bzv);
    document.getElementById("kpiPnrUsers").textContent = String(pnr);
    document.getElementById("kpiAvgProgress").textContent = `${avgPct}%`;

    const q = (creatorSearchInput.value || "").trim().toLowerCase();
    const cityVal = creatorCityFilter.value;

    const filtered = users.filter(u => {
      const matchCity = cityVal === "ALL" || u.city === cityVal;
      const hay = `${u.fullName} ${u.phone} ${u.email} ${u.city}`.toLowerCase();
      const matchSearch = !q || hay.includes(q);
      return matchCity && matchSearch;
    });

    creatorTableBody.innerHTML = "";
    if (!filtered.length) {
      creatorTableBody.innerHTML = `<tr><td colspan="7" style="text-align:center;color:#5a6b63;padding:16px;">Aucun inscrit trouvé pour ce filtre.</td></tr>`;
      return;
    }

    filtered.forEach((u, idx) => {
      const done = (u.completedIds || []).length;
      const pct = Math.round((done / LESSONS.length) * 100);
      const waDigits = (u.phone || "").replace(/\D/g, "");
      const waTarget = waDigits.startsWith("242") ? waDigits : ("242" + waDigits);
      const waMsg = encodeURIComponent(`Bonjour ${u.fullName}, c'est le formateur MasterClass Excel. Tu es actuellement à ${pct}% (${done}/${LESSONS.length} leçons). Comment avance ta formation ?`);

      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${idx + 1}</td>
        <td><strong>${u.fullName}</strong></td>
        <td>${u.phone}</td>
        <td>${u.email}</td>
        <td>${u.city}</td>
        <td>${done}/${LESSONS.length} (${pct}%) • ${computeLevelLabel(done, LESSONS.length)}</td>
        <td><a class="wa-mini-link" href="https://wa.me/${waTarget}?text=${waMsg}" target="_blank" rel="noopener">WhatsApp</a></td>
      `;
      creatorTableBody.appendChild(tr);
    });
  }

  async function openCreatorModal() {
    creatorModal.classList.remove("hidden");
    if (creatorUnlocked) {
      creatorPinGate.classList.add("hidden");
      creatorDashboard.classList.remove("hidden");
      if (isCloudEnabled()) {
        await pullAllUsersFromCloud();
      }
      renderCreatorDashboard();
    } else {
      creatorPinGate.classList.remove("hidden");
      creatorDashboard.classList.add("hidden");
      creatorPinInput.value = "";
      creatorPinError.classList.add("hidden");
    }
  }

  openCreatorBtn.addEventListener("click", openCreatorModal);
  closeCreatorBtn.addEventListener("click", () => creatorModal.classList.add("hidden"));

  unlockCreatorBtn.addEventListener("click", async () => {
    if (creatorPinInput.value.trim() === CREATOR_PIN) {
      creatorUnlocked = true;
      creatorPinError.classList.add("hidden");
      creatorPinGate.classList.add("hidden");
      creatorDashboard.classList.remove("hidden");
      if (isCloudEnabled()) {
        await pullAllUsersFromCloud();
      }
      renderCreatorDashboard();
    } else {
      creatorPinError.classList.remove("hidden");
    }
  });

  saveCloudConfigBtn.addEventListener("click", async () => {
    const url = supabaseUrlInput.value.trim().replace(/\/+$/, "");
    const key = supabaseKeyInput.value.trim();
    localStorage.setItem(CLOUD_CFG_KEY, JSON.stringify({ url, key }));
    updateCloudStatusUI();
    if (url && key) {
      for (const u of users) {
        await pushUserToCloud(u);
      }
      const ok = await pullAllUsersFromCloud();
      renderCreatorDashboard();
      showToast(ok ? "Connexion Supabase réussie et données synchronisées !" : "Clés enregistrées. Vérifie que la table SQL est créée.");
    } else {
      showToast("Synchronisation cloud désactivée (mode local).");
    }
  });

  syncNowBtn.addEventListener("click", async () => {
    if (!isCloudEnabled()) {
      showToast("Renseigne d'abord l'URL et la clé Supabase ci-dessous.");
      return;
    }
    const ok = await pullAllUsersFromCloud();
    renderCreatorDashboard();
    showToast(ok ? "Liste mise à jour depuis le cloud !" : "Impossible de joindre Supabase.");
  });

  lockCreatorBtn.addEventListener("click", () => {
    creatorUnlocked = false;
    creatorDashboard.classList.add("hidden");
    creatorPinGate.classList.remove("hidden");
    creatorPinInput.value = "";
  });

  creatorSearchInput.addEventListener("input", renderCreatorDashboard);
  creatorCityFilter.addEventListener("change", renderCreatorDashboard);

  exportCsvBtn.addEventListener("click", () => {
    const rows = [
      ["Nom et prenom", "Telephone", "Email", "Ville", "Lecons validees", "Pourcentage", "Niveau"]
    ];
    users.forEach(u => {
      const done = (u.completedIds || []).length;
      const pct = Math.round((done / LESSONS.length) * 100);
      rows.push([
        u.fullName,
        u.phone,
        u.email,
        u.city,
        `${done}/${LESSONS.length}`,
        `${pct}%`,
        computeLevelLabel(done, LESSONS.length)
      ]);
    });
    const csvContent = "\uFEFF" + rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(";")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "MasterClass_Excel_Inscrits.csv";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Export CSV téléchargé !");
  });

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
    utterance.onerror = () => stopAudio();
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

  /* ==================== GESTION DES ÉTAPES ==================== */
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

  /* ==================== QUIZ INTERACTIF ==================== */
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
      quizResultBox.textContent = `Score : ${score} / ${questions.length} (${pct} %) — Bravo, chapitre validé ! Progression enregistrée sur ton profil.`;
      markLessonCompleted(lesson.id);
      updateProgressUI();
      updateUserHeaderUI();
      renderSidebar(lessonSearch.value);
      markCompleteBtn.textContent = "✓ Leçon terminée";
      markCompleteBtn.classList.add("done");
    } else {
      quizResultBox.textContent = `Score : ${score} / ${questions.length} (${pct} %) — Relis ou réécoute le cours puis réessaie le quiz pour valider le chapitre.`;
    }
  });

  retryQuizBtn.addEventListener("click", () => {
    const lesson = LESSONS.find(l => l.id === currentLessonId);
    renderQuiz(lesson);
  });

  /* ==================== TABLEUR INTERACTIF ==================== */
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
        const activeSpec = getActivePracticeSpec(lesson);
        if (ref === activeSpec.targetCell) td.classList.add("target-cell");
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

  /* ==================== MENU LATÉRAL & CHARGEMENT ==================== */
  function renderSidebar(filterText = "") {
    courseNav.innerHTML = "";
    const query = filterText.trim().toLowerCase();
    const completedIds = getCompletedIds();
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


  const claimCertTopBtn = document.getElementById("claimCertTopBtn");
  const sidebarCertBtn = document.getElementById("sidebarCertBtn");
  const sidebarCertPct = document.getElementById("sidebarCertPct");
  const sidebarCertFill = document.getElementById("sidebarCertFill");
  const sidebarCertStatus = document.getElementById("sidebarCertStatus");

  const certModal = document.getElementById("certModal");
  const closeCertBtn = document.getElementById("closeCertBtn");
  const certModalProgressText = document.getElementById("certModalProgressText");
  const certModalPercentText = document.getElementById("certModalPercentText");
  const certModalFill = document.getElementById("certModalFill");
  const certLeadText = document.getElementById("certLeadText");
  const certSummaryBox = document.getElementById("certSummaryBox");
  const certWhatsappSendBtn = document.getElementById("certWhatsappSendBtn");

  function openCertificateModal() {
    const total = LESSONS.length;
    const done = getCompletedIds().length;
    const pct = Math.round((done / total) * 100);
    const remaining = Math.max(0, total - done);
    const isReady = done >= total;

    const u = getActiveUser();
    const nom = u ? u.fullName : "Apprenant MasterClass";
    const tel = u ? u.phone : "Non renseigné";
    const email = u ? u.email : "Non renseigné";
    const ville = u ? u.city : "Non renseignée";

    certModalProgressText.textContent = `Évolution : ${done} / ${total} leçons validées`;
    certModalPercentText.textContent = `${pct} %`;
    certModalFill.style.width = `${pct}%`;

    if (isReady) {
      certLeadText.innerHTML = `Félicitations ! Tu as atteint <strong>100 % (${total}/${total} leçons)</strong>. Clique sur le bouton WhatsApp ci-dessous pour demander et obtenir ton certificat officiel MasterClass.`;
      certWhatsappSendBtn.classList.remove("disabled-cert");
      certWhatsappSendBtn.textContent = `💬 Obtenir mon certificat sur WhatsApp (${DISPLAY_PHONE})`;
    } else {
      certLeadText.innerHTML = `Il te reste encore <strong>${remaining} leçon${remaining > 1 ? "s" : ""}</strong> à valider avant d'atteindre 100 % et de débloquer le bouton WhatsApp d'obtention de ton certificat.`;
      certWhatsappSendBtn.classList.add("disabled-cert");
      certWhatsappSendBtn.textContent = `🔒 Certificat verrouillé (${done}/${total} leçons — ${pct}%)`;
    }

    certSummaryBox.innerHTML = `
      <p><strong>Apprenant :</strong> ${nom}</p>
      <p><strong>Téléphone :</strong> ${tel}</p>
      <p><strong>E-mail :</strong> ${email}</p>
      <p><strong>Ville :</strong> ${ville}</p>
      <p><strong>Statut Certificat :</strong> ${isReady ? "✅ Éligible (25/25 • 100 % validé)" : `⏳ En cours (${done}/${total} • ${pct} %)`}</p>
    `;

    const msg = `Bonjour MasterClass (Admin), je viens de terminer 100 % de la formation Excel (${done}/${total} leçons validées) et je souhaite obtenir mon certificat. Mes informations : Nom & Prénom : ${nom} | Téléphone : ${tel} | E-mail : ${email} | Ville : ${ville}.`;
    certWhatsappSendBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    certModal.classList.remove("hidden");
  }

  if (claimCertTopBtn) {
    claimCertTopBtn.addEventListener("click", openCertificateModal);
  }
  if (sidebarCertBtn) {
    sidebarCertBtn.addEventListener("click", openCertificateModal);
  }
  if (closeCertBtn) {
    closeCertBtn.addEventListener("click", () => certModal.classList.add("hidden"));
  }

  function updateProgressUI() {
    const total = LESSONS.length;
    const done = getCompletedIds().length;
    const pct = Math.round((done / total) * 100);
    const isReady = done >= total;

    progressLabel.textContent = `Évolution Certificat : ${done} / ${total} leçons`;
    progressPercent.textContent = `${pct}%`;
    progressFill.style.width = `${pct}%`;

    if (claimCertTopBtn) {
      claimCertTopBtn.classList.toggle("pending", !isReady);
      claimCertTopBtn.textContent = isReady
        ? `🎓 Obtenir mon Certificat (${done}/${total} • 100%)`
        : `🎓 Évolution Certificat (${done}/${total} • ${pct}%)`;
    }

    if (sidebarCertPct) sidebarCertPct.textContent = `${pct}%`;
    if (sidebarCertFill) sidebarCertFill.style.width = `${pct}%`;
    if (sidebarCertStatus) {
      sidebarCertStatus.textContent = isReady
        ? "100 % validé ! Clique ci-dessous pour obtenir ton certificat sur WhatsApp."
        : `${done} / ${total} leçons validées — Encore ${total - done} avant ton certificat.`;
    }
    if (sidebarCertBtn) {
      sidebarCertBtn.classList.toggle("ready", isReady);
      sidebarCertBtn.textContent = isReady
        ? "💬 Obtenir mon Certificat sur WhatsApp"
        : "Voir mon évolution & Certificat";
    }
  }

  function buildWhatsAppLink(lesson) {
    const u = getActiveUser();
    const userInfo = u ? ` (${u.fullName} — ${u.city}, Tél : ${u.phone})` : "";
    const message = `Bonjour MasterClass${userInfo}, je travaille sur la leçon "${lesson.title}" et j'aimerais recevoir le corrigé ou faire vérifier mon travail.`;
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

    if (lesson.mode === "quiz") {
      stepEvalLabel.textContent = `Quiz de validation (${lesson.quizzes.length} questions)`;
      nextStageHint.textContent = "Cours terminé ? Passe au quiz pour vérifier que tu as bien retenu l'essentiel.";
      goToStep2Btn.textContent = "Suivant : Passer au Quiz →";
      renderQuiz(lesson);
    } else {
      stepEvalLabel.textContent = "Exercices d'application (4 Niveaux)";
      nextStageHint.textContent = "Cours terminé ? Passe aux 4 niveaux d'exercices pour débloquer le chapitre suivant.";
      goToStep2Btn.textContent = "Suivant : Passer aux Exercices →";

      const doneLvls = getValidatedLevelsForLesson(lesson.id);
      const nextUnfinished = [0, 1, 2, 3].find(i => !doneLvls.includes(i));
      currentLevelIndex = nextUnfinished !== undefined ? nextUnfinished : 0;
      applyPracticeLevelToUI(lesson);

      const waUrl = buildWhatsAppLink(lesson);
      solutionContainer.innerHTML = `
        <h3>Corrigé complet &amp; vérification personnalisée par le formateur</h3>
        <p>Une fois ton exercice réalisé, contacte directement le formateur <strong>MasterClass</strong> sur WhatsApp pour recevoir le corrigé détaillé ou faire corriger ton classeur Excel.</p>
        <a class="wa-cta-btn" href="${waUrl}" target="_blank" rel="noopener">
          💬 Demander le corrigé sur WhatsApp (${DISPLAY_PHONE})
        </a>
        <span class="wa-phone-note">Le message indique automatiquement ton profil et le chapitre en cours.</span>
      `;
    }

    const isDone = getCompletedIds().includes(lesson.id);
    markCompleteBtn.textContent = isDone ? "✓ Leçon terminée" : "✓ Marquer comme terminée";
    markCompleteBtn.classList.toggle("done", isDone);

    prevLessonBtn.disabled = lesson.id === 1;
    const canGoNext = lesson.id < LESSONS.length && isLessonFullyCompleted(lesson);
    nextLessonBtn.disabled = lesson.id === LESSONS.length;
    nextLessonBtn.classList.toggle("locked-next", lesson.id < LESSONS.length && !canGoNext);

    setStage("course");
    renderSidebar(lessonSearch.value);
    updateProgressUI();
  }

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
    if (!getActiveUser()) {
      openAuthModal("register");
      return;
    }
    applyCurrentFormula();
    const lesson = LESSONS.find(l => l.id === currentLessonId);
    const spec = getActivePracticeSpec(lesson);
    const { r, c } = cellNameToCoords(spec.targetCell);
    const actual = gridState[r]?.[c];
    const expected = spec.expectedValue;

    const isMatch = typeof expected === "number"
      ? typeof actual === "number" && Math.abs(actual - expected) < 0.01
      : String(actual).trim().toLowerCase() === String(expected).trim().toLowerCase();

    if (isMatch) {
      markLevelValidated(lesson, currentLevelIndex);
      updateProgressUI();
      updateUserHeaderUI();
      renderSidebar(lessonSearch.value);
      renderLevelTabs(lesson);

      if (currentLevelIndex < 3) {
        const nextIdx = currentLevelIndex + 1;
        checkFeedback.textContent = `Bravo ! ${spec.badge} validé (${formatDisplayValue(actual)}). Passage au niveau suivant...`;
        checkFeedback.className = "check-feedback ok";
        setTimeout(() => {
          currentLevelIndex = nextIdx;
          applyPracticeLevelToUI(lesson);
          showToast("Niveau suivant débloqué !");
        }, 700);
      } else {
        checkFeedback.textContent = `Félicitations ! Les 4 niveaux sont validés. Chapitre terminé et chapitre suivant débloqué !`;
        checkFeedback.className = "check-feedback ok";
        markCompleteBtn.textContent = "✓ Leçon terminée";
        markCompleteBtn.classList.add("done");
        nextLessonBtn.classList.remove("locked-next");
      }
    } else {
      checkFeedback.textContent = `Pas encore : ${spec.targetCell} affiche "${formatDisplayValue(actual)}". Réessaie ou contacte le formateur sur WhatsApp (${DISPLAY_PHONE}) pour t'accompagner.`;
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
    const spec = getActivePracticeSpec(lesson);
    gridState = spec.grid.map(row => [...row]);
    formulaMap = {};
    selectCell(selectedCell.r, selectedCell.c);
    checkFeedback.textContent = "";
    showToast("Grille réinitialisée.");
  });

  markCompleteBtn.addEventListener("click", () => {
    if (!getActiveUser()) {
      openAuthModal("register");
      return;
    }
    const isDone = toggleLessonCompleted(currentLessonId);
    markCompleteBtn.textContent = isDone ? "✓ Leçon terminée" : "✓ Marquer comme terminée";
    markCompleteBtn.classList.toggle("done", isDone);
    renderSidebar(lessonSearch.value);
    updateProgressUI();
    updateUserHeaderUI();
  });

  prevLessonBtn.addEventListener("click", () => {
    if (currentLessonId > 1) loadLesson(currentLessonId - 1);
  });

  nextLessonBtn.addEventListener("click", () => {
    if (currentLessonId >= LESSONS.length) return;
    const curLesson = LESSONS.find(l => l.id === currentLessonId);
    if (!isLessonFullyCompleted(curLesson)) {
      if (curLesson.mode === "practice") {
        const doneCount = getValidatedLevelsForLesson(curLesson.id).length;
        showToast(`Valide d'abord les 4 niveaux (${doneCount}/4 complétés) pour passer au chapitre suivant.`);
        setStage("eval");
      } else {
        showToast("Valide d'abord ce chapitre pour passer au chapitre suivant.");
      }
      return;
    }
    loadLesson(currentLessonId + 1);
  });

  if (window.innerWidth <= 980) {
    sidebar.classList.add("collapsed");
  }

  updateCloudStatusUI();
  updateUserHeaderUI();
  loadLesson(1);
  if (!getActiveUser()) {
    openAuthModal("register");
  } else if (isCloudEnabled()) {
    pullAllUsersFromCloud().then(() => {
      updateUserHeaderUI();
      updateProgressUI();
      renderSidebar(lessonSearch.value);
    });
  }
})();
/* ==================== VÉRIFICATION MULTI-CELLULES & INDICES v8 ==================== */
checkAnswerBtn.addEventListener("click", () => {
  if (!getActiveUser()) { openAuthModal("register"); return; }
  applyCurrentFormula();
  const lesson = LESSONS.find(l => l.id === currentLessonId);
  const spec = getActivePracticeSpec(lesson);
  const mainSheet = sheetsState[0];
  const checks = spec.checks || [];

  cellValidationStatus = {};
  let passedCount = 0;
  const failedLabels = [];

  checks.forEach(chk => {
    const ref = chk.cell.toUpperCase();
    const { r, c } = cellNameToCoords(ref);
    const actual = mainSheet.grid[r]?.[c];
    const expected = chk.expected;

    const isMatch = typeof expected === "number"
      ? typeof actual === "number" && Math.abs(actual - expected) < 0.01
      : String(actual).trim().toLowerCase() === String(expected).trim().toLowerCase();

    if (isMatch) {
      passedCount++;
      cellValidationStatus[`0:${ref}`] = "ok";
    } else {
      cellValidationStatus[`0:${ref}`] = "err";
      failedLabels.push(`${chk.label} (actuel : "${formatDisplayValue(actual)}")`);
    }
  });

  activeSheetIndex = 0;
  renderSheetTabs(lesson);
  renderGrid(lesson);

  if (passedCount === checks.length && checks.length > 0) {
    stopChallengeTimer();
    markLevelValidated(lesson, currentLevelIndex);
    updateProgressUI();
    updateUserHeaderUI();
    renderSidebar(lessonSearch.value);
    renderLevelTabs(lesson);

    if (nextChapterBridgeBox && lesson.labMeta?.nextBridge) {
      nextChapterBridgeBox.innerHTML = `<strong>🔗 Lien avec le chapitre suivant :</strong> ${lesson.labMeta.nextBridge}`;
      nextChapterBridgeBox.classList.remove("hidden");
    }

    if (currentLevelIndex < 3) {
      const nextIdx = currentLevelIndex + 1;
      checkFeedback.textContent = `✅ Bravo ! ${spec.badge} validé (${passedCount}/${checks.length} critères). Passage au format suivant...`;
      checkFeedback.className = "check-feedback ok";
      setTimeout(() => { currentLevelIndex = nextIdx; applyPracticeLevelToUI(lesson); }, 900);
    } else {
      checkFeedback.textContent = "🏆 Félicitations ! Tous les niveaux (1 à 4) sont validés. Chapitre suivant débloqué !";
      checkFeedback.className = "check-feedback ok";
      markCompleteBtn.textContent = "✓ Leçon terminée";
      markCompleteBtn.classList.add("done");
      nextLessonBtn.classList.remove("locked-next");
    }
  } else {
    checkFeedback.textContent = `Progression : ${passedCount}/${checks.length} critères validés. À vérifier : ${failedLabels.slice(0, 2).join(" • ")}.`;
    checkFeedback.className = "check-feedback err";
  }
});
