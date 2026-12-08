/* ==========================================================================
   FATİMƏ FITNESS — Modular Vanilla JavaScript Application
   Pure ES6+ | LocalStorage + sessionStorage | Custom Canvas Charts Engine
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'fatime_fitness_data_v1';
  const SESSION_KEY = 'fatime_fitness_session_v1';
  const THEMES = ['light', 'obsidian', 'midnight', 'emerald', 'lavender', 'rose'];
  const THEME_COLORS = {
    light: '#f3f6fb',
    obsidian: '#050507',
    midnight: '#060d1c',
    emerald: '#05140f',
    lavender: '#110d1e',
    rose: '#fff5f7'
  };

  const AZ_MONTHS = [
    'Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'İyun',
    'İyul', 'Avqust', 'Sentyabr', 'Oktyabr', 'Noyabr', 'Dekabr'
  ];
  const AZ_WEEKDAYS = [
    'Bazar', 'Bazar ertəsi', 'Çərşənbə axşamı', 'Çərşənbə',
    'Cümə axşamı', 'Cümə', 'Şənbə'
  ];
  const MEAL_LABELS = {
    breakfast: 'Səhər yeməyi',
    lunch: 'Nahar',
    dinner: 'Axşam yeməyi',
    snack: 'Ara yeməklər'
  };

  const DEFAULT_LIBRARY = [
    { id: 'lib_1', name: 'Yulaf sıyığı (bişmiş)', category: 'Taxıl', stdPortion: 200, cal100: 71, prot100: 2.5, carb100: 12, fat100: 1.5, approx: true },
    { id: 'lib_2', name: 'Qaynadılmış yumurta', category: 'Protein', stdPortion: 100, cal100: 155, prot100: 13, carb100: 1.1, fat100: 11, approx: true },
    { id: 'lib_3', name: 'Toyuq filesi (qaynadılmış)', category: 'Protein', stdPortion: 150, cal100: 165, prot100: 31, carb100: 0, fat100: 3.6, approx: true },
    { id: 'lib_4', name: 'Qatıq (təbii)', category: 'Süd məhsulu', stdPortion: 200, cal100: 61, prot100: 3.5, carb100: 4.7, fat100: 3.3, approx: true },
    { id: 'lib_5', name: 'Kəsmik (az yağlı)', category: 'Süd məhsulu', stdPortion: 150, cal100: 98, prot100: 11.1, carb100: 3.4, fat100: 4.3, approx: true },
    { id: 'lib_6', name: 'Alma', category: 'Meyvə', stdPortion: 150, cal100: 52, prot100: 0.3, carb100: 14, fat100: 0.2, approx: true },
    { id: 'lib_7', name: 'Banan', category: 'Meyvə', stdPortion: 120, cal100: 89, prot100: 1.1, carb100: 23, fat100: 0.3, approx: true },
    { id: 'lib_8', name: 'Avokado', category: 'Sağlam yağ', stdPortion: 80, cal100: 160, prot100: 2, carb100: 8.5, fat100: 14.7, approx: true },
    { id: 'lib_9', name: 'Qızılbalıq (soba)', category: 'Protein', stdPortion: 150, cal100: 208, prot100: 20, carb100: 0, fat100: 13, approx: true },
    { id: 'lib_10', name: 'Qreçka (bişmiş)', category: 'Taxıl', stdPortion: 180, cal100: 92, prot100: 3.4, carb100: 19.9, fat100: 0.6, approx: true },
    { id: 'lib_11', name: 'Qəhvəyi düyü (bişmiş)', category: 'Taxıl', stdPortion: 180, cal100: 111, prot100: 2.6, carb100: 23, fat100: 0.9, approx: true },
    { id: 'lib_12', name: 'Badam (çiy)', category: 'Çərəz', stdPortion: 30, cal100: 579, prot100: 21.2, carb100: 21.6, fat100: 49.9, approx: true },
    { id: 'lib_13', name: 'Ağ pendir', category: 'Süd məhsulu', stdPortion: 50, cal100: 264, prot100: 14.2, carb100: 4.1, fat100: 21.3, approx: true },
    { id: 'lib_14', name: 'Pomidor-xiyar salatı', category: 'Tərəvəz', stdPortion: 200, cal100: 25, prot100: 0.9, carb100: 4.5, fat100: 0.3, approx: true },
    { id: 'lib_15', name: 'Mərci şorbası', category: 'Şorba', stdPortion: 250, cal100: 68, prot100: 4.2, carb100: 10.5, fat100: 1.2, approx: true },
    { id: 'lib_16', name: 'Tam taxıllı çörək', category: 'Taxıl', stdPortion: 60, cal100: 247, prot100: 13, carb100: 41, fat100: 3.4, approx: true }
  ];

  const DEFAULT_HABITS = [
    { id: 'hab_1', name: 'Su içmək', icon: '💧' },
    { id: 'hab_2', name: 'Məşq etmək', icon: '🏋️' },
    { id: 'hab_3', name: 'Gəzinti', icon: '🚶' },
    { id: 'hab_4', name: 'Qidalanma qeydlərini aparmaq', icon: '🥗' },
    { id: 'hab_5', name: 'Vaxtında yatmaq', icon: '🌙' },
    { id: 'hab_6', name: 'Dartınma hərəkətləri', icon: '🧘' }
  ];

  /* ==================== HELPERS & DATE UTILITIES ==================== */
  const $ = (id) => document.getElementById(id);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function uid(prefix = 'id') {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function getLocalDateKey(dateObj = new Date()) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, '0');
    const d = String(dateObj.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function parseDateKey(key) {
    const [y, m, d] = key.split('-').map(Number);
    return new Date(y, (m || 1) - 1, d || 1);
  }

  function shiftDateKey(key, deltaDays) {
    const dt = parseDateKey(key);
    dt.setDate(dt.getDate() + deltaDays);
    return getLocalDateKey(dt);
  }

  function formatDateAz(key) {
    const dt = parseDateKey(key);
    return `${dt.getDate()} ${AZ_MONTHS[dt.getMonth()]} ${dt.getFullYear()}, ${AZ_WEEKDAYS[dt.getDay()]}`;
  }

  function formatShortDate(key) {
    const dt = parseDateKey(key);
    return `${String(dt.getDate()).padStart(2, '0')}.${String(dt.getMonth() + 1).padStart(2, '0')}`;
  }

  function getCurrentTimeStr() {
    const now = new Date();
    return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  }

  function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
  }

  function round1(n) {
    return Math.round((Number(n) || 0) * 10) / 10;
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function hashPin(pin) {
    let h = 2166136261;
    const salted = `ff_salt_2026_${String(pin)}`;
    for (let i = 0; i < salted.length; i++) {
      h ^= salted.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(16);
  }

  function calcSleepHours(bedtime, waketime) {
    if (!bedtime || !waketime) return 0;
    const [bh, bm] = bedtime.split(':').map(Number);
    const [wh, wm] = waketime.split(':').map(Number);
    if ([bh, bm, wh, wm].some(Number.isNaN)) return 0;
    let start = bh * 60 + bm;
    let end = wh * 60 + wm;
    if (end <= start) end += 24 * 60;
    return round1((end - start) / 60);
  }

  function formatHoursMins(hours) {
    const totalMins = Math.round((Number(hours) || 0) * 60);
    const h = Math.floor(totalMins / 60);
    const m = totalMins % 60;
    return `${h} saat ${m} dəq`;
  }

  /* ==================== SAFE STORAGE ==================== */
  const Storage = {
    available: true,
    init() {
      try {
        const testKey = '__ff_test__';
        window.localStorage.setItem(testKey, '1');
        window.localStorage.removeItem(testKey);
        this.available = true;
      } catch (e) {
        this.available = false;
        const banner = $('storageWarningBanner');
        if (banner) banner.classList.remove('hidden');
      }
    },
    load() {
      if (!this.available) return null;
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) return null;
        return JSON.parse(raw);
      } catch (e) {
        return null;
      }
    },
    save(data) {
      if (!this.available) return false;
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        return true;
      } catch (e) {
        showToast('Məlumat yadda saxlanıla bilmədi (LocalStorage limiti).', 'error');
        return false;
      }
    },
    clear() {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
        window.sessionStorage.removeItem(SESSION_KEY);
      } catch (e) {
        // ignore
      }
    },
    isSessionActive() {
      try {
        return window.sessionStorage.getItem(SESSION_KEY) === 'active';
      } catch (e) {
        return false;
      }
    },
    setSession(active) {
      try {
        if (active) window.sessionStorage.setItem(SESSION_KEY, 'active');
        else window.sessionStorage.removeItem(SESSION_KEY);
      } catch (e) {
        // ignore
      }
    }
  };

  /* ==================== CALCULATIONS (BMR, TDEE, MACROS, BMI) ==================== */
  const Calc = {
    computeRecommendedGoals(profile) {
      const age = Number(profile.age) || 0;
      const height = Number(profile.height) || 0;
      const weight = Number(profile.weight) || 0;
      if (!age || !height || !weight) {
        return { calories: 2000, protein: 100, carbs: 240, fat: 65, bmr: 0, tdee: 0 };
      }

      // Mifflin-St Jeor (female default for Fatimə, approximate estimate)
      const bmr = Math.round(10 * weight + 6.25 * height - 5 * age - 161);
      const factors = {
        sedentary: 1.2,
        light: 1.375,
        moderate: 1.55,
        active: 1.725,
        very_active: 1.9
      };
      const tdee = Math.round(bmr * (factors[profile.activityLevel] || 1.55));

      let calories = tdee;
      if (age >= 18) {
        if (profile.workoutGoal === 'deficit') calories = Math.max(1350, tdee - 300);
        else if (profile.workoutGoal === 'surplus') calories = tdee + 250;
        else if (profile.workoutGoal === 'strength') calories = tdee + 120;
      }
      calories = Math.round(calories / 10) * 10;

      // Macro split by diet preference
      let pPct = 0.25;
      let cPct = 0.48;
      let fPct = 0.27;
      if (profile.dietPreference === 'high_protein') {
        pPct = 0.32; cPct = 0.42; fPct = 0.26;
      } else if (profile.dietPreference === 'mediterranean') {
        pPct = 0.22; cPct = 0.46; fPct = 0.32;
      } else if (profile.dietPreference === 'vegan' || profile.dietPreference === 'vegetarian') {
        pPct = 0.22; cPct = 0.52; fPct = 0.26;
      }

      const protein = Math.round((calories * pPct) / 4);
      const carbs = Math.round((calories * cPct) / 4);
      const fat = Math.round((calories * fPct) / 9);
      return { calories, protein, carbs, fat, bmr, tdee };
    },
    computeBmi(weightKg, heightCm) {
      if (!weightKg || !heightCm) return null;
      const hm = heightCm / 100;
      return round1(weightKg / (hm * hm));
    }
  };

  /* ==================== DEFAULT STATE ==================== */
  function createEmptyState() {
    return {
      version: 1,
      onboarded: false,
      pinHash: '',
      profile: {
        name: 'Fatimə',
        age: null,
        height: null,
        weight: null,
        targetWeight: null,
        activityLevel: 'moderate',
        experience: 'beginner',
        dietPreference: 'balanced',
        workoutGoal: 'maintain'
      },
      goals: {
        calories: 2000,
        protein: 110,
        carbs: 230,
        fat: 65,
        water: 2000,
        steps: 8000,
        sleep: 8
      },
      settings: {
        theme: 'obsidian',
        animations: true,
        notifications: true
      },
      foodLogs: [],
      foodLibrary: DEFAULT_LIBRARY.map((item) => ({ ...item })),
      waterLogs: [],
      activityLogs: [],
      workoutLogs: [],
      workoutPlans: [],
      bodyLogs: [],
      habits: DEFAULT_HABITS.map((h) => ({ ...h })),
      habitLogs: {},
      sleepLogs: [],
      notifications: []
    };
  }

  let appState = createEmptyState();
  let activeDate = getLocalDateKey();
  let activeSection = 'dashboard';
  let foodFavOnly = false;
  let macroChartMode = 'daily';
  let weightChartRange = '7d';
  let sleepChartRange = '7d';
  let analyticsRange = '7d';
  let habitCalDate = new Date();
  let plannerCalDate = new Date();
  let plannerSelectedDate = getLocalDateKey();
  let confirmCallback = null;

  function persist() {
    Storage.save(appState);
  }

  /* ==================== TOAST & MODALS ==================== */
  function showToast(message, type = 'info') {
    const container = $('toastContainer');
    if (!container) return;
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = message;
    container.appendChild(el);
    window.setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(-8px)';
      el.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      window.setTimeout(() => el.remove(), 260);
    }, 3200);
  }

  function openModal(modalId) {
    closeAllModals();
    const modal = $(modalId);
    const backdrop = $('modalBackdrop');
    if (!modal || !backdrop) return;
    backdrop.classList.remove('hidden');
    modal.classList.remove('hidden');
    const firstInput = modal.querySelector('input:not([type="hidden"]), select, button.btn-primary');
    if (firstInput) window.setTimeout(() => firstInput.focus(), 60);
  }

  function closeAllModals() {
    $$('.modal-sheet').forEach((m) => m.classList.add('hidden'));
    const backdrop = $('modalBackdrop');
    if (backdrop) backdrop.classList.add('hidden');
    confirmCallback = null;
  }

  function openConfirm(title, message, onConfirm) {
    $('confirmModalTitle').textContent = title;
    $('confirmModalMessage').textContent = message;
    confirmCallback = onConfirm;
    openModal('confirmModal');
  }

  /* ==================== THEME ENGINE ==================== */
  function applyTheme(themeName, withTransition = true) {
    const valid = THEMES.includes(themeName) ? themeName : 'obsidian';
    const root = document.documentElement;
    if (withTransition && appState.settings.animations) {
      root.classList.add('theme-transitioning');
      window.setTimeout(() => root.classList.remove('theme-transitioning'), 400);
    }
    root.setAttribute('data-theme', valid);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', THEME_COLORS[valid] || '#050507');

    appState.settings.theme = valid;
    const setSelect = $('setThemeSelect');
    if (setSelect) setSelect.value = valid;

    $$('.theme-preview-card').forEach((card) => {
      card.classList.toggle('active', card.dataset.themeSelect === valid);
    });

    if (appState.onboarded) {
      persist();
      window.requestAnimationFrame(() => renderActiveCharts());
    }
  }

  function cycleTheme() {
    const idx = THEMES.indexOf(appState.settings.theme);
    const next = THEMES[(idx + 1) % THEMES.length];
    applyTheme(next, true);
    showToast(`Tema dəyişdirildi: ${next.charAt(0).toUpperCase() + next.slice(1)}`, 'success');
  }

  function applyAnimationPref() {
    document.documentElement.classList.toggle('reduced-motion', !appState.settings.animations);
    const toggle = $('toggleAnimations');
    if (toggle) toggle.checked = Boolean(appState.settings.animations);
  }

  /* ==================== NAVIGATION & SIDEBAR ==================== */
  function openMobileSidebar() {
    $('sidebar').classList.add('open');
    $('sidebarOverlay').classList.remove('hidden');
  }

  function closeMobileSidebar() {
    $('sidebar').classList.remove('open');
    $('sidebarOverlay').classList.add('hidden');
  }

  function navigateTo(sectionName) {
    const targetSection = $(`section-${sectionName}`);
    if (!targetSection) return;
    activeSection = sectionName;

    $$('.app-section').forEach((sec) => sec.classList.toggle('active', sec.id === `section-${sectionName}`));
    $$('.nav-item').forEach((btn) => btn.classList.toggle('active', btn.dataset.section === sectionName));
    $$('.bottom-nav-item').forEach((btn) => btn.classList.toggle('active', btn.dataset.section === sectionName));

    closeMobileSidebar();
    window.scrollTo({ top: 0, behavior: appState.settings.animations ? 'smooth' : 'auto' });
    renderSection(sectionName);
  }

  /* ==================== ANIMATED NUMBER HELPER ==================== */
  function setAnimatedText(el, targetVal, suffix = '') {
    if (!el) return;
    const num = Number(targetVal) || 0;
    const reduced = !appState.settings.animations || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      el.textContent = `${Math.round(num)}${suffix}`;
      return;
    }
    const startVal = Number(el.dataset.lastVal) || 0;
    el.dataset.lastVal = String(num);
    if (startVal === num) {
      el.textContent = `${Math.round(num)}${suffix}`;
      return;
    }
    const duration = 360;
    const startTime = performance.now();
    function tick(now) {
      const p = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const current = Math.round(startVal + (num - startVal) * eased);
      el.textContent = `${current}${suffix}`;
      if (p < 1) window.requestAnimationFrame(tick);
    }
    window.requestAnimationFrame(tick);
  }

  /* ==================== AGGREGATION HELPERS ==================== */
  function getDaySummary(dateKey) {
    const foods = appState.foodLogs.filter((f) => f.date === dateKey);
    const waters = appState.waterLogs.filter((w) => w.date === dateKey);
    const activities = appState.activityLogs.filter((a) => a.date === dateKey);
    const workouts = appState.workoutLogs.filter((w) => w.date === dateKey);
    const plans = appState.workoutPlans.filter((p) => p.date === dateKey);
    const body = appState.bodyLogs.filter((b) => b.date === dateKey);
    const sleep = appState.sleepLogs.filter((s) => s.date === dateKey);

    const caloriesEaten = foods.reduce((s, f) => s + (Number(f.calories) || 0), 0);
    const protein = round1(foods.reduce((s, f) => s + (Number(f.protein) || 0), 0));
    const carbs = round1(foods.reduce((s, f) => s + (Number(f.carbs) || 0), 0));
    const fat = round1(foods.reduce((s, f) => s + (Number(f.fat) || 0), 0));

    const meals = { breakfast: 0, lunch: 0, dinner: 0, snack: 0 };
    foods.forEach((f) => {
      if (meals[f.mealType] !== undefined) meals[f.mealType] += Number(f.calories) || 0;
    });

    const waterMl = waters.reduce((s, w) => s + (Number(w.amount) || 0), 0);
    const steps = activities.reduce((s, a) => s + (Number(a.steps) || 0), 0);
    const distanceKm = round1(activities.reduce((s, a) => s + (Number(a.distance) || 0), 0));
    const activityMins = activities.reduce((s, a) => s + (Number(a.duration) || 0), 0);
    const activityCals = activities.reduce((s, a) => s + (Number(a.calories) || 0), 0);

    const workoutMins = workouts.reduce((s, w) => s + (Number(w.duration) || 0), 0);
    const workoutCals = workouts.reduce((s, w) => s + (Number(w.calories) || 0), 0);
    const totalBurned = Math.round(activityCals + workoutCals);

    const completedHabits = (appState.habitLogs[dateKey] || []).filter((id) =>
      appState.habits.some((h) => h.id === id)
    );
    const habitTotal = appState.habits.length;
    const habitPct = habitTotal > 0 ? Math.round((completedHabits.length / habitTotal) * 100) : 0;

    const sleepEntry = sleep.length > 0 ? sleep[sleep.length - 1] : null;
    const sleepHours = sleepEntry ? Number(sleepEntry.durationHours) || 0 : 0;

    return {
      dateKey,
      foods,
      waters,
      activities,
      workouts,
      plans,
      body,
      sleep,
      sleepEntry,
      caloriesEaten: Math.round(caloriesEaten),
      protein,
      carbs,
      fat,
      meals,
      waterMl: Math.round(waterMl),
      steps: Math.round(steps),
      distanceKm,
      activityMins: Math.round(activityMins),
      workoutMins: Math.round(workoutMins),
      workoutCount: workouts.length,
      totalBurned,
      completedHabits,
      habitTotal,
      habitPct,
      sleepHours
    };
  }

  function getDateRangeKeys(rangeKey, endKey = activeDate) {
    const mapDays = { today: 1, '7d': 7, '30d': 30, '3m': 90, '6m': 180, '12m': 365 };
    const count = mapDays[rangeKey] || 7;
    const keys = [];
    for (let i = count - 1; i >= 0; i--) {
      keys.push(shiftDateKey(endKey, -i));
    }
    return keys;
  }

  /* ==================== CUSTOM CANVAS CHARTS ENGINE ==================== */
  const chartHitAreas = new WeakMap();

  function getChartPalette() {
    const cs = window.getComputedStyle(document.documentElement);
    return {
      text: cs.getPropertyValue('--text-secondary').trim() || '#a1a8b8',
      muted: cs.getPropertyValue('--text-muted').trim() || '#6f7789',
      grid: cs.getPropertyValue('--border-subtle').trim() || 'rgba(255,255,255,0.08)',
      accent: cs.getPropertyValue('--accent-primary').trim() || '#10b981',
      accent2: cs.getPropertyValue('--accent-secondary').trim() || '#38bdf8',
      protein: cs.getPropertyValue('--color-protein').trim() || '#f43f5e',
      carbs: cs.getPropertyValue('--color-carbs').trim() || '#f59e0b',
      fat: cs.getPropertyValue('--color-fat').trim() || '#a855f7',
      water: cs.getPropertyValue('--color-water').trim() || '#38bdf8',
      steps: cs.getPropertyValue('--color-steps').trim() || '#10b981',
      workout: cs.getPropertyValue('--color-workout').trim() || '#fb923c',
      sleep: cs.getPropertyValue('--color-sleep').trim() || '#818cf8',
      habits: cs.getPropertyValue('--color-habits').trim() || '#2dd4bf'
    };
  }

  function setupCanvas(canvas) {
    if (!canvas || !canvas.parentElement) return null;
    const rect = canvas.parentElement.getBoundingClientRect();
    const width = Math.max(220, Math.floor(rect.width));
    const height = Math.max(170, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, width, height };
  }

  function drawChart(canvasId, emptyId, config) {
    const canvas = $(canvasId);
    const emptyEl = $(emptyId);
    if (!canvas) return;

    const hasData = config.series.some((s) => s.values.some((v) => v !== null && v > 0));
    if (!hasData) {
      if (emptyEl) emptyEl.classList.remove('hidden');
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      chartHitAreas.set(canvas, []);
      return;
    }
    if (emptyEl) emptyEl.classList.add('hidden');

    const setup = setupCanvas(canvas);
    if (!setup) return;
    const { ctx, width, height } = setup;
    const palette = getChartPalette();

    const pad = { top: 20, right: 16, bottom: 32, left: 46 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;

    const allVals = config.series.flatMap((s) => s.values.filter((v) => v !== null && !Number.isNaN(v)));
    let maxVal = Math.max(...allVals, 1);
    let minVal = config.beginAtZero === false ? Math.min(...allVals) : 0;
    if (minVal === maxVal) {
      minVal = Math.max(0, minVal - 5);
      maxVal += 5;
    } else if (config.beginAtZero === false) {
      const margin = (maxVal - minVal) * 0.15;
      minVal = Math.max(0, minVal - margin);
      maxVal += margin;
    } else {
      maxVal *= 1.12;
    }

    const animate = appState.settings.animations && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = animate ? 420 : 1;
    const startTime = performance.now();

    function renderFrame(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      const ease = 1 - Math.pow(1 - progress, 3);
      ctx.clearRect(0, 0, width, height);

      // Horizontal Grid & Y Labels
      const ticks = 4;
      ctx.strokeStyle = palette.grid;
      ctx.fillStyle = palette.muted;
      ctx.font = '11px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';

      for (let i = 0; i <= ticks; i++) {
        const ratio = i / ticks;
        const y = pad.top + plotH - ratio * plotH;
        const val = minVal + ratio * (maxVal - minVal);
        ctx.beginPath();
        ctx.moveTo(pad.left, y);
        ctx.lineTo(width - pad.right, y);
        ctx.stroke();
        const labelStr = val >= 1000 ? `${round1(val / 1000)}k` : String(round1(val));
        ctx.fillText(labelStr, pad.left - 8, y);
      }

      // X Labels (sampled to avoid crowding)
      const count = config.labels.length;
      const stepLabel = Math.max(1, Math.ceil(count / Math.max(4, Math.floor(plotW / 54))));
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      for (let i = 0; i < count; i += stepLabel) {
        const x = count === 1
          ? pad.left + plotW / 2
          : pad.left + (i / (count - 1)) * plotW;
        ctx.fillText(config.labels[i], x, height - pad.bottom + 10);
      }

      const hits = [];
      const yFor = (val) => pad.top + plotH - ((val - minVal) / (maxVal - minVal)) * plotH;

      if (config.type === 'bar') {
        const seriesCount = config.series.length;
        const groupW = plotW / Math.max(1, count);
        const barW = Math.min(28, Math.max(5, (groupW * 0.68) / seriesCount));

        config.series.forEach((serie, sIdx) => {
          ctx.fillStyle = serie.color;
          serie.values.forEach((val, i) => {
            if (val === null || val <= 0) return;
            const targetY = yFor(val);
            const h = (pad.top + plotH - targetY) * ease;
            const y = pad.top + plotH - h;
            const groupStart = pad.left + i * groupW + (groupW - barW * seriesCount - (seriesCount - 1) * 3) / 2;
            const x = groupStart + sIdx * (barW + 3);
            const r = Math.min(5, barW / 2, h);

            ctx.beginPath();
            ctx.moveTo(x, y + h);
            ctx.lineTo(x, y + r);
            ctx.quadraticCurveTo(x, y, x + r, y);
            ctx.lineTo(x + barW - r, y);
            ctx.quadraticCurveTo(x + barW, y, x + barW, y + r);
            ctx.lineTo(x + barW, y + h);
            ctx.closePath();
            ctx.fill();

            if (progress >= 1) {
              hits.push({
                x: x + barW / 2,
                y,
                r: Math.max(14, barW),
                label: `${config.labels[i]} • ${serie.name}: ${round1(val)} ${config.unit || ''}`
              });
            }
          });
        });
      } else {
        // Line / Area Chart
        config.series.forEach((serie) => {
          const pts = [];
          serie.values.forEach((val, i) => {
            if (val === null) return;
            const x = count === 1
              ? pad.left + plotW / 2
              : pad.left + (i / (count - 1)) * plotW;
            const rawY = yFor(val);
            const y = pad.top + plotH - (pad.top + plotH - rawY) * ease;
            pts.push({ x, y, val, label: config.labels[i] });
          });

          if (pts.length === 0) return;

          // Area gradient
          if (pts.length > 1) {
            const grad = ctx.createLinearGradient(0, pad.top, 0, pad.top + plotH);
            grad.addColorStop(0, `${serie.color}44`);
            grad.addColorStop(1, `${serie.color}00`);
            ctx.beginPath();
            ctx.moveTo(pts[0].x, pad.top + plotH);
            pts.forEach((p) => ctx.lineTo(p.x, p.y));
            ctx.lineTo(pts[pts.length - 1].x, pad.top + plotH);
            ctx.closePath();
            ctx.fillStyle = grad;
            ctx.fill();
          }

          // Line
          ctx.beginPath();
          ctx.strokeStyle = serie.color;
          ctx.lineWidth = 2.5;
          ctx.lineJoin = 'round';
          pts.forEach((p, idx) => {
            if (idx === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          });
          ctx.stroke();

          // Points
          pts.forEach((p) => {
            ctx.beginPath();
            ctx.fillStyle = serie.color;
            ctx.arc(p.x, p.y, pts.length > 35 ? 2.2 : 4, 0, Math.PI * 2);
            ctx.fill();
            if (progress >= 1) {
              hits.push({
                x: p.x,
                y: p.y,
                r: 16,
                label: `${p.label} • ${serie.name}: ${round1(p.val)} ${config.unit || ''}`
              });
            }
          });
        });
      }

      if (progress < 1) {
        window.requestAnimationFrame(renderFrame);
      } else {
        chartHitAreas.set(canvas, hits);
      }
    }

    window.requestAnimationFrame(renderFrame);
  }

  function bindChartTooltips() {
    const tooltip = $('chartTooltip');
    if (!tooltip) return;

    function handleMove(e) {
      const canvas = e.target;
      if (!canvas || canvas.tagName !== 'CANVAS') return;
      const hits = chartHitAreas.get(canvas);
      if (!hits || !hits.length) {
        tooltip.classList.add('hidden');
        return;
      }
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      const mx = clientX - rect.left;
      const my = clientY - rect.top;

      let closest = null;
      let minDist = Infinity;
      for (const h of hits) {
        const d = Math.hypot(mx - h.x, my - h.y);
        if (d < h.r + 12 && d < minDist) {
          minDist = d;
          closest = h;
        }
      }
      if (closest) {
        tooltip.textContent = closest.label;
        tooltip.classList.remove('hidden');
        const left = clamp(clientX + 12, 8, window.innerWidth - tooltip.offsetWidth - 12);
        const top = clamp(clientY - 38, 8, window.innerHeight - 40);
        tooltip.style.left = `${left}px`;
        tooltip.style.top = `${top}px`;
      } else {
        tooltip.classList.add('hidden');
      }
    }

    document.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseout', (e) => {
      if (e.target && e.target.tagName === 'CANVAS') tooltip.classList.add('hidden');
    });
  }

  /* ==================== SMART RULE-BASED INSIGHTS ==================== */
  function generateSmartInsights() {
    const insights = [];
    const todaySum = getDaySummary(activeDate);

    // 1. Weekly steps comparison
    let thisWeekSteps = 0;
    let prevWeekSteps = 0;
    for (let i = 0; i < 7; i++) {
      thisWeekSteps += getDaySummary(shiftDateKey(activeDate, -i)).steps;
      prevWeekSteps += getDaySummary(shiftDateKey(activeDate, -7 - i)).steps;
    }
    if (thisWeekSteps > 0 && prevWeekSteps > 0) {
      const diff = thisWeekSteps - prevWeekSteps;
      if (diff > 0) {
        insights.push({ icon: '👟', text: `Son 7 gündə əvvəlki həftəyə nisbətən ${diff.toLocaleString('az-AZ')} daha çox addım atmısan.` });
      } else if (diff < 0) {
        insights.push({ icon: '👟', text: `Son 7 gündə cəmi ${thisWeekSteps.toLocaleString('az-AZ')} addım qeydə alınıb (əvvəlki həftədən ${Math.abs(diff).toLocaleString('az-AZ')} az).` });
      }
    } else if (thisWeekSteps > 0) {
      insights.push({ icon: '👟', text: `Son 7 gündə cəmi ${thisWeekSteps.toLocaleString('az-AZ')} addım qeyd etmisən.` });
    }

    // 2. Water completion
    if (todaySum.waterMl > 0 && appState.goals.water > 0) {
      const pct = Math.round((todaySum.waterMl / appState.goals.water) * 100);
      insights.push({ icon: '💧', text: `Seçilmiş gündə su hədəfinin ${pct}%-ni (${todaySum.waterMl} ml / ${appState.goals.water} ml) tamamlamısan.` });
    }

    // 3. Weekly workouts
    let weekWorkouts = 0;
    let weekWorkoutMins = 0;
    for (let i = 0; i < 7; i++) {
      const s = getDaySummary(shiftDateKey(activeDate, -i));
      weekWorkouts += s.workoutCount;
      weekWorkoutMins += s.workoutMins;
    }
    if (weekWorkouts > 0) {
      insights.push({ icon: '🏋️', text: `Son 7 gündə ${weekWorkouts} məşq (cəmi ${weekWorkoutMins} dəqiqə) qeydə almısan.` });
    }

    // 4. Nutrition regularity
    let thisWeekFoodDays = 0;
    let prevWeekFoodDays = 0;
    for (let i = 0; i < 7; i++) {
      if (getDaySummary(shiftDateKey(activeDate, -i)).foods.length > 0) thisWeekFoodDays++;
      if (getDaySummary(shiftDateKey(activeDate, -7 - i)).foods.length > 0) prevWeekFoodDays++;
    }
    if (thisWeekFoodDays > 0) {
      if (prevWeekFoodDays > 0 && thisWeekFoodDays > prevWeekFoodDays) {
        insights.push({ icon: '🥗', text: `Qidalanma qeydlərin əvvəlki həftəyə nisbətən daha müntəzəmdir (${thisWeekFoodDays} gün).` });
      } else {
        insights.push({ icon: '🥗', text: `Son 7 günün ${thisWeekFoodDays} günündə qidalanma qeydi aparmısan.` });
      }
    }

    // 5. Sleep weekly average
    const sleepVals = [];
    for (let i = 0; i < 7; i++) {
      const sh = getDaySummary(shiftDateKey(activeDate, -i)).sleepHours;
      if (sh > 0) sleepVals.push(sh);
    }
    if (sleepVals.length > 0) {
      const avg = round1(sleepVals.reduce((a, b) => a + b, 0) / sleepVals.length);
      insights.push({ icon: '🌙', text: `Son 7 gündə qeydə alınan yuxu müddətinin ortalaması ${avg} saatdır (hədəf: ${appState.goals.sleep} saat).` });
    }

    return insights;
  }

  /* ==================== NOTIFICATIONS ENGINE ==================== */
  function syncDynamicNotifications() {
    if (!appState.settings.notifications) return;
    const todayKey = getLocalDateKey();
    const sum = getDaySummary(todayKey);

    const ensureNotif = (key, title, message) => {
      const id = `auto_${todayKey}_${key}`;
      if (!appState.notifications.some((n) => n.id === id)) {
        appState.notifications.unshift({
          id,
          title,
          message,
          date: todayKey,
          time: getCurrentTimeStr(),
          read: false
        });
      }
    };

    if (sum.habitTotal > 0 && sum.completedHabits.length === 0) {
      ensureNotif('habits_pending', 'Gündəlik vərdişlər', 'Bu gün üçün hələ vərdiş qeydi tamamlanmayıb.');
    }
    if (sum.plans.some((p) => !p.completed)) {
      const planCount = sum.plans.filter((p) => !p.completed).length;
      ensureNotif('plan_today', 'Məşq planı mövcuddur', `Bu gün üçün ${planCount} planlaşdırılmış məşq gözləyir.`);
    }
    if (sum.waterMl === 0) {
      ensureNotif('water_empty', 'Su qəbulu', 'Bu gün üçün su qəbulu qeyd edilə bilər.');
    }
    if (sum.foods.length > 0 || sum.workouts.length > 0 || sum.steps > 0) {
      ensureNotif('summary_ready', 'Gündəlik fəaliyyət xülasəsi', 'Günün qidalanma və aktivlik göstəriciləri İcmal panelində hazırdır.');
    }

    // Keep max 30 notifications
    if (appState.notifications.length > 30) {
      appState.notifications = appState.notifications.slice(0, 30);
    }
    updateNotifBadge();
  }

  function addCustomNotification(title, message) {
    if (!appState.settings.notifications) return;
    appState.notifications.unshift({
      id: uid('notif'),
      title,
      message,
      date: getLocalDateKey(),
      time: getCurrentTimeStr(),
      read: false
    });
    if (appState.notifications.length > 30) appState.notifications.pop();
    persist();
    updateNotifBadge();
  }

  function updateNotifBadge() {
    const unread = appState.notifications.filter((n) => !n.read).length;
    const badge = $('notifBadge');
    if (!badge) return;
    if (unread > 0) {
      badge.textContent = unread > 9 ? '9+' : String(unread);
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  }

  function renderNotificationsModal() {
    const list = $('notificationsList');
    if (!list) return;
    if (!appState.notifications.length) {
      list.innerHTML = '<div class="empty-state">Bildiriş yoxdur.</div>';
      return;
    }
    list.innerHTML = appState.notifications.map((n) => `
      <div class="notif-item ${n.read ? '' : 'unread'}">
        <div class="notif-item-top">
          <div>
            <strong>${escapeHtml(n.title)}</strong>
            <p class="entry-meta">${escapeHtml(n.message)}</p>
            <span class="mini-label">${escapeHtml(n.date)} • ${escapeHtml(n.time)}</span>
          </div>
        </div>
        <div class="notif-item-actions">
          <button type="button" class="btn btn-ghost btn-xs" data-notif-toggle="${escapeHtml(n.id)}">${n.read ? 'Oxunmamış et' : 'Oxunmuş et'}</button>
          <button type="button" class="btn btn-ghost btn-xs" data-notif-delete="${escapeHtml(n.id)}">Sil</button>
        </div>
      </div>
    `).join('');
  }

  /* ==================== RENDER HEADER & USER META ==================== */
  function renderHeader() {
    const name = appState.profile.name || 'Fatimə';
    const initial = name.charAt(0).toUpperCase();
    const hour = new Date().getHours();
    let greet = 'Salam';
    if (hour >= 5 && hour < 12) greet = 'Sabahın xeyir';
    else if (hour >= 12 && hour < 18) greet = 'Günortan xeyir';
    else if (hour >= 18 && hour < 23) greet = 'Axşamın xeyir';
    else greet = 'Gecən xeyir';

    $('headerGreeting').textContent = `${greet}, ${name}`;
    $('headerDateDisplay').textContent = formatDateAz(activeDate);
    $('activeDateInput').value = activeDate;

    $('headerAvatar').textContent = initial;
    $('headerUserName').textContent = name;
    $('sidebarAvatar').textContent = initial;
    $('sidebarUserName').textContent = name;

    const goalLabels = {
      maintain: 'Formanı qorumaq',
      fitness: 'Ümumi dözümlülük',
      strength: 'Güc və əzələ',
      flexibility: 'Elastiklik',
      deficit: 'Balanslı çəki azaltma',
      surplus: 'Sağlam çəki artımı'
    };
    const isMinor = Number(appState.profile.age) > 0 && Number(appState.profile.age) < 18;
    $('sidebarUserGoalLabel').textContent = isMinor
      ? 'Sağlam vərdişlər'
      : (goalLabels[appState.profile.workoutGoal] || 'Sağlam həyat');
  }

  /* ==================== SECTION 1: DASHBOARD ==================== */
  function renderDashboard() {
    const sum = getDaySummary(activeDate);
    const goals = appState.goals;
    const isMinor = Number(appState.profile.age) > 0 && Number(appState.profile.age) < 18;

    $('dashUnder18Banner').classList.toggle('hidden', !isMinor);
    $('dashCalorieModeTag').textContent = isMinor ? 'Balanslı qidalanma' : 'Təxmini hədəf';

    // Calorie Ring
    setAnimatedText($('dashCalEaten'), sum.caloriesEaten);
    $('dashCalGoal').textContent = `${goals.calories} kcal`;
    const calRem = goals.calories - sum.caloriesEaten;
    $('dashCalRemaining').textContent = `${calRem >= 0 ? calRem : 0} kcal${calRem < 0 ? ` (+${Math.abs(calRem)})` : ''}`;
    $('dashCalBurned').textContent = `${sum.totalBurned} kcal`;

    const circ = 2 * Math.PI * 74;
    const pct = goals.calories > 0 ? clamp(sum.caloriesEaten / goals.calories, 0, 1) : 0;
    const ringEl = $('dashCalorieRingFill');
    if (ringEl) {
      ringEl.style.strokeDasharray = `${circ}`;
      ringEl.style.strokeDashoffset = `${circ * (1 - pct)}`;
    }

    // Macros
    const pPct = goals.protein > 0 ? clamp(Math.round((sum.protein / goals.protein) * 100), 0, 100) : 0;
    const cPct = goals.carbs > 0 ? clamp(Math.round((sum.carbs / goals.carbs) * 100), 0, 100) : 0;
    const fPct = goals.fat > 0 ? clamp(Math.round((sum.fat / goals.fat) * 100), 0, 100) : 0;

    $('dashProteinText').textContent = `${sum.protein} / ${goals.protein} g`;
    $('dashCarbsText').textContent = `${sum.carbs} / ${goals.carbs} g`;
    $('dashFatText').textContent = `${sum.fat} / ${goals.fat} g`;
    $('dashProteinBar').style.width = `${pPct}%`;
    $('dashCarbsBar').style.width = `${cPct}%`;
    $('dashFatBar').style.width = `${fPct}%`;

    // Water
    const wPct = goals.water > 0 ? Math.round((sum.waterMl / goals.water) * 100) : 0;
    $('dashWaterPct').textContent = `${wPct}%`;
    setAnimatedText($('dashWaterValue'), sum.waterMl, ' ml');
    $('dashWaterGoal').textContent = `Hədəf: ${goals.water} ml (${round1(goals.water / 1000)} L)`;
    $('dashWaterBar').style.width = `${clamp(wPct, 0, 100)}%`;

    // Steps
    const sPct = goals.steps > 0 ? Math.round((sum.steps / goals.steps) * 100) : 0;
    $('dashStepsPct').textContent = `${sPct}%`;
    setAnimatedText($('dashStepsValue'), sum.steps);
    $('dashStepsGoal').textContent = `Hədəf: ${goals.steps.toLocaleString('az-AZ')} addım`;
    $('dashStepsBar').style.width = `${clamp(sPct, 0, 100)}%`;

    // Activity
    setAnimatedText($('dashActivityMins'), sum.activityMins, ' dəq');
    $('dashActivityDist').textContent = `${sum.distanceKm} km məsafə`;

    // Workouts
    $('dashWorkoutCount').textContent = `${sum.workoutCount} məşq`;
    setAnimatedText($('dashWorkoutMins'), sum.workoutMins, ' dəq');
    $('dashWorkoutCals').textContent = `${sum.workouts.reduce((s, w) => s + (Number(w.calories) || 0), 0)} kcal təxmini`;

    // Sleep
    if (sum.sleepEntry) {
      $('dashSleepValue').textContent = formatHoursMins(sum.sleepHours);
      $('dashSleepQuality').textContent = sum.sleepEntry.quality;
    } else {
      $('dashSleepValue').textContent = 'Qeyd yoxdur';
      $('dashSleepQuality').textContent = '—';
    }
    $('dashSleepGoal').textContent = `Hədəf: ${goals.sleep} saat`;

    // Habits
    $('dashHabitsPct').textContent = `${sum.habitPct}%`;
    $('dashHabitsCount').textContent = `${sum.completedHabits.length} / ${sum.habitTotal}`;
    $('dashHabitsBar').style.width = `${sum.habitPct}%`;

    // Smart Insights
    const insights = generateSmartInsights();
    const list = $('smartInsightsList');
    if (insights.length) {
      list.innerHTML = insights.map((ins) => `
        <div class="insight-item">
          <span class="insight-icon" aria-hidden="true">${ins.icon}</span>
          <span>${escapeHtml(ins.text)}</span>
        </div>
      `).join('');
    } else {
      list.innerHTML = '<div class="empty-state">Analitik xülasələr qidalanma, su, addım, məşq və ya yuxu qeydi əlavə etdikdən sonra avtomatik yaranacaq.</div>';
    }

    renderDashboardQuickChart();
  }

  function renderDashboardQuickChart() {
    const keys = getDateRangeKeys('7d', activeDate);
    const palette = getChartPalette();
    drawChart('dashQuickChart', 'dashQuickChartEmpty', {
      type: 'bar',
      unit: 'kcal',
      labels: keys.map(formatShortDate),
      series: [{
        name: 'Qəbul edilən kalori',
        color: palette.accent,
        values: keys.map((k) => getDaySummary(k).caloriesEaten)
      }]
    });
  }

  /* ==================== SECTION 2: NUTRITION & MACROS ==================== */
  function renderNutrition() {
    const sum = getDaySummary(activeDate);
    const goals = appState.goals;

    $('nutCalGoal').textContent = `${goals.calories} kcal`;
    $('nutCalEaten').textContent = `${sum.caloriesEaten} kcal`;
    const rem = goals.calories - sum.caloriesEaten;
    $('nutCalRemaining').textContent = `${rem >= 0 ? rem : 0} kcal`;
    $('nutBreakfastCal').textContent = `${Math.round(sum.meals.breakfast)} kcal`;
    $('nutLunchCal').textContent = `${Math.round(sum.meals.lunch)} kcal`;
    $('nutDinnerCal').textContent = `${Math.round(sum.meals.dinner)} kcal`;
    $('nutSnackCal').textContent = `${Math.round(sum.meals.snack)} kcal`;
    $('nutBurnedCal').textContent = `${sum.totalBurned} kcal`;

    // Macro Detail Cards
    const setMacroCard = (prefix, eaten, goal) => {
      const pct = goal > 0 ? Math.round((eaten / goal) * 100) : 0;
      const remVal = round1(Math.max(0, goal - eaten));
      $(`macro${prefix}Pct`).textContent = `${pct}%`;
      $(`macro${prefix}Eaten`).textContent = `${eaten} g`;
      $(`macro${prefix}Goal`).textContent = `${goal} g`;
      $(`macro${prefix}Rem`).textContent = `${remVal} g`;
      $(`macro${prefix}Bar`).style.width = `${clamp(pct, 0, 100)}%`;
    };
    setMacroCard('Protein', sum.protein, goals.protein);
    setMacroCard('Carbs', sum.carbs, goals.carbs);
    setMacroCard('Fat', sum.fat, goals.fat);

    renderNutritionMacroChart();

    // Favorites Quick Bar
    const favMap = new Map();
    appState.foodLogs.filter((f) => f.favorite).forEach((f) => {
      if (!favMap.has(f.name)) favMap.set(f.name, f);
    });
    const favBar = $('favoritesQuickBar');
    if (favMap.size > 0) {
      favBar.classList.remove('hidden');
      favBar.innerHTML = `<span class="mini-label">★ Sürətli əlavə et:</span>` +
        Array.from(favMap.values()).slice(0, 8).map((f) => `
          <button type="button" class="chip-btn" data-readd-fav="${escapeHtml(f.id)}">+ ${escapeHtml(f.name)} (${Math.round(f.calories)} kcal)</button>
        `).join('');
    } else {
      favBar.classList.add('hidden');
    }

    // Filtered Food Logs
    const query = ($('foodSearchInput').value || '').trim().toLowerCase();
    const mealFilter = $('foodMealFilter').value;
    const filtered = sum.foods.filter((f) => {
      if (mealFilter !== 'all' && f.mealType !== mealFilter) return false;
      if (foodFavOnly && !f.favorite) return false;
      if (query && !(`${f.name} ${f.category || ''} ${f.note || ''}`).toLowerCase().includes(query)) return false;
      return true;
    });

    const container = $('foodEntriesContainer');
    if (!filtered.length) {
      container.innerHTML = '<div class="empty-state">Seçilmiş gün və filtr üzrə qida qeydi tapılmadı. "+ Qida əlavə et" düyməsi ilə əlavə edə bilərsən.</div>';
      return;
    }

    const mealOrder = ['breakfast', 'lunch', 'dinner', 'snack'];
    container.innerHTML = mealOrder.map((mType) => {
      const items = filtered.filter((f) => f.mealType === mType);
      if (!items.length) return '';
      const groupCals = Math.round(items.reduce((s, i) => s + (Number(i.calories) || 0), 0));
      return `
        <div class="meal-group">
          <div class="meal-group-header">
            <span>${MEAL_LABELS[mType]}</span>
            <span class="badge">${groupCals} kcal</span>
          </div>
          <div class="entries-list">
            ${items.map((f) => `
              <div class="entry-row">
                <div class="entry-main">
                  <span class="entry-title">${escapeHtml(f.name)} ${f.approx ? '<span class="mini-label">(təxmini)</span>' : ''}</span>
                  <div class="entry-meta">
                    <span>${f.portion} ${escapeHtml(f.unit)}</span>
                    <span>• ${Math.round(f.calories)} kcal</span>
                    <span>• P: ${round1(f.protein)}g</span>
                    <span>• K: ${round1(f.carbs)}g</span>
                    <span>• Y: ${round1(f.fat)}g</span>
                    ${f.time ? `<span>• ${escapeHtml(f.time)}</span>` : ''}
                  </div>
                  ${f.note ? `<span class="mini-label">${escapeHtml(f.note)}</span>` : ''}
                </div>
                <div class="entry-actions">
                  <button type="button" class="btn-icon" data-food-fav="${escapeHtml(f.id)}" aria-label="Sevimli et">${f.favorite ? '★' : '☆'}</button>
                  <button type="button" class="btn-icon" data-food-edit="${escapeHtml(f.id)}" aria-label="Redaktə et">✎</button>
                  <button type="button" class="btn-icon" data-food-del="${escapeHtml(f.id)}" aria-label="Sil">🗑</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }).join('');
  }

  function renderNutritionMacroChart() {
    const palette = getChartPalette();
    if (macroChartMode === 'daily') {
      const sum = getDaySummary(activeDate);
      drawChart('nutritionMacroChart', 'nutritionMacroChartEmpty', {
        type: 'bar',
        unit: 'g',
        labels: ['Protein', 'Karbohidrat', 'Yağ'],
        series: [{
          name: 'Qəbul',
          color: palette.accent,
          values: [sum.protein, sum.carbs, sum.fat]
        }, {
          name: 'Hədəf',
          color: palette.accent2,
          values: [appState.goals.protein, appState.goals.carbs, appState.goals.fat]
        }]
      });
    } else {
      const keys = getDateRangeKeys('7d', activeDate);
      drawChart('nutritionMacroChart', 'nutritionMacroChartEmpty', {
        type: 'bar',
        unit: 'g',
        labels: keys.map(formatShortDate),
        series: [
          { name: 'Protein', color: palette.protein, values: keys.map((k) => getDaySummary(k).protein) },
          { name: 'Karb', color: palette.carbs, values: keys.map((k) => getDaySummary(k).carbs) },
          { name: 'Yağ', color: palette.fat, values: keys.map((k) => getDaySummary(k).fat) }
        ]
      });
    }
  }

  function populateFoodLibrarySelect() {
    const sel = $('foodLibrarySelect');
    if (!sel) return;
    sel.innerHTML = '<option value="">— Əl ilə daxil et və ya kitabxanadan seç —</option>' +
      appState.foodLibrary.map((item) => `
        <option value="${escapeHtml(item.id)}">${escapeHtml(item.name)} (${item.cal100} kcal / 100g${item.approx ? ', təxmini' : ''})</option>
      `).join('');
  }

  function openFoodModal(entry = null) {
    populateFoodLibrarySelect();
    $('foodForm').reset();
    $('foodEntryId').value = entry ? entry.id : '';
    $('foodModalTitle').textContent = entry ? 'Qidanı Redaktə Et' : 'Qida Əlavə Et';
    $('foodApproxBadge').classList.add('hidden');

    if (entry) {
      $('foodName').value = entry.name;
      $('foodMealType').value = entry.mealType;
      $('foodPortion').value = entry.portion;
      $('foodUnit').value = entry.unit || 'g';
      $('foodCalories').value = entry.calories;
      $('foodProtein').value = entry.protein;
      $('foodCarbs').value = entry.carbs;
      $('foodFat').value = entry.fat;
      $('foodTime').value = entry.time || getCurrentTimeStr();
      $('foodCategory').value = entry.category || '';
      $('foodNote').value = entry.note || '';
      $('foodIsFavorite').checked = Boolean(entry.favorite);
      if (entry.approx) $('foodApproxBadge').classList.remove('hidden');
    } else {
      $('foodTime').value = getCurrentTimeStr();
      $('foodPortion').value = 100;
    }
    openModal('foodModal');
  }

  function renderLibraryList() {
    const list = $('libraryList');
    if (!list) return;
    if (!appState.foodLibrary.length) {
      list.innerHTML = '<div class="empty-state">Qida kitabxanası boşdur.</div>';
      return;
    }
    list.innerHTML = appState.foodLibrary.map((item) => `
      <div class="entry-row">
        <div class="entry-main">
          <span class="entry-title">${escapeHtml(item.name)} ${item.approx ? '<span class="mini-label">(təxmini)</span>' : ''}</span>
          <div class="entry-meta">
            <span>${escapeHtml(item.category)}</span>
            <span>• ${item.cal100} kcal/100g</span>
            <span>• P:${item.prot100}g K:${item.carb100}g Y:${item.fat100}g</span>
            <span>• Porsiya: ${item.stdPortion}g</span>
          </div>
        </div>
        <div class="entry-actions">
          <button type="button" class="btn-icon" data-lib-edit="${escapeHtml(item.id)}" aria-label="Redaktə et">✎</button>
          <button type="button" class="btn-icon" data-lib-del="${escapeHtml(item.id)}" aria-label="Sil">🗑</button>
        </div>
      </div>
    `).join('');
  }

  /* ==================== SECTION 3: WATER TRACKER ==================== */
  function renderWater() {
    const sum = getDaySummary(activeDate);
    const goal = appState.goals.water || 2000;
    const pct = goal > 0 ? Math.round((sum.waterMl / goal) * 100) : 0;
    const rem = Math.max(0, goal - sum.waterMl);

    $('waterWaveFill').style.height = `${clamp(pct, 0, 100)}%`;
    $('waterPctDisplay').textContent = `${pct}%`;
    $('waterLitersDisplay').textContent = `${(sum.waterMl / 1000).toFixed(2)} L`;
    $('waterEatenVal').textContent = `${sum.waterMl} ml`;
    $('waterGoalVal').textContent = `${goal} ml`;
    $('waterRemainingVal').textContent = `${rem} ml`;
    $('waterLogCount').textContent = `${sum.waters.length} qeyd`;

    const list = $('waterLogsList');
    if (!sum.waters.length) {
      list.innerHTML = '<div class="empty-state">Bu gün üçün su qeydi yoxdur. Yuxarıdakı sürətli düymələrlə əlavə et.</div>';
    } else {
      list.innerHTML = sum.waters.slice().reverse().map((w) => `
        <div class="entry-row">
          <div class="entry-main">
            <span class="entry-title">💧 +${w.amount} ml</span>
            <span class="entry-meta">${escapeHtml(w.time || '')}</span>
          </div>
          <div class="entry-actions">
            <button type="button" class="btn-icon" data-water-del="${escapeHtml(w.id)}" aria-label="Sil">🗑</button>
          </div>
        </div>
      `).join('');
    }

    const keys = getDateRangeKeys('7d', activeDate);
    const palette = getChartPalette();
    drawChart('waterHistoryChart', 'waterHistoryChartEmpty', {
      type: 'bar',
      unit: 'ml',
      labels: keys.map(formatShortDate),
      series: [{
        name: 'Su qəbulu',
        color: palette.water,
        values: keys.map((k) => getDaySummary(k).waterMl)
      }]
    });
  }

  function addWaterAmount(amountMl) {
    const val = Number(amountMl);
    if (!val || val <= 0) return;
    appState.waterLogs.push({
      id: uid('wat'),
      date: activeDate,
      amount: Math.round(val),
      time: getCurrentTimeStr()
    });
    persist();
    syncDynamicNotifications();
    refreshAllViews();
    showToast(`+${Math.round(val)} ml su əlavə edildi`, 'success');
  }

  /* ==================== SECTION 4: ACTIVITY TRACKER ==================== */
  function renderActivity() {
    const sum = getDaySummary(activeDate);
    const stepGoal = appState.goals.steps || 8000;
    const pct = stepGoal > 0 ? Math.round((sum.steps / stepGoal) * 100) : 0;

    $('actStepsTotal').textContent = sum.steps.toLocaleString('az-AZ');
    $('actStepsGoalText').textContent = `Hədəf: ${stepGoal.toLocaleString('az-AZ')}`;
    $('actDistanceTotal').textContent = `${sum.distanceKm} km`;
    $('actDurationTotal').textContent = `${sum.activityMins} dəq`;
    $('actCaloriesTotal').textContent = `${sum.activities.reduce((s, a) => s + (Number(a.calories) || 0), 0)} kcal`;
    $('actStepsPctBadge').textContent = `${pct}%`;
    $('actStepsProgressBar').style.width = `${clamp(pct, 0, 100)}%`;
    $('actLogsCount').textContent = `${sum.activities.length} qeyd`;

    const list = $('activityLogsList');
    if (!sum.activities.length) {
      list.innerHTML = '<div class="empty-state">Bu gün üçün aktivlik qeydi yoxdur.</div>';
      return;
    }
    list.innerHTML = sum.activities.slice().reverse().map((a) => `
      <div class="entry-row">
        <div class="entry-main">
          <span class="entry-title">${escapeHtml(a.type)}</span>
          <div class="entry-meta">
            <span>${a.duration} dəq</span>
            ${a.distance > 0 ? `<span>• ${a.distance} km</span>` : ''}
            ${a.steps > 0 ? `<span>• ${Number(a.steps).toLocaleString('az-AZ')} addım</span>` : ''}
            ${a.calories > 0 ? `<span>• ~${a.calories} kcal</span>` : ''}
          </div>
          ${a.note ? `<span class="mini-label">${escapeHtml(a.note)}</span>` : ''}
        </div>
        <div class="entry-actions">
          <button type="button" class="btn-icon" data-act-edit="${escapeHtml(a.id)}" aria-label="Redaktə et">✎</button>
          <button type="button" class="btn-icon" data-act-del="${escapeHtml(a.id)}" aria-label="Sil">🗑</button>
        </div>
      </div>
    `).join('');
  }

  function openActivityModal(entry = null) {
    $('activityForm').reset();
    $('activityEntryId').value = entry ? entry.id : '';
    $('activityModalTitle').textContent = entry ? 'Aktivliyi Redaktə Et' : 'Aktivlik Əlavə Et';
    $('actDate').value = entry ? entry.date : activeDate;
    if (entry) {
      $('actType').value = entry.type;
      $('actDuration').value = entry.duration;
      $('actDistance').value = entry.distance;
      $('actSteps').value = entry.steps;
      $('actCalories').value = entry.calories;
      $('actNote').value = entry.note || '';
    }
    openModal('activityModal');
  }

  function addQuickSteps(stepsCount) {
    const val = Math.round(Number(stepsCount));
    if (!val || val <= 0) return;
    const estKm = round1(val * 0.00072);
    const estMins = Math.max(1, Math.round(val / 100));
    const estCals = Math.round(val * 0.04);
    appState.activityLogs.push({
      id: uid('act'),
      date: activeDate,
      type: 'Gəzinti',
      duration: estMins,
      distance: estKm,
      steps: val,
      calories: estCals,
      note: 'Sürətli addım qeydi'
    });
    persist();
    syncDynamicNotifications();
    refreshAllViews();
    showToast(`+${val.toLocaleString('az-AZ')} addım əlavə edildi`, 'success');
  }

  /* ==================== SECTION 5: WORKOUTS, PLANS, STOPWATCH & TIMER ==================== */
  function renderWorkouts() {
    const sum = getDaySummary(activeDate);

    // Weekly stats
    let weekCount = 0;
    const catFreq = {};
    const weekKeys = getDateRangeKeys('7d', activeDate);
    weekKeys.forEach((k) => {
      appState.workoutLogs.filter((w) => w.date === k).forEach(() => { weekCount++; });
    });
    appState.workoutLogs.forEach((w) => {
      catFreq[w.category] = (catFreq[w.category] || 0) + 1;
    });
    const topCat = Object.entries(catFreq).sort((a, b) => b[1] - a[1])[0];

    $('wkWeeklyCount').textContent = String(weekCount);
    $('wkDayMins').textContent = `${sum.workoutMins} dəq`;
    $('wkDayCals').textContent = `${sum.workouts.reduce((s, w) => s + (Number(w.calories) || 0), 0)} kcal`;
    $('wkTopCategory').textContent = topCat ? topCat[0] : '—';

    // Workout History
    const catFilter = $('workoutCatFilter').value;
    const filtered = appState.workoutLogs
      .filter((w) => catFilter === 'all' || w.category === catFilter)
      .slice()
      .sort((a, b) => b.date.localeCompare(a.date));

    const list = $('workoutsList');
    if (!filtered.length) {
      list.innerHTML = '<div class="empty-state">Məşq qeydi yoxdur. "+ Məşq əlavə et" düyməsi ilə əlavə edə bilərsən.</div>';
    } else {
      list.innerHTML = filtered.map((w) => `
        <div class="entry-row">
          <div class="entry-main">
            <span class="entry-title">${escapeHtml(w.name)} <span class="badge">${escapeHtml(w.category)}</span></span>
            <div class="entry-meta">
              <span>${escapeHtml(w.date)}</span>
              <span>• ${w.duration} dəq</span>
              ${w.sets > 0 ? `<span>• ${w.sets}×${w.reps}</span>` : ''}
              ${w.weight > 0 ? `<span>• ${w.weight} kg</span>` : ''}
              ${w.calories > 0 ? `<span>• ~${w.calories} kcal</span>` : ''}
            </div>
            ${w.note ? `<span class="mini-label">${escapeHtml(w.note)}</span>` : ''}
          </div>
          <div class="entry-actions">
            <button type="button" class="btn-icon" data-wk-edit="${escapeHtml(w.id)}" aria-label="Redaktə et">✎</button>
            <button type="button" class="btn-icon" data-wk-del="${escapeHtml(w.id)}" aria-label="Sil">🗑</button>
          </div>
        </div>
      `).join('');
    }

    // Workout Plans
    const plans = appState.workoutPlans.slice().sort((a, b) => a.date.localeCompare(b.date));
    $('workoutPlansCount').textContent = `${plans.length} plan`;
    const planList = $('workoutPlansList');
    if (!plans.length) {
      planList.innerHTML = '<div class="empty-state">Hələ məşq planı yaradılmayıb.</div>';
    } else {
      planList.innerHTML = plans.map((p) => `
        <div class="entry-row">
          <div class="entry-main">
            <span class="entry-title">${p.completed ? '✅ ' : '📌 '}${escapeHtml(p.title)}</span>
            <div class="entry-meta">
              <span>${escapeHtml(p.date)}</span>
              <span>• ${escapeHtml(p.category)}</span>
              <span>• ${p.duration} dəq</span>
            </div>
            ${p.note ? `<span class="mini-label">${escapeHtml(p.note)}</span>` : ''}
          </div>
          <div class="entry-actions">
            <button type="button" class="btn-icon" data-plan-toggle="${escapeHtml(p.id)}" aria-label="Tamamlandı">${p.completed ? '↩' : '✓'}</button>
            <button type="button" class="btn-icon" data-plan-del="${escapeHtml(p.id)}" aria-label="Sil">🗑</button>
          </div>
        </div>
      `).join('');
    }
  }

  function openWorkoutModal(entry = null) {
    $('workoutForm').reset();
    $('workoutEntryId').value = entry ? entry.id : '';
    $('workoutModalTitle').textContent = entry ? 'Məşqi Redaktə Et' : 'Məşq Əlavə Et';
    $('wkDate').value = entry ? entry.date : activeDate;
    if (entry) {
      $('wkName').value = entry.name;
      $('wkCategory').value = entry.category;
      $('wkDuration').value = entry.duration;
      $('wkSets').value = entry.sets;
      $('wkReps').value = entry.reps;
      $('wkWeight').value = entry.weight;
      $('wkCalories').value = entry.calories;
      $('wkNote').value = entry.note || '';
    }
    openModal('workoutModal');
  }

  // Stopwatch & Timer Engine
  const Stopwatch = {
    elapsedMs: 0,
    startTs: 0,
    intervalId: null,
    running: false,
    format(ms) {
      const totalSec = Math.floor(ms / 1000);
      const h = String(Math.floor(totalSec / 3600)).padStart(2, '0');
      const m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
      const s = String(totalSec % 60).padStart(2, '0');
      return `${h}:${m}:${s}`;
    },
    updateUi() {
      const current = this.running ? this.elapsedMs + (Date.now() - this.startTs) : this.elapsedMs;
      $('stopwatchDisplay').textContent = this.format(current);
    },
    start() {
      if (this.running) return;
      this.running = true;
      this.startTs = Date.now();
      this.intervalId = window.setInterval(() => this.updateUi(), 200);
      $('stopwatchStateBadge').textContent = 'İşləyir';
      $('swStartBtn').disabled = true;
      $('swPauseBtn').disabled = false;
      $('swResumeBtn').classList.add('hidden');
    },
    pause() {
      if (!this.running) return;
      this.elapsedMs += Date.now() - this.startTs;
      this.running = false;
      window.clearInterval(this.intervalId);
      this.updateUi();
      $('stopwatchStateBadge').textContent = 'Dayandırılıb';
      $('swPauseBtn').disabled = true;
      $('swResumeBtn').classList.remove('hidden');
    },
    resume() {
      this.start();
    },
    reset() {
      this.running = false;
      window.clearInterval(this.intervalId);
      this.elapsedMs = 0;
      this.updateUi();
      $('stopwatchStateBadge').textContent = 'Hazır';
      $('swStartBtn').disabled = false;
      $('swPauseBtn').disabled = true;
      $('swResumeBtn').classList.add('hidden');
    }
  };

  function playGentleChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(660, ctx.currentTime);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.6);
    } catch (e) {
      // AudioContext blocked or unsupported
    }
  }

  const CountdownTimer = {
    remainingMs: 60000,
    endTs: 0,
    intervalId: null,
    running: false,
    format(ms) {
      const totalSec = Math.max(0, Math.ceil(ms / 1000));
      const m = String(Math.floor(totalSec / 60)).padStart(2, '0');
      const s = String(totalSec % 60).padStart(2, '0');
      return `${m}:${s}`;
    },
    readInputs() {
      const mins = Math.max(0, Number($('timerMinutesInput').value) || 0);
      const secs = clamp(Number($('timerSecondsInput').value) || 0, 0, 59);
      return (mins * 60 + secs) * 1000;
    },
    setSeconds(totalSec) {
      this.reset(false);
      $('timerMinutesInput').value = String(Math.floor(totalSec / 60));
      $('timerSecondsInput').value = String(totalSec % 60);
      this.remainingMs = totalSec * 1000;
      $('timerDisplay').textContent = this.format(this.remainingMs);
    },
    tick() {
      const left = this.endTs - Date.now();
      if (left <= 0) {
        this.running = false;
        window.clearInterval(this.intervalId);
        this.remainingMs = 0;
        $('timerDisplay').textContent = '00:00';
        $('timerStateBadge').textContent = 'Bitdi!';
        $('tmStartBtn').disabled = false;
        $('tmPauseBtn').disabled = true;
        $('tmResumeBtn').classList.add('hidden');
        playGentleChime();
        showToast('Məşq taymeri bitdi!', 'success');
        return;
      }
      this.remainingMs = left;
      $('timerDisplay').textContent = this.format(left);
    },
    start() {
      if (this.running) return;
      const ms = this.readInputs();
      if (ms <= 0) {
        showToast('Taymer üçün müsbət vaxt seç.', 'error');
        return;
      }
      this.remainingMs = ms;
      this.run();
    },
    run() {
      this.running = true;
      this.endTs = Date.now() + this.remainingMs;
      this.intervalId = window.setInterval(() => this.tick(), 200);
      this.tick();
      $('timerStateBadge').textContent = 'İşləyir';
      $('tmStartBtn').disabled = true;
      $('tmPauseBtn').disabled = false;
      $('tmResumeBtn').classList.add('hidden');
    },
    pause() {
      if (!this.running) return;
      this.remainingMs = Math.max(0, this.endTs - Date.now());
      this.running = false;
      window.clearInterval(this.intervalId);
      $('timerDisplay').textContent = this.format(this.remainingMs);
      $('timerStateBadge').textContent = 'Pause';
      $('tmPauseBtn').disabled = true;
      $('tmResumeBtn').classList.remove('hidden');
    },
    resume() {
      if (this.remainingMs > 0) this.run();
    },
    reset(updateDisplay = true) {
      this.running = false;
      window.clearInterval(this.intervalId);
      this.remainingMs = this.readInputs();
      if (updateDisplay) $('timerDisplay').textContent = this.format(this.remainingMs);
      $('timerStateBadge').textContent = 'Hazır';
      $('tmStartBtn').disabled = false;
      $('tmPauseBtn').disabled = true;
      $('tmResumeBtn').classList.add('hidden');
    }
  };

  /* ==================== SECTION 6: BODY & WEIGHT ==================== */
  function renderBody() {
    const sorted = appState.bodyLogs.slice().sort((a, b) => a.date.localeCompare(b.date));
    const latest = sorted.length ? sorted[sorted.length - 1] : null;
    const prev = sorted.length > 1 ? sorted[sorted.length - 2] : null;
    const currentW = latest ? Number(latest.weight) : Number(appState.profile.weight);

    $('bodyCurrentWeight').textContent = currentW ? `${round1(currentW)} kg` : '—';
    $('bodyPrevWeight').textContent = prev ? `${round1(prev.weight)} kg` : '—';
    if (latest && prev) {
      const diff = round1(latest.weight - prev.weight);
      $('bodyWeightDiff').textContent = `${diff > 0 ? '+' : ''}${diff} kg`;
    } else {
      $('bodyWeightDiff').textContent = '—';
    }

    const h = appState.profile.height ? `${appState.profile.height} cm` : '—';
    const tw = appState.profile.targetWeight ? `${appState.profile.targetWeight} kg` : 'Təyin edilməyib';
    $('bodyHeightTarget').textContent = `${h} / ${tw}`;

    const isMinor = Number(appState.profile.age) > 0 && Number(appState.profile.age) < 18;
    const bmiCard = $('bodyBmiCard');
    if (isMinor) {
      $('bodyBmiVal').textContent = 'Göstərilmir';
      $('bodyBmiNote').textContent = '18 yaşdan aşağı istifadəçilərə böyüklər üçün BMI kateqoriyaları tətbiq edilmir.';
      bmiCard.classList.remove('hidden');
    } else {
      const bmi = Calc.computeBmi(currentW, appState.profile.height);
      $('bodyBmiVal').textContent = bmi ? String(bmi) : '—';
      $('bodyBmiNote').textContent = 'Yalnız məlumatlandırıcıdır, tibbi diaqnoz deyil.';
    }

    // History Table
    const tbody = $('bodyHistoryTableBody');
    if (!sorted.length) {
      tbody.innerHTML = '<tr><td colspan="7" class="empty-state">Ölçmə tarixçəsi boşdur.</td></tr>';
    } else {
      tbody.innerHTML = sorted.slice().reverse().map((b) => `
        <tr>
          <td>${escapeHtml(b.date)}</td>
          <td><strong>${round1(b.weight)} kg</strong></td>
          <td>${b.waist ? `${b.waist} cm` : '—'}</td>
          <td>${b.belly ? `${b.belly} cm` : '—'}</td>
          <td>${b.thigh ? `${b.thigh} cm` : '—'}</td>
          <td>${b.arm ? `${b.arm} cm` : '—'}</td>
          <td><button type="button" class="btn btn-ghost btn-xs" data-body-del="${escapeHtml(b.id)}">Sil</button></td>
        </tr>
      `).join('');
    }

    renderBodyWeightChart();
  }

  function renderBodyWeightChart() {
    const keys = getDateRangeKeys(weightChartRange, activeDate);
    const keySet = new Set(keys);
    const logs = appState.bodyLogs
      .filter((b) => keySet.has(b.date))
      .sort((a, b) => a.date.localeCompare(b.date));
    const palette = getChartPalette();

    drawChart('bodyWeightChart', 'bodyWeightChartEmpty', {
      type: 'line',
      unit: 'kg',
      beginAtZero: false,
      labels: logs.map((l) => formatShortDate(l.date)),
      series: [{
        name: 'Çəki',
        color: palette.accent,
        values: logs.map((l) => Number(l.weight))
      }]
    });
  }

  /* ==================== SECTION 7: HABITS ==================== */
  function renderHabits() {
    const sum = getDaySummary(activeDate);
    $('habitDailyPct').textContent = `${sum.habitPct}%`;
    $('habitTotalCount').textContent = String(appState.habits.length);
    $('habitDayLabel').textContent = formatShortDate(activeDate);

    // Weekly avg
    let weekSumPct = 0;
    for (let i = 0; i < 7; i++) {
      weekSumPct += getDaySummary(shiftDateKey(activeDate, -i)).habitPct;
    }
    $('habitWeeklyPct').textContent = `${Math.round(weekSumPct / 7)}%`;

    const list = $('habitsChecklist');
    if (!appState.habits.length) {
      list.innerHTML = '<div class="empty-state">Hələ vərdiş əlavə edilməyib. "+ Yeni vərdiş" düyməsini sıx.</div>';
    } else {
      const doneSet = new Set(sum.completedHabits);
      list.innerHTML = appState.habits.map((h) => {
        const isDone = doneSet.has(h.id);
        return `
          <div class="habit-item ${isDone ? 'completed' : ''}">
            <button type="button" class="habit-toggle-btn" data-habit-toggle="${escapeHtml(h.id)}" aria-pressed="${isDone}">
              <span class="habit-check-box" aria-hidden="true">${isDone ? '✓' : ''}</span>
              <span>${escapeHtml(h.icon || '✦')} ${escapeHtml(h.name)}</span>
            </button>
            <button type="button" class="btn-icon" data-habit-del="${escapeHtml(h.id)}" aria-label="Vərdişi sil">🗑</button>
          </div>
        `;
      }).join('');
    }

    renderHabitCalendar();
  }

  function renderHabitCalendar() {
    const year = habitCalDate.getFullYear();
    const month = habitCalDate.getMonth();
    $('habitCalMonthLabel').textContent = `${AZ_MONTHS[month]} ${year}`;

    const firstDay = new Date(year, month, 1);
    const startOffset = (firstDay.getDay() + 6) % 7; // Monday = 0
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const todayKey = getLocalDateKey();

    let html = '';
    for (let i = 0; i < startOffset; i++) {
      html += '<div class="cal-day empty"></div>';
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const key = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const pct = getDaySummary(key).habitPct;
      let lvl = 'lvl-0';
      if (pct === 100) lvl = 'lvl-3';
      else if (pct >= 50) lvl = 'lvl-2';
      else if (pct > 0) lvl = 'lvl-1';

      const classes = ['cal-day', lvl];
      if (key === activeDate) classes.push('selected');
      if (key === todayKey) classes.push('today');
      html += `<button type="button" class="${classes.join(' ')}" data-habit-cal-day="${key}" title="${key}: ${pct}%">${d}</button>`;
    }
    $('habitCalendarGrid').innerHTML = html;
  }

  /* ==================== SECTION 8: SLEEP TRACKER ==================== */
  function renderSleep() {
    const sum = getDaySummary(activeDate);
    $('sleepDayDuration').textContent = sum.sleepEntry ? formatHoursMins(sum.sleepHours) : 'Qeyd yoxdur';
    $('sleepGoalDisplay').textContent = `${appState.goals.sleep} saat`;

    const last7 = getDateRangeKeys('7d', activeDate)
      .map((k) => getDaySummary(k).sleepHours)
      .filter((h) => h > 0);
    $('sleepWeekAvg').textContent = last7.length
      ? `${round1(last7.reduce((a, b) => a + b, 0) / last7.length)} saat`
      : '—';

    const sorted = appState.sleepLogs.slice().sort((a, b) => b.date.localeCompare(a.date));
    const list = $('sleepLogsList');
    if (!sorted.length) {
      list.innerHTML = '<div class="empty-state">Yuxu qeydi yoxdur. "+ Yuxu qeydi" düyməsi ilə əlavə et.</div>';
    } else {
      list.innerHTML = sorted.map((s) => `
        <div class="entry-row">
          <div class="entry-main">
            <span class="entry-title">🌙 ${formatHoursMins(s.durationHours)} <span class="badge">${escapeHtml(s.quality)}</span></span>
            <div class="entry-meta">
              <span>${escapeHtml(s.date)}</span>
              <span>• ${escapeHtml(s.bedtime)} → ${escapeHtml(s.waketime)}</span>
            </div>
            ${s.note ? `<span class="mini-label">${escapeHtml(s.note)}</span>` : ''}
          </div>
          <div class="entry-actions">
            <button type="button" class="btn-icon" data-sleep-edit="${escapeHtml(s.id)}" aria-label="Redaktə et">✎</button>
            <button type="button" class="btn-icon" data-sleep-del="${escapeHtml(s.id)}" aria-label="Sil">🗑</button>
          </div>
        </div>
      `).join('');
    }

    renderSleepChart();
  }

  function renderSleepChart() {
    const keys = getDateRangeKeys(sleepChartRange, activeDate);
    const palette = getChartPalette();
    drawChart('sleepChart', 'sleepChartEmpty', {
      type: 'bar',
      unit: 'saat',
      labels: keys.map(formatShortDate),
      series: [{
        name: 'Yuxu',
        color: palette.sleep,
        values: keys.map((k) => getDaySummary(k).sleepHours)
      }]
    });
  }

  function openSleepModal(entry = null) {
    $('sleepForm').reset();
    $('sleepEntryId').value = entry ? entry.id : '';
    $('sleepModalTitle').textContent = entry ? 'Yuxu Qeydini Redaktə Et' : 'Yuxu Qeydi';
    $('sleepDateInput').value = entry ? entry.date : activeDate;
    $('sleepBedtimeInput').value = entry ? entry.bedtime : '23:00';
    $('sleepWaketimeInput').value = entry ? entry.waketime : '07:00';
    $('sleepQualityInput').value = entry ? entry.quality : 'Yaxşı';
    $('sleepNoteInput').value = entry ? (entry.note || '') : '';
    updateSleepPreview();
    openModal('sleepModal');
  }

  function updateSleepPreview() {
    const h = calcSleepHours($('sleepBedtimeInput').value, $('sleepWaketimeInput').value);
    $('sleepCalcPreview').textContent = formatHoursMins(h);
  }

  /* ==================== SECTION 9: CALENDAR & PLANNER ==================== */
  function renderPlanner() {
    const year = plannerCalDate.getFullYear();
    const month = plannerCalDate.getMonth();
    $('plannerMonthLabel').textContent = `${AZ_MONTHS[month]} ${year}`;

    const firstDay = new Date(year, month, 1);
    const startOffset = (firstDay.getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const todayKey = getLocalDateKey();

    let html = '';
    for (let i = 0; i < startOffset; i++) {
      html += '<div class="cal-day empty"></div>';
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const key = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const s = getDaySummary(key);
      const dots = [];
      if (s.foods.length) dots.push('<span class="dot-protein"></span>');
      if (s.workouts.length || s.plans.length) dots.push('<span class="dot-workout"></span>');
      if (s.waterMl > 0) dots.push('<span class="dot-water"></span>');
      if (s.completedHabits.length) dots.push('<span class="dot-habits"></span>');

      const classes = ['cal-day'];
      if (key === plannerSelectedDate) classes.push('selected');
      if (key === todayKey) classes.push('today');

      html += `
        <button type="button" class="${classes.join(' ')}" data-planner-day="${key}">
          <span>${d}</span>
          <div class="cal-dots">${dots.join('')}</div>
        </button>
      `;
    }
    $('plannerCalendarGrid').innerHTML = html;
    renderPlannerDayDetails(plannerSelectedDate);
  }

  function renderPlannerDayDetails(dateKey) {
    plannerSelectedDate = dateKey;
    $('plannerSelectedDateTitle').textContent = formatDateAz(dateKey);
    const s = getDaySummary(dateKey);

    const blocks = [
      { title: '🥗 Qidalanma', text: s.foods.length ? `${s.caloriesEaten} kcal (P: ${s.protein}g, K: ${s.carbs}g, Y: ${s.fat}g) — ${s.foods.length} qeyd` : 'Qida qeydi yoxdur' },
      { title: '💧 Su qəbulu', text: s.waterMl > 0 ? `${s.waterMl} ml / ${appState.goals.water} ml` : 'Su qeydi yoxdur' },
      { title: '👟 Fiziki aktivlik', text: (s.steps > 0 || s.activityMins > 0) ? `${s.steps.toLocaleString('az-AZ')} addım • ${s.activityMins} dəq • ${s.distanceKm} km` : 'Aktivlik qeydi yoxdur' },
      { title: '🏋️ Məşqlər & Planlar', text: (s.workouts.length || s.plans.length)
        ? `${s.workouts.length} tamamlanmış məşq (${s.workoutMins} dəq), ${s.plans.length} plan: ${s.plans.map((p) => p.title).join(', ')}`
        : 'Məşq və ya plan yoxdur' },
      { title: '⚖️ Çəki ölçməsi', text: s.body.length ? `${round1(s.body[s.body.length - 1].weight)} kg` : 'Ölçmə yoxdur' },
      { title: '🌙 Yuxu', text: s.sleepEntry ? `${formatHoursMins(s.sleepHours)} (${s.sleepEntry.quality})` : 'Yuxu qeydi yoxdur' },
      { title: '✦ Vərdişlər', text: `${s.completedHabits.length} / ${s.habitTotal} tamamlandı (${s.habitPct}%)` }
    ];

    $('plannerDaySummary').innerHTML = blocks.map((b) => `
      <div class="planner-summary-block">
        <h4>${b.title}</h4>
        <p>${escapeHtml(b.text)}</p>
      </div>
    `).join('');
  }

  /* ==================== SECTION 10: ANALYTICS (14 REAL CHARTS) ==================== */
  function renderAnalytics() {
    const keys = getDateRangeKeys(analyticsRange, activeDate);
    const summaries = keys.map((k) => getDaySummary(k));
    const labels = keys.map(formatShortDate);
    const palette = getChartPalette();

    // 1. Daily Calorie Intake
    drawChart('chartCalIntake', 'emptyCalIntake', {
      type: 'bar',
      unit: 'kcal',
      labels,
      series: [{ name: 'Qəbul', color: palette.accent, values: summaries.map((s) => s.caloriesEaten) }]
    });

    // 2. Daily Estimated Burned Calories
    drawChart('chartCalBurned', 'emptyCalBurned', {
      type: 'bar',
      unit: 'kcal',
      labels,
      series: [{ name: 'Sərf', color: palette.workout, values: summaries.map((s) => s.totalBurned) }]
    });

    // 3. Weekly Calorie Comparison (last 7 days or selected range grouped)
    const compKeys = keys.slice(-7);
    const compSums = compKeys.map((k) => getDaySummary(k));
    drawChart('chartWeeklyCalCompare', 'emptyWeeklyCalCompare', {
      type: 'bar',
      unit: 'kcal',
      labels: compKeys.map(formatShortDate),
      series: [
        { name: 'Qəbul', color: palette.accent, values: compSums.map((s) => s.caloriesEaten) },
        { name: 'Sərf', color: palette.workout, values: compSums.map((s) => s.totalBurned) }
      ]
    });

    // 4. Monthly Calorie Statistics (grouped by YYYY-MM)
    const monthBuckets = new Map();
    summaries.forEach((s) => {
      const ym = s.dateKey.slice(0, 7);
      if (!monthBuckets.has(ym)) monthBuckets.set(ym, []);
      if (s.caloriesEaten > 0) monthBuckets.get(ym).push(s.caloriesEaten);
    });
    const mLabels = [];
    const mVals = [];
    monthBuckets.forEach((vals, ym) => {
      const [, m] = ym.split('-').map(Number);
      mLabels.push(AZ_MONTHS[(m || 1) - 1].slice(0, 3));
      mVals.push(vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : 0);
    });
    drawChart('chartMonthlyCal', 'emptyMonthlyCal', {
      type: 'bar',
      unit: 'kcal/gün',
      labels: mLabels,
      series: [{ name: 'Aylıq orta', color: palette.accent2, values: mVals }]
    });

    // 5. Protein
    drawChart('chartProtein', 'emptyProtein', {
      type: 'line',
      unit: 'g',
      labels,
      series: [{ name: 'Protein', color: palette.protein, values: summaries.map((s) => s.protein) }]
    });

    // 6. Carbs
    drawChart('chartCarbs', 'emptyCarbs', {
      type: 'line',
      unit: 'g',
      labels,
      series: [{ name: 'Karbohidrat', color: palette.carbs, values: summaries.map((s) => s.carbs) }]
    });

    // 7. Fat
    drawChart('chartFat', 'emptyFat', {
      type: 'line',
      unit: 'g',
      labels,
      series: [{ name: 'Yağ', color: palette.fat, values: summaries.map((s) => s.fat) }]
    });

    // 8. Water
    drawChart('chartWater', 'emptyWater', {
      type: 'bar',
      unit: 'ml',
      labels,
      series: [{ name: 'Su', color: palette.water, values: summaries.map((s) => s.waterMl) }]
    });

    // 9. Steps
    drawChart('chartSteps', 'emptySteps', {
      type: 'bar',
      unit: 'addım',
      labels,
      series: [{ name: 'Addım', color: palette.steps, values: summaries.map((s) => s.steps) }]
    });

    // 10. Activity Duration
    drawChart('chartActivityMins', 'emptyActivityMins', {
      type: 'line',
      unit: 'dəq',
      labels,
      series: [{ name: 'Aktivlik', color: palette.accent2, values: summaries.map((s) => s.activityMins) }]
    });

    // 11. Workout Statistics
    drawChart('chartWorkouts', 'emptyWorkouts', {
      type: 'bar',
      unit: 'dəq',
      labels,
      series: [{ name: 'Məşq', color: palette.workout, values: summaries.map((s) => s.workoutMins) }]
    });

    // 12. Weight Change
    const keySet = new Set(keys);
    const wLogs = appState.bodyLogs.filter((b) => keySet.has(b.date)).sort((a, b) => a.date.localeCompare(b.date));
    drawChart('chartWeight', 'emptyWeight', {
      type: 'line',
      unit: 'kg',
      beginAtZero: false,
      labels: wLogs.map((b) => formatShortDate(b.date)),
      series: [{ name: 'Çəki', color: palette.accent, values: wLogs.map((b) => Number(b.weight)) }]
    });

    // 13. Sleep Duration
    drawChart('chartSleep', 'emptySleep', {
      type: 'bar',
      unit: 'saat',
      labels,
      series: [{ name: 'Yuxu', color: palette.sleep, values: summaries.map((s) => s.sleepHours) }]
    });

    // 14. Habits Completion %
    drawChart('chartHabits', 'emptyHabits', {
      type: 'line',
      unit: '%',
      labels,
      series: [{ name: 'Vərdişlər', color: palette.habits, values: summaries.map((s) => s.habitPct) }]
    });
  }

  /* ==================== SECTION 12: SETTINGS ==================== */
  function renderSettings() {
    const p = appState.profile;
    const g = appState.goals;
    $('setName').value = p.name || '';
    $('setAge').value = p.age || '';
    $('setHeight').value = p.height || '';
    $('setWeight').value = p.weight || '';
    $('setTargetWeight').value = p.targetWeight || '';
    $('setActivityLevel').value = p.activityLevel || 'moderate';
    $('setExperience').value = p.experience || 'beginner';
    $('setDietPref').value = p.dietPreference || 'balanced';
    $('setGoal').value = p.workoutGoal || 'maintain';
    $('setPin').value = '';

    updateUnder18Controls('setAge', 'setGoal', 'setTargetWeightGroup');

    $('setCalGoal').value = g.calories;
    $('setProteinGoal').value = g.protein;
    $('setCarbsGoal').value = g.carbs;
    $('setFatGoal').value = g.fat;
    $('setWaterGoal').value = g.water;
    $('setStepGoal').value = g.steps;
    $('setSleepGoal').value = g.sleep;

    const est = Calc.computeRecommendedGoals(p);
    $('settingsBmrInfo').textContent = est.bmr > 0
      ? `Təxmini BMR: ~${est.bmr} kcal • Təxmini TDEE: ~${est.tdee} kcal (tibbi diaqnoz deyil).`
      : 'BMR/TDEE hesablaması üçün yaş, boy və çəki daxil et.';

    $('setThemeSelect').value = appState.settings.theme;
    $('toggleAnimations').checked = Boolean(appState.settings.animations);
    $('toggleNotifications').checked = Boolean(appState.settings.notifications);
  }

  function updateUnder18Controls(ageInputId, goalSelectId, targetWeightGroupId, noticeId = null) {
    const age = Number($(ageInputId).value);
    const isMinor = age > 0 && age < 18;
    const goalSel = $(goalSelectId);
    if (goalSel) {
      const deficitOpt = goalSel.querySelector('option[data-adult-only="true"]');
      if (deficitOpt) {
        deficitOpt.disabled = isMinor;
        if (isMinor && goalSel.value === 'deficit') goalSel.value = 'maintain';
      }
    }
    const twGroup = $(targetWeightGroupId);
    if (twGroup) twGroup.classList.toggle('hidden', isMinor);
    if (noticeId) $(noticeId).classList.toggle('hidden', !isMinor);
  }

  /* ==================== CSV & JSON EXPORT / IMPORT ==================== */
  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function toCsv(headers, rows) {
    const esc = (v) => {
      const s = String(v ?? '');
      return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    const lines = [headers.map(esc).join(',')];
    rows.forEach((r) => lines.push(r.map(esc).join(',')));
    return `\uFEFF${lines.join('\n')}`;
  }

  function exportCsvDataset(kind) {
    const dateStamp = getLocalDateKey();
    let csv = '';
    if (kind === 'nutrition') {
      csv = toCsv(
        ['Tarix', 'Saat', 'Yemək', 'Məhsul', 'Porsiya', 'Vahid', 'Kalori', 'Protein(g)', 'Karb(g)', 'Yağ(g)', 'Qeyd'],
        appState.foodLogs.map((f) => [f.date, f.time, MEAL_LABELS[f.mealType] || f.mealType, f.name, f.portion, f.unit, f.calories, f.protein, f.carbs, f.fat, f.note || ''])
      );
    } else if (kind === 'calories' || kind === 'macros') {
      const dates = Array.from(new Set(appState.foodLogs.map((f) => f.date))).sort();
      if (kind === 'calories') {
        csv = toCsv(
          ['Tarix', 'Qəbul_Kalori', 'Sərf_Kalori_Təxmini', 'Hədəf_Kalori'],
          dates.map((d) => {
            const s = getDaySummary(d);
            return [d, s.caloriesEaten, s.totalBurned, appState.goals.calories];
          })
        );
      } else {
        csv = toCsv(
          ['Tarix', 'Protein(g)', 'Karbohidrat(g)', 'Yağ(g)'],
          dates.map((d) => {
            const s = getDaySummary(d);
            return [d, s.protein, s.carbs, s.fat];
          })
        );
      }
    } else if (kind === 'water') {
      csv = toCsv(['Tarix', 'Saat', 'Miqdar(ml)'], appState.waterLogs.map((w) => [w.date, w.time || '', w.amount]));
    } else if (kind === 'workouts') {
      csv = toCsv(
        ['Tarix', 'Məşq', 'Kateqoriya', 'Müddət(dəq)', 'Set', 'Təkrar', 'Çəki(kg)', 'Kalori(təxmini)', 'Qeyd'],
        appState.workoutLogs.map((w) => [w.date, w.name, w.category, w.duration, w.sets, w.reps, w.weight, w.calories, w.note || ''])
      );
    } else if (kind === 'activity') {
      csv = toCsv(
        ['Tarix', 'Növ', 'Müddət(dəq)', 'Məsafə(km)', 'Addım', 'Kalori(təxmini)', 'Qeyd'],
        appState.activityLogs.map((a) => [a.date, a.type, a.duration, a.distance, a.steps, a.calories, a.note || ''])
      );
    } else if (kind === 'body') {
      csv = toCsv(
        ['Tarix', 'Çəki(kg)', 'Bel(cm)', 'Qarın(cm)', 'Bud(cm)', 'Qol(cm)'],
        appState.bodyLogs.map((b) => [b.date, b.weight, b.waist || '', b.belly || '', b.thigh || '', b.arm || ''])
      );
    } else if (kind === 'sleep') {
      csv = toCsv(
        ['Tarix', 'Yatma', 'Oyanma', 'Müddət(saat)', 'Keyfiyyət', 'Qeyd'],
        appState.sleepLogs.map((s) => [s.date, s.bedtime, s.waketime, s.durationHours, s.quality, s.note || ''])
      );
    } else if (kind === 'habits') {
      const dates = Object.keys(appState.habitLogs).sort();
      csv = toCsv(
        ['Tarix', 'Tamamlanan_Say', 'Ümumi_Say', 'Faiz'],
        dates.map((d) => {
          const s = getDaySummary(d);
          return [d, s.completedHabits.length, s.habitTotal, `${s.habitPct}%`];
        })
      );
    }
    downloadFile(`fatime_fitness_${kind}_${dateStamp}.csv`, csv, 'text/csv;charset=utf-8;');
    showToast(`${kind.toUpperCase()} CSV faylı yükləndi`, 'success');
  }

  function exportJsonBackup() {
    const payload = JSON.stringify(appState, null, 2);
    downloadFile(`fatime_fitness_backup_${getLocalDateKey()}.json`, payload, 'application/json;charset=utf-8;');
    showToast('Tam JSON ehtiyat nüsxəsi yükləndi', 'success');
  }

  function importJsonBackup(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        if (
          !parsed ||
          typeof parsed !== 'object' ||
          !parsed.profile ||
          !parsed.goals ||
          !Array.isArray(parsed.foodLogs) ||
          !Array.isArray(parsed.waterLogs) ||
          !Array.isArray(parsed.workoutLogs)
        ) {
          throw new Error('Invalid schema');
        }
        const merged = createEmptyState();
        Object.assign(merged, parsed);
        merged.profile = { ...createEmptyState().profile, ...parsed.profile };
        merged.goals = { ...createEmptyState().goals, ...parsed.goals };
        merged.settings = { ...createEmptyState().settings, ...(parsed.settings || {}) };
        merged.onboarded = true;
        if (!merged.pinHash) merged.pinHash = appState.pinHash;

        appState = merged;
        persist();
        applyTheme(appState.settings.theme, true);
        applyAnimationPref();
        refreshAllViews();
        showToast('JSON ehtiyat nüsxəsi uğurla bərpa edildi!', 'success');
      } catch (err) {
        showToast('Yanlış və ya zədələnmiş JSON faylı. Bərpa ləğv edildi.', 'error');
      }
    };
    reader.onerror = () => showToast('Fayl oxuna bilmədi.', 'error');
    reader.readAsText(file);
  }

  /* ==================== DEMO DATA GENERATOR ==================== */
  function loadDemoDataset() {
    const baseWeight = Number(appState.profile.weight) || 60;
    const today = getLocalDateKey();

    appState.foodLogs = [];
    appState.waterLogs = [];
    appState.activityLogs = [];
    appState.workoutLogs = [];
    appState.workoutPlans = [];
    appState.bodyLogs = [];
    appState.sleepLogs = [];
    appState.habitLogs = {};

    const sampleMeals = [
      { mealType: 'breakfast', name: 'Yulaf sıyığı və banan', portion: 220, unit: 'g', calories: 290, protein: 9, carbs: 51, fat: 5, time: '08:30', favorite: true },
      { mealType: 'lunch', name: 'Toyuq filesi və qreçka', portion: 320, unit: 'g', calories: 460, protein: 46, carbs: 38, fat: 9, time: '13:15', favorite: true },
      { mealType: 'snack', name: 'Qatıq və badam', portion: 180, unit: 'g', calories: 245, protein: 12, carbs: 14, fat: 16, time: '16:30', favorite: false },
      { mealType: 'dinner', name: 'Qızılbalıq və salat', portion: 280, unit: 'g', calories: 390, protein: 32, carbs: 12, fat: 22, time: '19:45', favorite: false }
    ];

    const wkCatalog = [
      { name: 'Full Body Pilates', category: 'Pilates', duration: 40, sets: 0, reps: 0, weight: 0, calories: 210 },
      { name: 'Strength Upper Body', category: 'Upper Body', duration: 45, sets: 4, reps: 12, weight: 6, calories: 260 },
      { name: 'Səhər Yoga Axını', category: 'Yoga', duration: 30, sets: 0, reps: 0, weight: 0, calories: 130 },
      { name: 'Lower Body Sculpt', category: 'Lower Body', duration: 45, sets: 4, reps: 15, weight: 8, calories: 290 },
      { name: 'Cardio & Abs', category: 'Cardio', duration: 35, sets: 3, reps: 20, weight: 0, calories: 280 }
    ];

    for (let i = 13; i >= 0; i--) {
      const dKey = shiftDateKey(today, -i);
      const wave = (i % 4) - 1.5;

      sampleMeals.forEach((m, idx) => {
        if (i === 0 && idx === 3) return;
        appState.foodLogs.push({
          id: uid('demo_f'),
          date: dKey,
          mealType: m.mealType,
          name: m.name,
          portion: m.portion,
          unit: m.unit,
          calories: Math.round(m.calories + wave * 18),
          protein: round1(m.protein + (idx === 1 ? wave : 0)),
          carbs: round1(m.carbs + wave * 2),
          fat: round1(m.fat),
          time: m.time,
          category: 'Demo',
          note: 'Demo qeydi',
          favorite: m.favorite,
          approx: true
        });
      });

      const waterCups = i === 0 ? 5 : 6 + (i % 3);
      for (let c = 0; c < waterCups; c++) {
        appState.waterLogs.push({
          id: uid('demo_w'),
          date: dKey,
          amount: 250,
          time: `${String(9 + c * 2).padStart(2, '0')}:00`
        });
      }

      const steps = 6200 + ((13 - i) * 280) + (i % 3) * 650;
      appState.activityLogs.push({
        id: uid('demo_a'),
        date: dKey,
        type: 'Gəzinti',
        duration: Math.round(steps / 110),
        distance: round1(steps * 0.00072),
        steps,
        calories: Math.round(steps * 0.04),
        note: 'Demo gəzinti'
      });

      if (i % 2 === 0) {
        const wk = wkCatalog[i % wkCatalog.length];
        appState.workoutLogs.push({
          id: uid('demo_wk'),
          date: dKey,
          ...wk,
          note: 'Demo məşq'
        });
      }

      if (i % 3 === 0) {
        appState.bodyLogs.push({
          id: uid('demo_b'),
          date: dKey,
          weight: round1(baseWeight + (i - 6) * 0.08),
          waist: 68,
          belly: 74,
          thigh: 52,
          arm: 26
        });
      }

      const wakeH = 7 + (i % 2 === 0 ? 0 : 1);
      const bedtime = i % 3 === 0 ? '23:30' : '23:00';
      const waketime = `0${wakeH}:${i % 2 === 0 ? '15' : '00'}`;
      appState.sleepLogs.push({
        id: uid('demo_s'),
        date: dKey,
        bedtime,
        waketime,
        durationHours: calcSleepHours(bedtime, waketime),
        quality: i % 3 === 0 ? 'Orta' : 'Yaxşı',
        note: 'Demo yuxu qeydi'
      });

      const doneCount = Math.min(appState.habits.length, 3 + ((13 - i) % 4));
      appState.habitLogs[dKey] = appState.habits.slice(0, doneCount).map((h) => h.id);
    }

    // Add 2 upcoming plans
    appState.workoutPlans.push(
      { id: uid('plan'), date: shiftDateKey(today, 1), title: 'Səhər Pilates', category: 'Pilates', duration: 35, note: 'Mat məşqi', completed: false },
      { id: uid('plan'), date: shiftDateKey(today, 2), title: 'Full Body Strength', category: 'Full Body', duration: 45, note: 'Yüngül qantellərlə', completed: false }
    );

    persist();
    syncDynamicNotifications();
    refreshAllViews();
    showToast('14 günlük demo məlumatları yükləndi!', 'success');
  }

  /* ==================== RENDER COORDINATOR ==================== */
  function renderSection(sectionName) {
    renderHeader();
    if (sectionName === 'dashboard') renderDashboard();
    else if (sectionName === 'nutrition') renderNutrition();
    else if (sectionName === 'water') renderWater();
    else if (sectionName === 'activity') renderActivity();
    else if (sectionName === 'workouts') renderWorkouts();
    else if (sectionName === 'body') renderBody();
    else if (sectionName === 'habits') renderHabits();
    else if (sectionName === 'sleep') renderSleep();
    else if (sectionName === 'planner') renderPlanner();
    else if (sectionName === 'analytics') renderAnalytics();
    else if (sectionName === 'settings') renderSettings();
  }

  function renderActiveCharts() {
    if (activeSection === 'dashboard') renderDashboardQuickChart();
    else if (activeSection === 'nutrition') renderNutritionMacroChart();
    else if (activeSection === 'water') renderWater();
    else if (activeSection === 'body') renderBodyWeightChart();
    else if (activeSection === 'sleep') renderSleepChart();
    else if (activeSection === 'analytics') renderAnalytics();
  }

  function refreshAllViews() {
    renderHeader();
    renderSection(activeSection);
    updateNotifBadge();
  }

  /* ==================== AUTH & SCREEN FLOW ==================== */
  function showScreen(screenName) {
    $('onboardingScreen').classList.toggle('hidden', screenName !== 'onboarding');
    $('loginScreen').classList.toggle('hidden', screenName !== 'login');
    $('appShell').classList.toggle('hidden', screenName !== 'app');

    if (screenName === 'login') {
      const name = appState.profile.name || 'Fatimə';
      $('loginUserName').textContent = name;
      $('loginAvatarInitial').textContent = name.charAt(0).toUpperCase();
      $('loginPinInput').value = '';
      $('loginErrorMsg').classList.add('hidden');
      $('loginSuccessMsg').classList.add('hidden');
      $('loginCard').classList.remove('shake', 'success-exit');
      window.setTimeout(() => $('loginPinInput').focus(), 80);
    } else if (screenName === 'app') {
      syncDynamicNotifications();
      navigateTo('dashboard');
    }
  }

  function logout() {
    Storage.setSession(false);
    closeAllModals();
    showScreen('login');
    showToast('Hesabdan çıxış edildi.', 'info');
  }

  /* ==================== EVENT BINDINGS ==================== */
  function bindEvents() {
    // Storage warning dismiss
    $('dismissStorageWarningBtn').addEventListener('click', () => {
      $('storageWarningBanner').classList.add('hidden');
    });

    // PIN visibility toggles
    $$('.toggle-pin-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const input = $(btn.dataset.target);
        if (!input) return;
        input.type = input.type === 'password' ? 'text' : 'password';
      });
    });

    // Onboarding Step Navigation
    const setObStep = (stepNum) => {
      $$('.onboarding-step').forEach((s) => s.classList.toggle('active', Number(s.dataset.step) === stepNum));
      $$('.step-pill').forEach((p) => {
        const idx = Number(p.dataset.stepIndicator);
        p.classList.toggle('active', idx === stepNum);
        p.classList.toggle('done', idx < stepNum);
      });
    };

    $('obAge').addEventListener('input', () => {
      updateUnder18Controls('obAge', 'obGoal', 'obTargetWeightGroup', 'obUnder18Notice');
    });

    $('obNext1').addEventListener('click', () => {
      const name = $('obName').value.trim();
      const age = Number($('obAge').value);
      const height = Number($('obHeight').value);
      const weight = Number($('obWeight').value);
      if (!name || age < 10 || age > 110 || height < 100 || height > 240 || weight < 25 || weight > 250) {
        showToast('Zəhmət olmasa ad, yaş, boy və cari çəki sahələrini düzgün doldur.', 'error');
        return;
      }
      setObStep(2);
    });

    $('obBack2').addEventListener('click', () => setObStep(1));
    $('obNext2').addEventListener('click', () => {
      const water = Number($('obWaterGoal').value);
      const steps = Number($('obStepGoal').value);
      const sleep = Number($('obSleepGoal').value);
      if (water < 500 || steps < 1000 || sleep < 4) {
        showToast('Hədəf dəyərlərini düzgün daxil et.', 'error');
        return;
      }
      setObStep(3);
    });
    $('obBack3').addEventListener('click', () => setObStep(2));

    $('onboardingForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const pin = $('obPin').value.trim();
      const pinConfirm = $('obPinConfirm').value.trim();
      const errEl = $('obError');

      if (!/^\d{4,6}$/.test(pin)) {
        errEl.textContent = 'PIN yalnız 4–6 rəqəmdən ibarət olmalıdır.';
        errEl.classList.remove('hidden');
        return;
      }
      if (pin !== pinConfirm) {
        errEl.textContent = 'PIN kodları uyğun gəlmir.';
        errEl.classList.remove('hidden');
        return;
      }
      errEl.classList.add('hidden');

      const age = Number($('obAge').value);
      const height = Number($('obHeight').value);
      const weight = Number($('obWeight').value);
      const targetWeight = age < 18 ? null : (Number($('obTargetWeight').value) || null);
      const workoutGoal = age < 18 && $('obGoal').value === 'deficit' ? 'maintain' : $('obGoal').value;

      appState.profile = {
        name: $('obName').value.trim() || 'Fatimə',
        age,
        height,
        weight,
        targetWeight,
        activityLevel: $('obActivityLevel').value,
        experience: $('obExperience').value,
        dietPreference: $('obDietPref').value,
        workoutGoal
      };

      const rec = Calc.computeRecommendedGoals(appState.profile);
      appState.goals = {
        calories: rec.calories,
        protein: rec.protein,
        carbs: rec.carbs,
        fat: rec.fat,
        water: Number($('obWaterGoal').value) || 2000,
        steps: Number($('obStepGoal').value) || 8000,
        sleep: Number($('obSleepGoal').value) || 8
      };

      appState.bodyLogs = [{
        id: uid('body'),
        date: getLocalDateKey(),
        weight,
        waist: null,
        belly: null,
        thigh: null,
        arm: null
      }];

      appState.pinHash = hashPin(pin);
      appState.settings.theme = $('obTheme').value || 'obsidian';
      appState.onboarded = true;

      persist();
      Storage.setSession(true);
      applyTheme(appState.settings.theme, true);
      showScreen('app');
      showToast(`Xoş gəlmisən, ${appState.profile.name}! Profilin hazırdır.`, 'success');
    });

    // Login Form
    $('loginForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const pin = $('loginPinInput').value.trim();
      const card = $('loginCard');
      const errEl = $('loginErrorMsg');
      const okEl = $('loginSuccessMsg');

      if (hashPin(pin) !== appState.pinHash) {
        errEl.classList.remove('hidden');
        okEl.classList.add('hidden');
        card.classList.remove('shake');
        void card.offsetWidth;
        card.classList.add('shake');
        return;
      }

      errEl.classList.add('hidden');
      okEl.classList.remove('hidden');
      Storage.setSession(true);

      if (appState.settings.animations) {
        card.classList.add('success-exit');
        window.setTimeout(() => showScreen('app'), 480);
      } else {
        showScreen('app');
      }
    });

    $('loginThemeQuickBtn').addEventListener('click', cycleTheme);

    // Sidebar & Mobile Navigation
    $('openSidebarBtn').addEventListener('click', openMobileSidebar);
    $('closeSidebarBtn').addEventListener('click', closeMobileSidebar);
    $('sidebarOverlay').addEventListener('click', closeMobileSidebar);
    $('sidebarLogoutBtn').addEventListener('click', logout);
    $('settingsLogoutBtn').addEventListener('click', logout);
    $('headerProfileBtn').addEventListener('click', () => navigateTo('settings'));
    $('quickThemeBtn').addEventListener('click', cycleTheme);

    $$('.nav-item, .bottom-nav-item').forEach((btn) => {
      btn.addEventListener('click', () => navigateTo(btn.dataset.section));
    });

    // Date Switcher
    $('prevDayBtn').addEventListener('click', () => {
      activeDate = shiftDateKey(activeDate, -1);
      refreshAllViews();
    });
    $('nextDayBtn').addEventListener('click', () => {
      activeDate = shiftDateKey(activeDate, 1);
      refreshAllViews();
    });
    $('todayBtn').addEventListener('click', () => {
      activeDate = getLocalDateKey();
      refreshAllViews();
    });
    $('activeDateInput').addEventListener('change', (e) => {
      if (e.target.value) {
        activeDate = e.target.value;
        refreshAllViews();
      }
    });

    // Global delegated clicks for quick actions, nav targets, CRUD actions
    document.addEventListener('click', (e) => {
      const target = e.target.closest('[data-quick-action], [data-nav-target], [data-theme-select], [data-water-add], [data-quick-steps], [data-timer-preset], [data-export-csv], .modal-close-btn');
      if (target) {
        if (target.classList.contains('modal-close-btn')) {
          closeAllModals();
          return;
        }
        if (target.dataset.quickAction) {
          const act = target.dataset.quickAction;
          if (act === 'add-food') openFoodModal();
          else if (act === 'add-water') addWaterAmount(250);
          else if (act === 'add-workout') openWorkoutModal();
          else if (act === 'add-activity') openActivityModal();
          return;
        }
        if (target.dataset.navTarget) {
          navigateTo(target.dataset.navTarget);
          return;
        }
        if (target.dataset.themeSelect) {
          applyTheme(target.dataset.themeSelect, true);
          showToast('Tema tətbiq edildi', 'success');
          return;
        }
        if (target.dataset.waterAdd) {
          addWaterAmount(Number(target.dataset.waterAdd));
          return;
        }
        if (target.dataset.quickSteps) {
          addQuickSteps(Number(target.dataset.quickSteps));
          return;
        }
        if (target.dataset.timerPreset) {
          CountdownTimer.setSeconds(Number(target.dataset.timerPreset));
          return;
        }
        if (target.dataset.exportCsv) {
          exportCsvDataset(target.dataset.exportCsv);
          return;
        }
      }

      // Dynamic list actions
      const btn = e.target.closest('button');
      if (!btn) return;

      // Food actions
      if (btn.dataset.foodDel) {
        appState.foodLogs = appState.foodLogs.filter((f) => f.id !== btn.dataset.foodDel);
        persist();
        refreshAllViews();
        showToast('Qida qeydi silindi', 'info');
      } else if (btn.dataset.foodEdit) {
        const item = appState.foodLogs.find((f) => f.id === btn.dataset.foodEdit);
        if (item) openFoodModal(item);
      } else if (btn.dataset.foodFav) {
        const item = appState.foodLogs.find((f) => f.id === btn.dataset.foodFav);
        if (item) {
          item.favorite = !item.favorite;
          persist();
          renderNutrition();
        }
      } else if (btn.dataset.readdFav) {
        const orig = appState.foodLogs.find((f) => f.id === btn.dataset.readdFav);
        if (orig) {
          appState.foodLogs.push({ ...orig, id: uid('food'), date: activeDate, time: getCurrentTimeStr() });
          persist();
          refreshAllViews();
          showToast(`${orig.name} əlavə edildi`, 'success');
        }
      }
      // Library actions
      else if (btn.dataset.libEdit) {
        const item = appState.foodLibrary.find((l) => l.id === btn.dataset.libEdit);
        if (item) {
          $('libItemId').value = item.id;
          $('libName').value = item.name;
          $('libCategory').value = item.category;
          $('libStdPortion').value = item.stdPortion;
          $('libCal100').value = item.cal100;
          $('libProt100').value = item.prot100;
          $('libCarb100').value = item.carb100;
          $('libFat100').value = item.fat100;
        }
      } else if (btn.dataset.libDel) {
        appState.foodLibrary = appState.foodLibrary.filter((l) => l.id !== btn.dataset.libDel);
        persist();
        renderLibraryList();
        showToast('Məhsul kitabxanadan silindi', 'info');
      }
      // Water delete
      else if (btn.dataset.waterDel) {
        appState.waterLogs = appState.waterLogs.filter((w) => w.id !== btn.dataset.waterDel);
        persist();
        refreshAllViews();
      }
      // Activity edit/delete
      else if (btn.dataset.actEdit) {
        const item = appState.activityLogs.find((a) => a.id === btn.dataset.actEdit);
        if (item) openActivityModal(item);
      } else if (btn.dataset.actDel) {
        appState.activityLogs = appState.activityLogs.filter((a) => a.id !== btn.dataset.actDel);
        persist();
        refreshAllViews();
      }
      // Workout edit/delete & Plan toggle/delete
      else if (btn.dataset.wkEdit) {
        const item = appState.workoutLogs.find((w) => w.id === btn.dataset.wkEdit);
        if (item) openWorkoutModal(item);
      } else if (btn.dataset.wkDel) {
        appState.workoutLogs = appState.workoutLogs.filter((w) => w.id !== btn.dataset.wkDel);
        persist();
        refreshAllViews();
      } else if (btn.dataset.planToggle) {
        const p = appState.workoutPlans.find((pl) => pl.id === btn.dataset.planToggle);
        if (p) {
          p.completed = !p.completed;
          persist();
          renderWorkouts();
        }
      } else if (btn.dataset.planDel) {
        appState.workoutPlans = appState.workoutPlans.filter((pl) => pl.id !== btn.dataset.planDel);
        persist();
        refreshAllViews();
      }
      // Body delete
      else if (btn.dataset.bodyDel) {
        appState.bodyLogs = appState.bodyLogs.filter((b) => b.id !== btn.dataset.bodyDel);
        persist();
        refreshAllViews();
      }
      // Habit toggle/delete/cal
      else if (btn.dataset.habitToggle) {
        const id = btn.dataset.habitToggle;
        const list = appState.habitLogs[activeDate] || [];
        if (list.includes(id)) {
          appState.habitLogs[activeDate] = list.filter((x) => x !== id);
        } else {
          appState.habitLogs[activeDate] = [...list, id];
        }
        persist();
        refreshAllViews();
      } else if (btn.dataset.habitDel) {
        const id = btn.dataset.habitDel;
        appState.habits = appState.habits.filter((h) => h.id !== id);
        persist();
        refreshAllViews();
      } else if (btn.dataset.habitCalDay) {
        activeDate = btn.dataset.habitCalDay;
        refreshAllViews();
      }
      // Sleep edit/delete
      else if (btn.dataset.sleepEdit) {
        const item = appState.sleepLogs.find((s) => s.id === btn.dataset.sleepEdit);
        if (item) openSleepModal(item);
      } else if (btn.dataset.sleepDel) {
        appState.sleepLogs = appState.sleepLogs.filter((s) => s.id !== btn.dataset.sleepDel);
        persist();
        refreshAllViews();
      }
      // Planner day select
      else if (btn.dataset.plannerDay) {
        plannerSelectedDate = btn.dataset.plannerDay;
        renderPlanner();
      }
      // Notifications actions
      else if (btn.dataset.notifToggle) {
        const n = appState.notifications.find((x) => x.id === btn.dataset.notifToggle);
        if (n) {
          n.read = !n.read;
          persist();
          renderNotificationsModal();
          updateNotifBadge();
        }
      } else if (btn.dataset.notifDelete) {
        appState.notifications = appState.notifications.filter((x) => x.id !== btn.dataset.notifDelete);
        persist();
        renderNotificationsModal();
        updateNotifBadge();
      }
    });

    // Backdrop & Escape to close modals
    $('modalBackdrop').addEventListener('click', closeAllModals);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAllModals();
        closeMobileSidebar();
      }
    });

    // Confirm Modal OK
    $('confirmModalOkBtn').addEventListener('click', () => {
      const cb = confirmCallback;
      closeAllModals();
      if (typeof cb === 'function') cb();
    });

    // Notifications Modal Controls
    $('notificationsBtn').addEventListener('click', () => {
      syncDynamicNotifications();
      renderNotificationsModal();
      openModal('notificationsModal');
    });
    $('markAllReadBtn').addEventListener('click', () => {
      appState.notifications.forEach((n) => { n.read = true; });
      persist();
      renderNotificationsModal();
      updateNotifBadge();
    });
    $('clearNotifsBtn').addEventListener('click', () => {
      appState.notifications = [];
      persist();
      renderNotificationsModal();
      updateNotifBadge();
    });

    // Nutrition Buttons & Forms
    $('openAddFoodModalBtn').addEventListener('click', () => openFoodModal());
    $('openLibraryModalBtn').addEventListener('click', () => {
      $('libraryForm').reset();
      $('libItemId').value = '';
      renderLibraryList();
      openModal('libraryModal');
    });
    $('openMacroGoalsBtn').addEventListener('click', () => navigateTo('settings'));

    $('foodSearchInput').addEventListener('input', renderNutrition);
    $('foodMealFilter').addEventListener('change', renderNutrition);
    $('foodFavFilterBtn').addEventListener('click', (e) => {
      foodFavOnly = !foodFavOnly;
      e.currentTarget.setAttribute('aria-pressed', String(foodFavOnly));
      e.currentTarget.classList.toggle('btn-primary', foodFavOnly);
      e.currentTarget.classList.toggle('btn-ghost', !foodFavOnly);
      renderNutrition();
    });

    // Library auto-calculation inside Food Modal
    const recalcFromSelectedLib = () => {
      const libId = $('foodLibrarySelect').value;
      const item = appState.foodLibrary.find((l) => l.id === libId);
      if (!item) return;
      const portion = Number($('foodPortion').value) || 0;
      const ratio = portion / 100;
      $('foodCalories').value = Math.round(item.cal100 * ratio);
      $('foodProtein').value = round1(item.prot100 * ratio);
      $('foodCarbs').value = round1(item.carb100 * ratio);
      $('foodFat').value = round1(item.fat100 * ratio);
    };

    $('foodLibrarySelect').addEventListener('change', () => {
      const libId = $('foodLibrarySelect').value;
      const item = appState.foodLibrary.find((l) => l.id === libId);
      if (!item) {
        $('foodApproxBadge').classList.add('hidden');
        return;
      }
      $('foodName').value = item.name;
      $('foodCategory').value = item.category;
      $('foodPortion').value = item.stdPortion;
      $('foodUnit').value = 'g';
      $('foodApproxBadge').classList.toggle('hidden', !item.approx);
      recalcFromSelectedLib();
    });

    $('foodPortion').addEventListener('input', () => {
      if ($('foodLibrarySelect').value) recalcFromSelectedLib();
    });

    $('foodForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('foodName').value.trim();
      const calories = Number($('foodCalories').value);
      const portion = Number($('foodPortion').value);
      if (!name || portion <= 0 || Number.isNaN(calories) || calories < 0) {
        showToast('Məhsul adı, porsiya və kalori düzgün daxil edilməlidir.', 'error');
        return;
      }
      const id = $('foodEntryId').value;
      const libItem = appState.foodLibrary.find((l) => l.id === $('foodLibrarySelect').value);
      const record = {
        id: id || uid('food'),
        date: activeDate,
        name,
        mealType: $('foodMealType').value,
        portion,
        unit: $('foodUnit').value,
        calories: Math.round(calories),
        protein: round1($('foodProtein').value),
        carbs: round1($('foodCarbs').value),
        fat: round1($('foodFat').value),
        time: $('foodTime').value || getCurrentTimeStr(),
        category: $('foodCategory').value.trim(),
        note: $('foodNote').value.trim(),
        favorite: $('foodIsFavorite').checked,
        approx: libItem ? Boolean(libItem.approx) : false
      };

      if (id) {
        const idx = appState.foodLogs.findIndex((f) => f.id === id);
        if (idx >= 0) appState.foodLogs[idx] = { ...appState.foodLogs[idx], ...record };
      } else {
        appState.foodLogs.push(record);
      }
      persist();
      closeAllModals();
      syncDynamicNotifications();
      refreshAllViews();
      showToast(id ? 'Qida qeydi yeniləndi' : 'Qida əlavə edildi', 'success');
    });

    // Food Library CRUD Form
    $('libraryForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('libName').value.trim();
      const cal100 = Number($('libCal100').value);
      if (!name || Number.isNaN(cal100) || cal100 < 0) {
        showToast('Məhsul adı və 100g kalorisi daxil edilməlidir.', 'error');
        return;
      }
      const id = $('libItemId').value;
      const item = {
        id: id || uid('lib'),
        name,
        category: $('libCategory').value.trim() || 'Ümumi',
        stdPortion: Number($('libStdPortion').value) || 100,
        cal100: Math.round(cal100),
        prot100: round1($('libProt100').value),
        carb100: round1($('libCarb100').value),
        fat100: round1($('libFat100').value),
        approx: false
      };
      if (id) {
        const idx = appState.foodLibrary.findIndex((l) => l.id === id);
        if (idx >= 0) appState.foodLibrary[idx] = item;
      } else {
        appState.foodLibrary.unshift(item);
      }
      persist();
      $('libraryForm').reset();
      $('libItemId').value = '';
      renderLibraryList();
      showToast('Qida kitabxanaya yadda saxlanıldı', 'success');
    });

    $('libResetFormBtn').addEventListener('click', () => {
      $('libraryForm').reset();
      $('libItemId').value = '';
    });

    // Macro Chart Segmented Toggle
    $$('[data-macro-chart-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        macroChartMode = btn.dataset.macroChartMode;
        $$('[data-macro-chart-mode]').forEach((b) => b.classList.toggle('active', b === btn));
        renderNutritionMacroChart();
      });
    });

    // Water Custom Form & Goal Edit
    $('customWaterForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const val = Number($('customWaterInput').value);
      if (!val || val < 10) {
        showToast('Düzgün su miqdarı (ml) daxil et.', 'error');
        return;
      }
      addWaterAmount(val);
      $('customWaterInput').value = '';
    });
    $('editWaterGoalBtn').addEventListener('click', () => navigateTo('settings'));

    // Activity Forms
    $('openAddActivityModalBtn').addEventListener('click', () => openActivityModal());
    $('editStepGoalBtn').addEventListener('click', () => navigateTo('settings'));
    $('quickStepsForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const val = Number($('quickStepsInput').value);
      if (!val || val <= 0) return;
      addQuickSteps(val);
      $('quickStepsInput').value = '';
    });

    $('activityForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const duration = Number($('actDuration').value);
      if (!duration || duration <= 0) {
        showToast('Aktivlik müddəti düzgün daxil edilməlidir.', 'error');
        return;
      }
      const id = $('activityEntryId').value;
      const rec = {
        id: id || uid('act'),
        type: $('actType').value,
        date: $('actDate').value || activeDate,
        duration: Math.round(duration),
        distance: round1($('actDistance').value),
        steps: Math.round(Number($('actSteps').value) || 0),
        calories: Math.round(Number($('actCalories').value) || 0),
        note: $('actNote').value.trim()
      };
      if (id) {
        const idx = appState.activityLogs.findIndex((a) => a.id === id);
        if (idx >= 0) appState.activityLogs[idx] = rec;
      } else {
        appState.activityLogs.push(rec);
      }
      persist();
      closeAllModals();
      syncDynamicNotifications();
      refreshAllViews();
      showToast('Aktivlik yadda saxlanıldı', 'success');
    });

    // Workouts, Plans, Stopwatch & Timer
    $('openAddWorkoutModalBtn').addEventListener('click', () => openWorkoutModal());
    $('openAddPlanModalBtn').addEventListener('click', () => {
      $('planForm').reset();
      $('planDate').value = activeDate;
      openModal('planModal');
    });
    $('workoutCatFilter').addEventListener('change', renderWorkouts);

    $('workoutForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('wkName').value.trim();
      const duration = Number($('wkDuration').value);
      if (!name || !duration || duration <= 0) {
        showToast('Məşqin adı və müddəti düzgün daxil edilməlidir.', 'error');
        return;
      }
      const id = $('workoutEntryId').value;
      const rec = {
        id: id || uid('wk'),
        name,
        category: $('wkCategory').value,
        duration: Math.round(duration),
        date: $('wkDate').value || activeDate,
        sets: Math.round(Number($('wkSets').value) || 0),
        reps: Math.round(Number($('wkReps').value) || 0),
        weight: round1($('wkWeight').value),
        calories: Math.round(Number($('wkCalories').value) || 0),
        note: $('wkNote').value.trim()
      };
      if (id) {
        const idx = appState.workoutLogs.findIndex((w) => w.id === id);
        if (idx >= 0) appState.workoutLogs[idx] = rec;
      } else {
        appState.workoutLogs.push(rec);
      }
      persist();
      closeAllModals();
      syncDynamicNotifications();
      refreshAllViews();
      showToast('Məşq qeydə alındı', 'success');
    });

    $('planForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const title = $('planTitle').value.trim();
      if (!title) {
        showToast('Plan adı daxil edilməlidir.', 'error');
        return;
      }
      appState.workoutPlans.push({
        id: uid('plan'),
        title,
        category: $('planCategory').value,
        date: $('planDate').value || activeDate,
        duration: Math.round(Number($('planDuration').value) || 30),
        note: $('planNote').value.trim(),
        completed: false
      });
      persist();
      closeAllModals();
      syncDynamicNotifications();
      refreshAllViews();
      showToast('Məşq planı əlavə edildi', 'success');
    });

    $('swStartBtn').addEventListener('click', () => Stopwatch.start());
    $('swPauseBtn').addEventListener('click', () => Stopwatch.pause());
    $('swResumeBtn').addEventListener('click', () => Stopwatch.resume());
    $('swResetBtn').addEventListener('click', () => Stopwatch.reset());

    $('tmStartBtn').addEventListener('click', () => CountdownTimer.start());
    $('tmPauseBtn').addEventListener('click', () => CountdownTimer.pause());
    $('tmResumeBtn').addEventListener('click', () => CountdownTimer.resume());
    $('tmResetBtn').addEventListener('click', () => CountdownTimer.reset());
    $('timerMinutesInput').addEventListener('change', () => { if (!CountdownTimer.running) CountdownTimer.reset(); });
    $('timerSecondsInput').addEventListener('change', () => { if (!CountdownTimer.running) CountdownTimer.reset(); });

    // Body Measurements
    const openBodyAdd = () => {
      $('bodyForm').reset();
      $('bodyDateInput').value = activeDate;
      openModal('bodyModal');
    };
    $('openAddBodyModalBtn').addEventListener('click', openBodyAdd);
    $('emptyAddBodyBtn').addEventListener('click', openBodyAdd);

    $$('[data-weight-range]').forEach((btn) => {
      btn.addEventListener('click', () => {
        weightChartRange = btn.dataset.weightRange;
        $$('[data-weight-range]').forEach((b) => b.classList.toggle('active', b === btn));
        renderBodyWeightChart();
      });
    });

    $('bodyForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const weight = Number($('bodyWeightInput').value);
      if (!weight || weight < 25 || weight > 250) {
        showToast('Düzgün çəki (kg) daxil et.', 'error');
        return;
      }
      const rec = {
        id: uid('body'),
        date: $('bodyDateInput').value || activeDate,
        weight: round1(weight),
        waist: Number($('bodyWaistInput').value) || null,
        belly: Number($('bodyBellyInput').value) || null,
        thigh: Number($('bodyThighInput').value) || null,
        arm: Number($('bodyArmInput').value) || null
      };
      appState.bodyLogs.push(rec);
      appState.profile.weight = rec.weight;
      persist();
      addCustomNotification('Yeni çəki ölçməsi', `${rec.date} tarixi üçün ${rec.weight} kg qeydə alındı.`);
      closeAllModals();
      refreshAllViews();
      showToast('Bədən ölçməsi əlavə edildi', 'success');
    });

    // Habits
    $('openAddHabitModalBtn').addEventListener('click', () => {
      $('habitForm').reset();
      openModal('habitModal');
    });
    $('habitForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('habitNameInput').value.trim();
      if (!name) {
        showToast('Vərdişin adını daxil et.', 'error');
        return;
      }
      appState.habits.push({
        id: uid('hab'),
        name,
        icon: $('habitIconInput').value || '✦'
      });
      persist();
      closeAllModals();
      refreshAllViews();
      showToast('Yeni vərdiş əlavə edildi', 'success');
    });
    $('habitCalPrevBtn').addEventListener('click', () => {
      habitCalDate.setMonth(habitCalDate.getMonth() - 1);
      renderHabitCalendar();
    });
    $('habitCalNextBtn').addEventListener('click', () => {
      habitCalDate.setMonth(habitCalDate.getMonth() + 1);
      renderHabitCalendar();
    });

    // Sleep
    $('openAddSleepModalBtn').addEventListener('click', () => openSleepModal());
    $('emptyAddSleepBtn').addEventListener('click', () => openSleepModal());
    $('sleepBedtimeInput').addEventListener('input', updateSleepPreview);
    $('sleepWaketimeInput').addEventListener('input', updateSleepPreview);

    $$('[data-sleep-range]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sleepChartRange = btn.dataset.sleepRange;
        $$('[data-sleep-range]').forEach((b) => b.classList.toggle('active', b === btn));
        renderSleepChart();
      });
    });

    $('sleepForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const bedtime = $('sleepBedtimeInput').value;
      const waketime = $('sleepWaketimeInput').value;
      const durationHours = calcSleepHours(bedtime, waketime);
      if (durationHours <= 0) {
        showToast('Yatma və oyanma saatlarını düzgün seç.', 'error');
        return;
      }
      const id = $('sleepEntryId').value;
      const rec = {
        id: id || uid('slp'),
        date: $('sleepDateInput').value || activeDate,
        bedtime,
        waketime,
        durationHours,
        quality: $('sleepQualityInput').value,
        note: $('sleepNoteInput').value.trim()
      };
      if (id) {
        const idx = appState.sleepLogs.findIndex((s) => s.id === id);
        if (idx >= 0) appState.sleepLogs[idx] = rec;
      } else {
        appState.sleepLogs.push(rec);
      }
      persist();
      closeAllModals();
      refreshAllViews();
      showToast('Yuxu qeydi yadda saxlanıldı', 'success');
    });

    // Planner
    $('plannerPrevMonthBtn').addEventListener('click', () => {
      plannerCalDate.setMonth(plannerCalDate.getMonth() - 1);
      renderPlanner();
    });
    $('plannerNextMonthBtn').addEventListener('click', () => {
      plannerCalDate.setMonth(plannerCalDate.getMonth() + 1);
      renderPlanner();
    });
    $('plannerOpenDayBtn').addEventListener('click', () => {
      activeDate = plannerSelectedDate;
      navigateTo('dashboard');
    });
    $('plannerAddPlanBtn').addEventListener('click', () => {
      $('planForm').reset();
      $('planDate').value = plannerSelectedDate;
      openModal('planModal');
    });

    // Analytics Range
    $$('[data-analytics-range]').forEach((btn) => {
      btn.addEventListener('click', () => {
        analyticsRange = btn.dataset.analyticsRange;
        $$('[data-analytics-range]').forEach((b) => b.classList.toggle('active', b === btn));
        renderAnalytics();
      });
    });

    // Settings Forms & Controls
    $('setAge').addEventListener('input', () => {
      updateUnder18Controls('setAge', 'setGoal', 'setTargetWeightGroup');
    });

    $('settingsProfileForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('setName').value.trim();
      const age = Number($('setAge').value);
      const height = Number($('setHeight').value);
      const weight = Number($('setWeight').value);
      if (!name || age < 10 || height < 100 || weight < 25) {
        showToast('Profil sahələrini düzgün doldur.', 'error');
        return;
      }
      const newPin = $('setPin').value.trim();
      if (newPin && !/^\d{4,6}$/.test(newPin)) {
        showToast('Yeni PIN 4–6 rəqəmdən ibarət olmalıdır.', 'error');
        return;
      }
      appState.profile = {
        name,
        age,
        height,
        weight,
        targetWeight: age < 18 ? null : (Number($('setTargetWeight').value) || null),
        activityLevel: $('setActivityLevel').value,
        experience: $('setExperience').value,
        dietPreference: $('setDietPref').value,
        workoutGoal: age < 18 && $('setGoal').value === 'deficit' ? 'maintain' : $('setGoal').value
      };
      if (newPin) appState.pinHash = hashPin(newPin);
      persist();
      refreshAllViews();
      showToast('Profil məlumatları yeniləndi', 'success');
    });

    $('recalcTargetsBtn').addEventListener('click', () => {
      const rec = Calc.computeRecommendedGoals(appState.profile);
      appState.goals.calories = rec.calories;
      appState.goals.protein = rec.protein;
      appState.goals.carbs = rec.carbs;
      appState.goals.fat = rec.fat;
      persist();
      renderSettings();
      showToast('Kalori və makro hədəfləri profilinə uyğun yeniləndi', 'success');
    });

    $('settingsGoalsForm').addEventListener('submit', (e) => {
      e.preventDefault();
      appState.goals = {
        calories: Math.max(800, Math.round(Number($('setCalGoal').value) || 2000)),
        protein: Math.max(20, Math.round(Number($('setProteinGoal').value) || 100)),
        carbs: Math.max(20, Math.round(Number($('setCarbsGoal').value) || 200)),
        fat: Math.max(15, Math.round(Number($('setFatGoal').value) || 60)),
        water: Math.max(500, Math.round(Number($('setWaterGoal').value) || 2000)),
        steps: Math.max(1000, Math.round(Number($('setStepGoal').value) || 8000)),
        sleep: clamp(Number($('setSleepGoal').value) || 8, 4, 14)
      };
      persist();
      refreshAllViews();
      showToast('Gündəlik hədəflər yadda saxlanıldı', 'success');
    });

    $('setThemeSelect').addEventListener('change', (e) => applyTheme(e.target.value, true));
    $('toggleAnimations').addEventListener('change', (e) => {
      appState.settings.animations = e.target.checked;
      applyAnimationPref();
      persist();
    });
    $('toggleNotifications').addEventListener('change', (e) => {
      appState.settings.notifications = e.target.checked;
      persist();
      showToast(e.target.checked ? 'Bildirişlər aktiv edildi' : 'Bildirişlər söndürüldü', 'info');
    });

    $('exportJsonBtn').addEventListener('click', exportJsonBackup);
    $('importJsonInput').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) importJsonBackup(file);
      e.target.value = '';
    });

    $('loadDemoDataBtn').addEventListener('click', () => {
      openConfirm(
        'Demo məlumatlarını yüklə',
        'Mövcud qidalanma, su, aktivlik, məşq, çəki və yuxu qeydləri 14 günlük demo məlumatları ilə əvəz ediləcək (şəxsi profilin və PIN-in qorunacaq). Davam edək?',
        loadDemoDataset
      );
    });

    $('resetAllDataBtn').addEventListener('click', () => {
      openConfirm(
        'Bütün məlumatları sil',
        'Bütün profil məlumatları, qeydlər və tənzimləmələr birdəfəlik silinəcək və ilkin quraşdırma ekranı açılacaq. Əminsən?',
        () => {
          Storage.clear();
          appState = createEmptyState();
          applyTheme('obsidian', false);
          showScreen('onboarding');
          showToast('Bütün məlumatlar silindi.', 'info');
        }
      );
    });

    // Resize re-render for responsive Canvas charts
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (appState.onboarded && Storage.isSessionActive()) {
          renderActiveCharts();
        }
      }, 150);
    });

    bindChartTooltips();
  }

  /* ==================== BOOTSTRAP ==================== */
  function init() {
    Storage.init();
    const saved = Storage.load();
    if (saved && saved.onboarded) {
      const base = createEmptyState();
      appState = {
        ...base,
        ...saved,
        profile: { ...base.profile, ...(saved.profile || {}) },
        goals: { ...base.goals, ...(saved.goals || {}) },
        settings: { ...base.settings, ...(saved.settings || {}) }
      };
    }

    applyTheme(appState.settings.theme, false);
    applyAnimationPref();
    bindEvents();

    if (!appState.onboarded) {
      showScreen('onboarding');
    } else if (Storage.isSessionActive()) {
      showScreen('app');
    } else {
      showScreen('login');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
