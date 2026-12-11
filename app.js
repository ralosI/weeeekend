(function () {
  // Game Constants
  const CE_PER_LEVEL = 100;
  const MAX_LEVEL = 50;
  const STORAGE_KEY = "jjk_conditioning_save_v1";

  // Curated short-form YouTube tutorial IDs for specialized movements
  const CURATED_CLIPS = [
    { match: /pallof press/i, id: "y1fOBVtANdM" },
    { match: /rollout/i, id: "ndc391RFNUM" },
    { match: /l-sit|v-sit/i, id: "a4qGW79QtrE" },
    { match: /dragon flag/i, id: "yFiNw9EsJfI" },
    { match: /nordic/i, id: "0ia97P5konQ" },
    { match: /bulgarian split squat/i, id: "or1frhkjBDc" },
    { match: /pike push-up|handstand push-up/i, id: "89-8waE2XKI" },
    { match: /jm press/i, id: "jmgz4ILVveM" }
  ];

  // Default State
  let state = {
    totalCE: 0,
    rebirths: 0,
    activeCategory: "abs",
    currentQuest: null
  };

  // DOM Elements
  const gradeDisplay = document.getElementById("grade-display");
  const levelDisplay = document.getElementById("level-display");
  const rebirthContainer = document.getElementById("rebirth-container");
  const rebirthDisplay = document.getElementById("rebirth-display");
  const progressBar = document.getElementById("ce-progress-bar");
  const ceCurrentEl = document.getElementById("ce-current");
  const ceNeededEl = document.getElementById("ce-needed");

  const questCard = document.getElementById("quest-card");
  const questCategoryLabel = document.getElementById("quest-category-label");
  const questEquipmentLabel = document.getElementById("quest-equipment-label");
  const questDirectiveText = document.getElementById("quest-directive-text");
  const questNotesText = document.getElementById("quest-notes-text");
  const questRewardText = document.getElementById("quest-reward-text");

  // Video Drawer Elements
  const videoToggleBtn = document.getElementById("video-toggle-btn");
  const videoFrameWrap = document.getElementById("video-frame-wrap");
  const questVideoIframe = document.getElementById("quest-video-iframe");

  const rerollBtn = document.getElementById("reroll-btn");
  const completeBtn = document.getElementById("complete-btn");
  const rebirthPanel = document.getElementById("rebirth-panel");
  const rebirthBtn = document.getElementById("rebirth-btn");
  const resetProgressBtn = document.getElementById("reset-progress-btn");
  const navTabs = document.querySelectorAll(".nav-tab");

  // Drop Rate Elements
  const dropTierLabel = document.getElementById("drop-tier-label");
  const dropCommon = document.getElementById("drop-common");
  const dropUncommon = document.getElementById("drop-uncommon");
  const dropRare = document.getElementById("drop-rare");
  const dropEpic = document.getElementById("drop-epic");
  const dropSpecial = document.getElementById("drop-special");

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        state = { ...state, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.warn("Unable to read localStorage:", e);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Unable to write localStorage:", e);
    }
  }

  function getLevel() {
    const rawLevel = Math.floor(state.totalCE / CE_PER_LEVEL);
    return Math.min(rawLevel, MAX_LEVEL);
  }

  function getGradeInfo(level) {
    if (level >= 50) return { title: "SPECIAL GRADE", tier: 5 };
    if (level >= 40) return { title: "GRADE 1", tier: 5 };
    if (level >= 30) return { title: "GRADE 2", tier: 4 };
    if (level >= 20) return { title: "GRADE 3", tier: 3 };
    if (level >= 10) return { title: "GRADE 4", tier: 2 };
    return { title: "UNGRADED", tier: 1 };
  }

  function formatScaledTask(workoutObj, rebirthCount) {
    if (rebirthCount === 0) {
      return workoutObj.task;
    }
    const multiplier = 1 + rebirthCount * 0.2;
    const scaledVal = Math.ceil(workoutObj.baseVal * multiplier);
    return workoutObj.task.replace(String(workoutObj.baseVal), String(scaledVal));
  }

  // Extract clean exercise name from directive string for video lookup
  function extractExerciseName(rawTask) {
    return rawTask
      .replace(/^(Do|Hold)\s+(a\s+|an\s+)?(\d+\s+sets\s+of\s+\d+\s+)?/i, "")
      .replace(/\s+for\s+\d+\s+seconds.*$/i, "")
      .replace(/\s*\(.*?\)/g, "")
      .trim();
  }

  // Build embed URL (uses curated ID if matched, otherwise embeds YouTube search results)
  function getEmbedUrl(rawTask) {
    for (const clip of CURATED_CLIPS) {
      if (clip.match.test(rawTask)) {
        return `https://www.youtube-nocookie.com/embed/${clip.id}?rel=0`;
      }
    }
    const cleanName = extractExerciseName(rawTask);
    const query = encodeURIComponent(`${cleanName} exercise proper form short`);
    return `https://www.youtube-nocookie.com/embed?listType=search&list=${query}&rel=0`;
  }

  function closeVideoDrawer() {
    videoFrameWrap.hidden = true;
    questVideoIframe.src = "";
    videoToggleBtn.setAttribute("aria-expanded", "false");
    videoToggleBtn.textContent = "+ WATCH FORM CLIP";
  }

  function generateQuest(avoidSameTask = true) {
    const level = getLevel();
    const { tier } = getGradeInfo(level);
    const pool = WORKOUT_DATABASE[state.activeCategory][tier];

    let selected;
    do {
      const randomIndex = Math.floor(Math.random() * pool.length);
      selected = pool[randomIndex];
    } while (
      avoidSameTask &&
      state.currentQuest &&
      pool.length > 1 &&
      selected.task === state.currentQuest.rawTask
    );

    const minCE = 10 + (tier - 1);
    const maxCE = 15 + tier;
    const ceReward = Math.floor(Math.random() * (maxCE - minCE + 1)) + minCE;

    state.currentQuest = {
      category: state.activeCategory,
      tier: tier,
      rawTask: selected.task,
      formattedTask: formatScaledTask(selected, state.rebirths),
      eq: selected.eq,
      note: selected.note,
      ceReward: ceReward
    };

    saveState();
    renderQuest();
  }

  function renderDropRates(tier) {
    const bonus = state.rebirths * 0.5;
    const special = (0.1 * tier + bonus * 0.2).toFixed(1);
    const epic = (2.4 + (tier - 1) * 1.1 + bonus * 0.5).toFixed(1);
    const rare = (8.5 + (tier - 1) * 2.0 + bonus).toFixed(1);
    const uncommon = (24.0 + (tier - 1) * 2.5).toFixed(1);
    const common = Math.max(
      10,
      100 - parseFloat(special) - parseFloat(epic) - parseFloat(rare) - parseFloat(uncommon)
    ).toFixed(1);

    dropTierLabel.textContent = `TIER ${tier}${state.rebirths > 0 ? ` + R${state.rebirths}` : ""}`;
    dropCommon.textContent = `${common}%`;
    dropUncommon.textContent = `${uncommon}%`;
    dropRare.textContent = `${rare}%`;
    dropEpic.textContent = `${epic}%`;
    dropSpecial.textContent = `${special}%`;
  }

  function renderQuest() {
    if (!state.currentQuest) return;
    const q = state.currentQuest;

    closeVideoDrawer();
    questCategoryLabel.textContent = `${q.category.toUpperCase()} // TIER ${q.tier} DIRECTIVE`;
    questEquipmentLabel.textContent = q.eq;
    questDirectiveText.textContent = `${q.formattedTask} for ${q.ceReward} Cursed Energy.`;
    questNotesText.textContent = q.note;
    questRewardText.textContent = `+${q.ceReward} CURSED ENERGY`;
  }

  function renderUI() {
    const level = getLevel();
    const { title, tier } = getGradeInfo(level);

    gradeDisplay.textContent = title;
    levelDisplay.textContent = `${String(level).padStart(2, "0")} / ${MAX_LEVEL}`;

    if (state.rebirths > 0) {
      rebirthContainer.hidden = false;
      rebirthDisplay.textContent =
        "I".repeat(Math.min(state.rebirths, 5)) +
        (state.rebirths > 5 ? ` (${state.rebirths})` : "");
    } else {
      rebirthContainer.hidden = true;
    }

    if (level >= MAX_LEVEL) {
      progressBar.style.width = "100%";
      ceCurrentEl.textContent = MAX_LEVEL * CE_PER_LEVEL;
      ceNeededEl.textContent = "MAX";
      rebirthPanel.hidden = false;
    } else {
      const currentLevelCE = state.totalCE % CE_PER_LEVEL;
      const pct = (currentLevelCE / CE_PER_LEVEL) * 100;
      progressBar.style.width = `${pct}%`;
      ceCurrentEl.textContent = currentLevelCE;
      ceNeededEl.textContent = CE_PER_LEVEL;
      rebirthPanel.hidden = true;
    }

    navTabs.forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.category === state.activeCategory);
    });

    renderDropRates(tier);
  }

  // Toggle Form Video Drawer
  videoToggleBtn.addEventListener("click", () => {
    if (!state.currentQuest) return;
    const isHidden = videoFrameWrap.hidden;

    if (isHidden) {
      questVideoIframe.src = getEmbedUrl(state.currentQuest.rawTask);
      videoFrameWrap.hidden = false;
      videoToggleBtn.setAttribute("aria-expanded", "true");
      videoToggleBtn.textContent = "− HIDE FORM CLIP";
    } else {
      closeVideoDrawer();
    }
  });

  completeBtn.addEventListener("click", () => {
    if (!state.currentQuest) return;

    const maxCE = MAX_LEVEL * CE_PER_LEVEL;
    state.totalCE = Math.min(state.totalCE + state.currentQuest.ceReward, maxCE);

    questCard.classList.add("flash-complete");
    setTimeout(() => questCard.classList.remove("flash-complete"), 250);

    renderUI();
    generateQuest(true);
  });

  rerollBtn.addEventListener("click", () => {
    generateQuest(true);
  });

  navTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const selectedCat = tab.dataset.category;
      if (selectedCat === state.activeCategory) return;

      state.activeCategory = selectedCat;
      renderUI();
      generateQuest(false);
    });
  });

  rebirthBtn.addEventListener("click", () => {
    if (getLevel() < MAX_LEVEL) return;

    state.rebirths += 1;
    state.totalCE = 0;
    renderUI();
    generateQuest(false);
  });

  resetProgressBtn.addEventListener("click", () => {
    if (confirm("Reset all Cursed Energy, Grades, and Rebirths?")) {
      state = {
        totalCE: 0,
        rebirths: 0,
        activeCategory: "abs",
        currentQuest: null
      };
      saveState();
      renderUI();
      generateQuest(false);
    }
  });

  loadState();
  renderUI();
  if (!state.currentQuest || state.currentQuest.category !== state.activeCategory) {
    generateQuest(false);
  } else {
    renderQuest();
  }
})();
