(function () {
  // Game Constants
  const CE_PER_LEVEL = 100;
  const MAX_LEVEL = 50;
  const STORAGE_KEY = "jjk_conditioning_save_v1";
  const DEFAULT_VIDEO_ID = "HXia-KuaBu4";
  const AUTO_CYCLE_MS = 8000;

  // Direct public YouTube video IDs
  const CURATED_CLIPS = [
    { match: /tricep extension|pushdown|skullcrusher|french press/i, id: "HXia-KuaBu4" },
    { match: /pallof press/i, id: "5aZ0IhJS8O8" },
    { match: /rollout/i, id: "ndc391RFNUM" },
    { match: /l-sit|v-sit/i, id: "a4qGW79QtrE" },
    { match: /dragon flag/i, id: "yFiNw9EsJfI" },
    { match: /nordic/i, id: "3-4pKUhkzoQ" },
    { match: /bulgarian split squat/i, id: "or1frhkjBDc" },
    { match: /pike push-up|handstand push-up/i, id: "89-8waE2XKI" },
    { match: /jm press/i, id: "jmgz4ILVveM" }
  ];

  // Side Motivation Gallery (18 total images)
  const MOTIVATION_GALLERY = [
    {
      url: "https://i.pinimg.com/736x/4c/43/33/4c43335fb3501af7b97f5b91caca7b3b.jpg",
      quote: "Lock in your stance. Every controlled rep builds Cursed Energy output."
    },
    {
      url: "https://i.pinimg.com/736x/15/99/9f/15999fb05418a2a8b9c56bc4813132c8.jpg",
      quote: "Grades are earned through repeatable execution, not shortcuts."
    },
    {
      url: "https://i.pinimg.com/736x/e5/47/98/e547986241d62ac4bf5dabed414a245a.jpg",
      quote: "Keep tension through the full range. Sloppy reps waste energy."
    },
    {
      url: "https://i.pinimg.com/1200x/d2/b2/90/d2b290e8cf7898eefdd64b68ae477849.jpg",
      quote: "Stay composed under heavy sets. Brace first, then drive."
    },
    {
      url: "https://i.pinimg.com/736x/42/0f/d3/420fd3ed59d42f21fe14bb2844c8135a.jpg",
      quote: "Five to ten quests per level. Stack sessions consistently."
    },
    {
      url: "https://i.pinimg.com/736x/3a/70/60/3a706074fca9d96097865a0cc1b1787e.jpg",
      quote: "Control the lowering phase. Strength grows where resistance bites."
    },
    {
      url: "https://i.pinimg.com/736x/ae/5f/44/ae5f44a3000d0169ee4266e0f67df94b.jpg",
      quote: "No excuses in the home setup. Barbell, bands, and floor are enough."
    },
    {
      url: "https://i.pinimg.com/736x/17/f6/1a/17f61a6b6ae33edbefc65a746dc69af2.jpg",
      quote: "Breathe with intention between sets and hold sharp posture."
    },
    {
      url: "https://i.pinimg.com/736x/81/a0/34/81a034794b77d19424f2373d512972dc.jpg",
      quote: "Climb from Ungraded to Special Grade one directive at a time."
    },
    {
      url: "https://i.pinimg.com/736x/a8/1c/e3/a81ce31954e67a6f843eceaa477c70dd.jpg",
      quote: "Rebirth resets the counter, never your work capacity."
    },
    {
      url: "https://i.pinimg.com/736x/70/e8/f2/70e8f242db7ab2fda4eefe9ff2640d88.jpg",
      quote: "Finish the set cleanly before tapping Complete Directive."
    },
    {
      url: "https://i.pinimg.com/736x/6f/21/63/6f21633113b8e5330004d268e28ec9a1.jpg",
      quote: "Sharpen your focus before pulling or pressing."
    },
    {
      url: "https://i.pinimg.com/1200x/3d/8a/96/3d8a9685cd98bbd4c03719be43d2b113.jpg",
      quote: "Raw grit beats sporadic effort every single week."
    },
    {
      url: "https://i.pinimg.com/736x/7b/7f/32/7b7f32028c49e9f365b0ac8252953ff1.jpg",
      quote: "Hold steady alignment even when fatigue sets in."
    },
    {
      url: "https://i.pinimg.com/1200x/f5/3b/a8/f53ba8291d5e31d165932eb5b87aa976.jpg",
      quote: "Every hard rep is a deposit toward your next grade."
    },
    {
      url: "https://i.pinimg.com/1200x/f8/da/c2/f8dac2a96b58c6b6d82f820d2e492b86.jpg",
      quote: "Own the tempo on both halves of every movement."
    },
    {
      url: "https://i.pinimg.com/736x/c1/86/fc/c186fc604eb1a9bc8bbf9dc3c2c20a0b.jpg",
      quote: "Discipline turns basic home equipment into real strength."
    },
    {
      url: "https://i.pinimg.com/736x/9d/54/45/9d54454057ba4be6bae372be4989ace2.jpg",
      quote: "Push through the final reps with zero compromise in form."
    }
  ];

  const ALL_INDICES = MOTIVATION_GALLERY.map((_, i) => i);

  // Default State
  let state = {
    totalCE: 0,
    rebirths: 0,
    activeCategory: "abs",
    currentQuest: null,
    selectedPhotos: [...ALL_INDICES],
    photoCursor: 0,
    autoCycle: true
  };

  let cycleTimerId = null;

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

  // Side Motivation Elements
  const motivationImg = document.getElementById("motivation-img");
  const motivationQuote = document.getElementById("motivation-quote");
  const motivationCounter = document.getElementById("motivation-counter");
  const motivationStatus = document.getElementById("motivation-status");
  const toggleAutoBtn = document.getElementById("toggle-auto-btn");
  const togglePickerBtn = document.getElementById("toggle-picker-btn");
  const photoPicker = document.getElementById("photo-picker");
  const pickerList = document.getElementById("picker-list");
  const selectAllPhotosBtn = document.getElementById("select-all-photos-btn");
  const selectNewPhotosBtn = document.getElementById("select-new-photos-btn");
  const selectFirstPhotosBtn = document.getElementById("select-first-photos-btn");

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
        const parsed = JSON.parse(saved);
        state = {
          ...state,
          ...parsed,
          selectedPhotos: Array.isArray(parsed.selectedPhotos) && parsed.selectedPhotos.length > 0
            ? parsed.selectedPhotos.filter((i) => i >= 0 && i < MOTIVATION_GALLERY.length)
            : [...ALL_INDICES]
        };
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

  function getEmbedUrl(rawTask) {
    for (const clip of CURATED_CLIPS) {
      if (clip.match.test(rawTask)) {
        return `https://www.youtube.com/embed/${clip.id}?rel=0`;
      }
    }
    return `https://www.youtube.com/embed/${DEFAULT_VIDEO_ID}?rel=0`;
  }

  function closeVideoDrawer() {
    videoFrameWrap.hidden = true;
    questVideoIframe.src = "";
    videoToggleBtn.setAttribute("aria-expanded", "false");
    videoToggleBtn.textContent = "+ WATCH FORM CLIP";
  }

  function getActivePool() {
    return state.selectedPhotos.length > 0 ? state.selectedPhotos : ALL_INDICES;
  }

  function renderPickerCheckboxes() {
    pickerList.innerHTML = "";
    MOTIVATION_GALLERY.forEach((_, idx) => {
      const label = document.createElement("label");
      label.className = "picker-item mono";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = state.selectedPhotos.includes(idx);
      checkbox.addEventListener("change", () => {
        if (checkbox.checked) {
          if (!state.selectedPhotos.includes(idx)) {
            state.selectedPhotos.push(idx);
            state.selectedPhotos.sort((a, b) => a - b);
          }
        } else {
          if (state.selectedPhotos.length <= 1) {
            checkbox.checked = true;
            return;
          }
          state.selectedPhotos = state.selectedPhotos.filter((item) => item !== idx);
        }
        state.photoCursor = 0;
        saveState();
        renderMotivation();
        restartAutoCycle();
      });

      const span = document.createElement("span");
      span.textContent = `#${String(idx + 1).padStart(2, "0")}`;

      label.appendChild(checkbox);
      label.appendChild(span);
      pickerList.appendChild(label);
    });
  }

  function renderMotivation() {
    const pool = getActivePool();
    const pos = ((state.photoCursor % pool.length) + pool.length) % pool.length;
    const galleryIndex = pool[pos];
    const item = MOTIVATION_GALLERY[galleryIndex];

    motivationImg.src = item.url;
    motivationQuote.textContent = item.quote;
    motivationCounter.textContent = `#${String(galleryIndex + 1).padStart(2, "0")} (${pos + 1}/${pool.length})`;
    motivationStatus.textContent = state.autoCycle ? "AUTO • 8S" : "PAUSED";
    toggleAutoBtn.textContent = state.autoCycle ? "PAUSE" : "RESUME";
    toggleAutoBtn.classList.toggle("active", !state.autoCycle);
  }

  function advanceMotivationPhoto() {
    const pool = getActivePool();
    state.photoCursor = (state.photoCursor + 1) % pool.length;
    saveState();
    renderMotivation();
  }

  function restartAutoCycle() {
    if (cycleTimerId) {
      clearInterval(cycleTimerId);
      cycleTimerId = null;
    }
    if (state.autoCycle) {
      cycleTimerId = setInterval(() => {
        advanceMotivationPhoto();
      }, AUTO_CYCLE_MS);
    }
  }

  function setSelectedPhotos(indices) {
    state.selectedPhotos = [...indices];
    state.photoCursor = 0;
    saveState();
    renderPickerCheckboxes();
    renderMotivation();
    restartAutoCycle();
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

  // Pause/Resume auto cycle
  toggleAutoBtn.addEventListener("click", () => {
    state.autoCycle = !state.autoCycle;
    saveState();
    renderMotivation();
    restartAutoCycle();
  });

  // Toggle photo pool picker
  togglePickerBtn.addEventListener("click", () => {
    const isHidden = photoPicker.hidden;
    photoPicker.hidden = !isHidden;
    togglePickerBtn.setAttribute("aria-expanded", String(isHidden));
    togglePickerBtn.classList.toggle("active", isHidden);
  });

  selectAllPhotosBtn.addEventListener("click", () => {
    setSelectedPhotos(ALL_INDICES);
  });

  selectNewPhotosBtn.addEventListener("click", () => {
    setSelectedPhotos([11, 12, 13, 14, 15, 16, 17]);
  });

  selectFirstPhotosBtn.addEventListener("click", () => {
    setSelectedPhotos([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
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
      saveState();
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
        currentQuest: null,
        selectedPhotos: [...ALL_INDICES],
        photoCursor: 0,
        autoCycle: true
      };
      saveState();
      renderPickerCheckboxes();
      renderMotivation();
      renderUI();
      generateQuest(false);
      restartAutoCycle();
    }
  });

  loadState();
  renderPickerCheckboxes();
  renderMotivation();
  renderUI();
  restartAutoCycle();
  if (!state.currentQuest || state.currentQuest.category !== state.activeCategory) {
    generateQuest(false);
  } else {
    renderQuest();
  }
})();
