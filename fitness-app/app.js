'use strict';

const DAYS = ['monday','tuesday','wednesday','thursday','friday','saturday','sunday'];
const DAY_LABELS = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const DAY_FULL = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const MEAL_SLOTS = ['Breakfast','Lunch','Dinner','Snacks'];
const ACTIVITY_MULT = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, very_active: 1.9 };

// ── Default state ─────────────────────────────────────────────────────────────
function defaultState() {
  return {
    profile: {
      name: '', age: '', sex: 'male', height: '', unit: 'lbs',
      startWeight: '', goalWeight: '', goalType: 'lose',
      targetDate: '', activityLevel: 'moderate', setupComplete: false
    },
    calorieTarget: 2000,
    workouts: Object.fromEntries(DAYS.map(d => [d, { name: '', type: 'rest', exercises: [] }])),
    meals: Object.fromEntries(DAYS.map(d => [d, { breakfast: [], lunch: [], dinner: [], snacks: [] }])),
    milestones: [],
    weightLog: []
  };
}

// ── Workout templates ─────────────────────────────────────────────────────────
const TEMPLATES = {
  slim: {
    monday: { name: 'Full Body + Cardio', type: 'strength', exercises: [
      { id: uid(), name: 'Treadmill Jog', sets: 1, reps: '20 min', weight: '' },
      { id: uid(), name: 'Bodyweight Squat', sets: 3, reps: '15', weight: 'BW' },
      { id: uid(), name: 'Push-ups', sets: 3, reps: '10', weight: 'BW' },
      { id: uid(), name: 'Dumbbell Row', sets: 3, reps: '12', weight: '20 lbs' },
      { id: uid(), name: 'Plank', sets: 3, reps: '30 sec', weight: '' }
    ]},
    tuesday: { name: 'Cardio', type: 'cardio', exercises: [
      { id: uid(), name: 'Cycling / Elliptical', sets: 1, reps: '35 min', weight: '' }
    ]},
    wednesday: { name: 'Rest', type: 'rest', exercises: [] },
    thursday: { name: 'Upper Body', type: 'strength', exercises: [
      { id: uid(), name: 'Dumbbell Bench Press', sets: 3, reps: '12', weight: '35 lbs' },
      { id: uid(), name: 'Shoulder Press', sets: 3, reps: '10', weight: '25 lbs' },
      { id: uid(), name: 'Cable Row', sets: 3, reps: '12', weight: '60 lbs' },
      { id: uid(), name: 'Bicep Curl', sets: 3, reps: '12', weight: '20 lbs' },
      { id: uid(), name: 'Tricep Pushdown', sets: 3, reps: '12', weight: '30 lbs' }
    ]},
    friday: { name: 'HIIT Cardio', type: 'hiit', exercises: [
      { id: uid(), name: 'Jumping Jacks', sets: 4, reps: '30 sec', weight: '' },
      { id: uid(), name: 'Burpees', sets: 4, reps: '10', weight: '' },
      { id: uid(), name: 'Mountain Climbers', sets: 4, reps: '30 sec', weight: '' },
      { id: uid(), name: 'High Knees', sets: 4, reps: '30 sec', weight: '' }
    ]},
    saturday: { name: 'Lower Body', type: 'strength', exercises: [
      { id: uid(), name: 'Barbell Squat', sets: 4, reps: '12', weight: '95 lbs' },
      { id: uid(), name: 'Dumbbell Lunge', sets: 3, reps: '10 each', weight: '20 lbs' },
      { id: uid(), name: 'Leg Press', sets: 3, reps: '12', weight: '135 lbs' },
      { id: uid(), name: 'Glute Bridge', sets: 3, reps: '15', weight: 'BW' },
      { id: uid(), name: 'Calf Raises', sets: 3, reps: '20', weight: 'BW' }
    ]},
    sunday: { name: 'Rest', type: 'rest', exercises: [] }
  },
  tone: {
    monday: { name: 'Upper Body Circuit', type: 'strength', exercises: [
      { id: uid(), name: 'Push-ups', sets: 3, reps: '12', weight: 'BW' },
      { id: uid(), name: 'Resistance Band Row', sets: 3, reps: '15', weight: 'Band' },
      { id: uid(), name: 'Shoulder Press', sets: 3, reps: '12', weight: '20 lbs' },
      { id: uid(), name: 'Lat Pulldown', sets: 3, reps: '15', weight: '50 lbs' }
    ]},
    tuesday: { name: 'Lower Body Circuit', type: 'strength', exercises: [
      { id: uid(), name: 'Goblet Squat', sets: 4, reps: '15', weight: '35 lbs' },
      { id: uid(), name: 'Reverse Lunge', sets: 3, reps: '12 each', weight: 'BW' },
      { id: uid(), name: 'Glute Bridge', sets: 4, reps: '15', weight: 'BW' },
      { id: uid(), name: 'Side-lying Leg Raise', sets: 3, reps: '15 each', weight: '' }
    ]},
    wednesday: { name: 'Cardio', type: 'cardio', exercises: [
      { id: uid(), name: 'Brisk Walk / Jog', sets: 1, reps: '30 min', weight: '' }
    ]},
    thursday: { name: 'Full Body Circuit', type: 'hiit', exercises: [
      { id: uid(), name: 'Burpees', sets: 3, reps: '10', weight: '' },
      { id: uid(), name: 'DB Squat Press', sets: 3, reps: '12', weight: '20 lbs' },
      { id: uid(), name: 'Push-ups', sets: 3, reps: '10', weight: 'BW' },
      { id: uid(), name: 'Kettlebell Swing', sets: 3, reps: '15', weight: '25 lbs' }
    ]},
    friday: { name: 'Core & Flexibility', type: 'yoga', exercises: [
      { id: uid(), name: 'Plank', sets: 3, reps: '45 sec', weight: '' },
      { id: uid(), name: 'Bicycle Crunches', sets: 3, reps: '20', weight: '' },
      { id: uid(), name: 'Dead Bug', sets: 3, reps: '10 each', weight: '' },
      { id: uid(), name: 'Yoga Stretching', sets: 1, reps: '15 min', weight: '' }
    ]},
    saturday: { name: 'Rest', type: 'rest', exercises: [] },
    sunday: { name: 'Rest', type: 'rest', exercises: [] }
  },
  build: {
    monday: { name: 'Push Day', type: 'strength', exercises: [
      { id: uid(), name: 'Barbell Bench Press', sets: 4, reps: '8', weight: '155 lbs' },
      { id: uid(), name: 'Incline DB Press', sets: 3, reps: '10', weight: '50 lbs' },
      { id: uid(), name: 'Overhead Press', sets: 3, reps: '10', weight: '95 lbs' },
      { id: uid(), name: 'Lateral Raises', sets: 3, reps: '15', weight: '20 lbs' },
      { id: uid(), name: 'Tricep Pushdown', sets: 3, reps: '12', weight: '50 lbs' }
    ]},
    tuesday: { name: 'Pull Day', type: 'strength', exercises: [
      { id: uid(), name: 'Deadlift', sets: 4, reps: '5', weight: '225 lbs' },
      { id: uid(), name: 'Pull-ups', sets: 3, reps: '8', weight: 'BW' },
      { id: uid(), name: 'Cable Row', sets: 4, reps: '10', weight: '120 lbs' },
      { id: uid(), name: 'Face Pulls', sets: 3, reps: '15', weight: '40 lbs' },
      { id: uid(), name: 'Barbell Curl', sets: 3, reps: '12', weight: '65 lbs' }
    ]},
    wednesday: { name: 'Leg Day', type: 'strength', exercises: [
      { id: uid(), name: 'Barbell Squat', sets: 4, reps: '8', weight: '185 lbs' },
      { id: uid(), name: 'Romanian Deadlift', sets: 3, reps: '10', weight: '155 lbs' },
      { id: uid(), name: 'Leg Press', sets: 3, reps: '12', weight: '270 lbs' },
      { id: uid(), name: 'Leg Curl', sets: 3, reps: '12', weight: '90 lbs' },
      { id: uid(), name: 'Calf Raises', sets: 4, reps: '15', weight: '180 lbs' }
    ]},
    thursday: { name: 'Rest / Cardio', type: 'cardio', exercises: [
      { id: uid(), name: 'Light Cardio (optional)', sets: 1, reps: '20 min', weight: '' }
    ]},
    friday: { name: 'Push Day', type: 'strength', exercises: [
      { id: uid(), name: 'Barbell Bench Press', sets: 4, reps: '8', weight: '160 lbs' },
      { id: uid(), name: 'Dip', sets: 3, reps: '10', weight: 'BW' },
      { id: uid(), name: 'Overhead Press', sets: 3, reps: '8', weight: '100 lbs' },
      { id: uid(), name: 'Cable Fly', sets: 3, reps: '12', weight: '30 lbs' },
      { id: uid(), name: 'Skull Crusher', sets: 3, reps: '10', weight: '60 lbs' }
    ]},
    saturday: { name: 'Pull Day', type: 'strength', exercises: [
      { id: uid(), name: 'Barbell Row', sets: 4, reps: '8', weight: '135 lbs' },
      { id: uid(), name: 'Weighted Pull-ups', sets: 3, reps: '6', weight: '+25 lbs' },
      { id: uid(), name: 'Seated Cable Row', sets: 3, reps: '12', weight: '130 lbs' },
      { id: uid(), name: 'Reverse Fly', sets: 3, reps: '15', weight: '15 lbs' },
      { id: uid(), name: 'Hammer Curl', sets: 3, reps: '12', weight: '30 lbs' }
    ]},
    sunday: { name: 'Leg Day', type: 'strength', exercises: [
      { id: uid(), name: 'Front Squat', sets: 4, reps: '8', weight: '155 lbs' },
      { id: uid(), name: 'Walking Lunge', sets: 3, reps: '12 each', weight: '35 lbs' },
      { id: uid(), name: 'Hack Squat', sets: 3, reps: '10', weight: '200 lbs' },
      { id: uid(), name: 'Seated Leg Curl', sets: 3, reps: '12', weight: '85 lbs' },
      { id: uid(), name: 'Calf Raises', sets: 4, reps: '15', weight: '180 lbs' }
    ]}
  },
  beginner: {
    monday: { name: 'Full Body A', type: 'strength', exercises: [
      { id: uid(), name: 'Goblet Squat', sets: 3, reps: '10', weight: '25 lbs' },
      { id: uid(), name: 'Push-ups', sets: 3, reps: '8', weight: 'BW' },
      { id: uid(), name: 'Dumbbell Row', sets: 3, reps: '10', weight: '20 lbs' },
      { id: uid(), name: 'Plank', sets: 3, reps: '20 sec', weight: '' }
    ]},
    tuesday: { name: 'Light Cardio', type: 'cardio', exercises: [
      { id: uid(), name: 'Brisk Walk', sets: 1, reps: '30 min', weight: '' }
    ]},
    wednesday: { name: 'Full Body B', type: 'strength', exercises: [
      { id: uid(), name: 'Dumbbell Squat', sets: 3, reps: '10', weight: '20 lbs' },
      { id: uid(), name: 'Incline Push-up', sets: 3, reps: '10', weight: 'BW' },
      { id: uid(), name: 'Lat Pulldown', sets: 3, reps: '12', weight: '40 lbs' },
      { id: uid(), name: 'Dead Bug', sets: 3, reps: '8 each', weight: '' }
    ]},
    thursday: { name: 'Light Cardio', type: 'cardio', exercises: [
      { id: uid(), name: 'Cycling / Walk', sets: 1, reps: '25 min', weight: '' }
    ]},
    friday: { name: 'Full Body C', type: 'strength', exercises: [
      { id: uid(), name: 'Romanian Deadlift', sets: 3, reps: '10', weight: '40 lbs' },
      { id: uid(), name: 'Dumbbell Press', sets: 3, reps: '10', weight: '20 lbs' },
      { id: uid(), name: 'Seated Row', sets: 3, reps: '12', weight: '50 lbs' },
      { id: uid(), name: 'Side Plank', sets: 2, reps: '20 sec each', weight: '' }
    ]},
    saturday: { name: 'Rest', type: 'rest', exercises: [] },
    sunday: { name: 'Rest', type: 'rest', exercises: [] }
  }
};

// ── Utility helpers ───────────────────────────────────────────────────────────
function uid() { return Math.random().toString(36).slice(2, 9); }

function parseHeight(str) {
  if (!str) return null;
  str = str.trim();
  const ft = str.match(/(\d+)['\s](\d+)/);
  if (ft) return (parseInt(ft[1]) * 12 + parseInt(ft[2])) * 2.54;
  const cm = str.match(/(\d+\.?\d*)\s*cm/i);
  if (cm) return parseFloat(cm[1]);
  const inches = str.match(/^(\d+\.?\d*)"/);
  if (inches) return parseFloat(inches[1]) * 2.54;
  return null;
}

function toKg(w, unit) { return unit === 'kg' ? w : w * 0.453592; }
function fromKg(w, unit) { return unit === 'kg' ? w : w / 0.453592; }

function calcBMR(profile) {
  if (!profile.age || !profile.startWeight) return null;
  const w = toKg(+profile.startWeight, profile.unit);
  const h = parseHeight(profile.height);
  if (!h) return null;
  const base = 10 * w + 6.25 * h - 5 * +profile.age;
  return profile.sex === 'female' ? base - 161 : base + 5;
}

function calcTDEE(profile) {
  const bmr = calcBMR(profile);
  if (!bmr) return null;
  return Math.round(bmr * (ACTIVITY_MULT[profile.activityLevel] || 1.55));
}

function calcCalorieTarget(profile) {
  const tdee = calcTDEE(profile);
  if (!tdee) return 2000;
  if (profile.goalType === 'lose') return tdee - 500;
  if (profile.goalType === 'gain') return tdee + 300;
  return tdee;
}

function todayDay() {
  return DAYS[new Date().getDay() === 0 ? 6 : new Date().getDay() - 1];
}

function todayStr() {
  return new Date().toISOString().split('T')[0];
}

function daysUntil(dateStr) {
  if (!dateStr) return null;
  const diff = new Date(dateStr + 'T00:00:00') - new Date(new Date().toDateString());
  return Math.round(diff / 86400000);
}

function fmtDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function weightProgress(profile) {
  const start = +profile.startWeight;
  const goal = +profile.goalWeight;
  if (!start || !goal || start === goal) return 0;
  const current = APP.currentWeight();
  if (profile.goalType === 'gain') {
    return Math.min(100, Math.max(0, Math.round((current - start) / (goal - start) * 100)));
  }
  return Math.min(100, Math.max(0, Math.round((start - current) / (start - goal) * 100)));
}

// ── Main APP object ───────────────────────────────────────────────────────────
const APP = {
  state: defaultState(),
  _msFilter: 'all',
  _editingDay: null,

  init() {
    this.load();

    // Goal card radio handlers
    document.querySelectorAll('input[name="goal-type"]').forEach(r => {
      r.addEventListener('change', () => {
        document.querySelectorAll('.goal-card').forEach(c => c.classList.remove('selected'));
        r.closest('.goal-card').classList.add('selected');
      });
    });

    if (this.state.profile.setupComplete) {
      this.showApp();
      this.showTab('dashboard');
    } else {
      document.getElementById('setup-overlay').style.display = 'flex';
    }

    // Set today's date on log form
    document.getElementById('log-date').value = todayStr();
  },

  // ── Persistence ──
  save() {
    localStorage.setItem('fitplan_v1', JSON.stringify(this.state));
  },

  load() {
    try {
      const raw = localStorage.getItem('fitplan_v1');
      if (raw) this.state = JSON.parse(raw);
    } catch(_) {}
  },

  // ── Setup wizard ──
  setupNext(step) {
    if (step === 2) {
      const name = document.getElementById('s-name').value.trim();
      if (!name) { this.toast('Please enter your name.'); return; }
      this.state.profile.name = name;
      this.state.profile.age = document.getElementById('s-age').value;
      this.state.profile.sex = document.getElementById('s-sex').value;
      this.state.profile.height = document.getElementById('s-height').value;
      this.state.profile.unit = document.getElementById('s-unit').value;
    }
    if (step === 3) {
      const sw = document.getElementById('s-start-weight').value;
      const gw = document.getElementById('s-goal-weight').value;
      if (!sw || !gw) { this.toast('Please enter your current and goal weight.'); return; }
      this.state.profile.startWeight = sw;
      this.state.profile.goalWeight = gw;
      this.state.profile.goalType = document.querySelector('input[name="goal-type"]:checked')?.value || 'lose';
      this.state.profile.targetDate = document.getElementById('s-target-date').value;
    }
    document.getElementById(`setup-step-${step - 1}`).classList.add('hidden');
    document.getElementById(`setup-step-${step}`).classList.remove('hidden');
    document.getElementById(`sdot-${step - 1}`).classList.remove('active');
    document.getElementById(`sdot-${step - 1}`).classList.add('done');
    document.getElementById(`sdot-${step}`).classList.add('active');
  },

  setupBack(step) {
    document.getElementById(`setup-step-${step + 1}`).classList.add('hidden');
    document.getElementById(`setup-step-${step}`).classList.remove('hidden');
    document.getElementById(`sdot-${step + 1}`).classList.remove('active');
    document.getElementById(`sdot-${step}`).classList.remove('done');
    document.getElementById(`sdot-${step}`).classList.add('active');
  },

  completeSetup() {
    this.state.profile.activityLevel = document.getElementById('s-activity').value;
    const tmpl = document.getElementById('s-template').value;
    if (tmpl !== 'none') {
      this.applyTemplate(tmpl);
    }
    this.state.profile.setupComplete = true;
    this.state.calorieTarget = calcCalorieTarget(this.state.profile);
    // Log starting weight
    if (this.state.profile.startWeight && !this.state.weightLog.length) {
      this.state.weightLog.push({ id: uid(), date: todayStr(), weight: +this.state.profile.startWeight, note: 'Starting weight' });
    }
    this.save();
    document.getElementById('setup-overlay').classList.add('hidden');
    document.getElementById('setup-overlay').style.display = 'none';
    this.showApp();
    this.showTab('dashboard');
    this.toast('Welcome! Your journey starts now 🚀');
  },

  showSetup() {
    const p = this.state.profile;
    document.getElementById('s-name').value = p.name || '';
    document.getElementById('s-age').value = p.age || '';
    document.getElementById('s-sex').value = p.sex || 'male';
    document.getElementById('s-height').value = p.height || '';
    document.getElementById('s-unit').value = p.unit || 'lbs';
    document.getElementById('s-start-weight').value = p.startWeight || '';
    document.getElementById('s-goal-weight').value = p.goalWeight || '';
    document.getElementById('s-target-date').value = p.targetDate || '';
    document.getElementById('s-activity').value = p.activityLevel || 'moderate';
    const gt = p.goalType || 'lose';
    document.querySelectorAll('input[name="goal-type"]').forEach(r => {
      r.checked = r.value === gt;
      r.closest('.goal-card').classList.toggle('selected', r.value === gt);
    });
    // Show from step 1
    [1,2,3].forEach(n => {
      document.getElementById(`setup-step-${n}`).classList.toggle('hidden', n !== 1);
      document.getElementById(`sdot-${n}`).classList.remove('active','done');
    });
    document.getElementById('sdot-1').classList.add('active');
    document.getElementById('setup-overlay').classList.remove('hidden');
    document.getElementById('setup-overlay').style.display = 'flex';
  },

  showApp() {
    document.getElementById('app').classList.remove('hidden');
    this.updateSidebar();
  },

  updateSidebar() {
    const p = this.state.profile;
    const cw = this.currentWeight();
    const unit = p.unit || 'lbs';
    document.getElementById('sidebar-info').innerHTML = `
      <strong>${p.name || 'User'}</strong><br>
      ${cw ? `${cw.toFixed(1)} ${unit}` : ''} ${p.goalWeight ? `→ ${p.goalWeight} ${unit}` : ''}
    `;
  },

  currentWeight() {
    if (!this.state.weightLog.length) return +this.state.profile.startWeight || 0;
    const sorted = [...this.state.weightLog].sort((a,b) => b.date.localeCompare(a.date));
    return sorted[0].weight;
  },

  // ── Tabs ──
  showTab(name) {
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.add('hidden'));
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    document.getElementById(`tab-${name}`).classList.remove('hidden');
    document.querySelector(`.nav-link[data-tab="${name}"]`).classList.add('active');

    if (name === 'dashboard') this.renderDashboard();
    if (name === 'workouts') this.renderWorkouts();
    if (name === 'meals') this.renderMeals();
    if (name === 'milestones') this.renderMilestones();
    if (name === 'log') this.renderLog();
  },

  // ── Dashboard ──
  renderDashboard() {
    const p = this.state.profile;
    const h = new Date().getHours();
    const greet = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
    document.getElementById('dash-greeting').textContent = `${greet}, ${p.name || 'there'}! 👋`;

    const today = todayDay();
    const cw = this.currentWeight();
    const unit = p.unit || 'lbs';
    const pct = weightProgress(p);
    const tdee = calcTDEE(p);
    const dayMeals = this.state.meals[today];
    const totalCals = this.dayCalories(today);

    // Subheader
    const daysLeft = p.targetDate ? daysUntil(p.targetDate) : null;
    document.getElementById('dash-sub').textContent = daysLeft != null
      ? `${daysLeft > 0 ? daysLeft + ' days to your goal date' : 'Goal date reached!'}`
      : "Here's your fitness overview";

    // Stats
    document.getElementById('dash-stats').innerHTML = `
      <div class="stat-card stat-green">
        <div class="stat-label">Current Weight</div>
        <div class="stat-value">${cw ? cw.toFixed(1) : '—'} <small style="font-size:14px">${unit}</small></div>
        <div class="stat-sub">Goal: ${p.goalWeight || '—'} ${unit}</div>
      </div>
      <div class="stat-card stat-blue">
        <div class="stat-label">Progress</div>
        <div class="stat-value">${pct}%</div>
        <div class="stat-sub">${p.goalType === 'gain' ? 'gained' : 'lost'} ${cw && p.startWeight ? Math.abs(cw - p.startWeight).toFixed(1) : 0} ${unit}</div>
      </div>
      <div class="stat-card stat-orange">
        <div class="stat-label">Calories Today</div>
        <div class="stat-value">${totalCals}</div>
        <div class="stat-sub">Target: ${this.state.calorieTarget}</div>
      </div>
      <div class="stat-card stat-purple">
        <div class="stat-label">Milestones</div>
        <div class="stat-value">${this.state.milestones.filter(m=>m.completed).length}/${this.state.milestones.length}</div>
        <div class="stat-sub">completed</div>
      </div>
    `;

    // Weight progress
    const toGo = Math.abs((+p.goalWeight || 0) - cw).toFixed(1);
    document.getElementById('dash-progress').innerHTML = `
      <h3 class="card-title">Weight Progress</h3>
      <div class="progress-wrap">
        <div class="progress-labels">
          <span>${p.startWeight || '—'} ${unit}</span>
          <span>${p.goalWeight || '—'} ${unit}</span>
        </div>
        <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
        <div class="progress-pct">${pct}% — ${toGo} ${unit} to go</div>
      </div>
      ${p.targetDate ? `<p style="font-size:12px;color:var(--text-muted);margin-top:10px;text-align:center">Target date: ${fmtDate(p.targetDate)}</p>` : ''}
    `;

    // Today's workout
    const wo = this.state.workouts[today];
    document.getElementById('dash-workout').innerHTML = `
      <h3 class="card-title">Today's Workout <span class="muted" style="font-size:12px;font-weight:400">(${DAY_FULL[DAYS.indexOf(today)]})</span></h3>
      ${wo && wo.type !== 'rest' && wo.name ? `
        <div style="margin-bottom:8px">
          <span class="day-badge badge-${wo.type}">${wo.type.toUpperCase()}</span>
          <strong style="margin-left:8px">${wo.name}</strong>
        </div>
        <div class="today-list">${wo.exercises.slice(0,4).map(e =>
          `<div class="today-item"><span class="today-icon">🏋️</span><span><strong>${e.name}</strong> — ${e.sets}×${e.reps}${e.weight ? ' @ '+e.weight : ''}</span></div>`
        ).join('')}${wo.exercises.length > 4 ? `<div class="muted small" style="padding:4px 10px">+${wo.exercises.length - 4} more exercises</div>` : ''}</div>
        <button class="btn btn-secondary btn-sm" style="margin-top:12px" onclick="APP.showTab('workouts')">View Full Plan</button>
      ` : `<div class="empty-state">🛋️ Rest day — recovery is part of the plan!</div>`}
    `;

    // Today's meals
    const slots = ['breakfast','lunch','dinner','snacks'];
    const mealHtml = slots.map(slot => {
      const items = dayMeals[slot] || [];
      if (!items.length) return '';
      return items.map(i => `<div class="today-item"><span class="today-icon">🍽️</span><span><strong>${i.name}</strong>${i.calories ? ' — '+i.calories+' cal' : ''}</span></div>`).join('');
    }).join('');
    document.getElementById('dash-meals').innerHTML = `
      <h3 class="card-title">Today's Meals <span class="muted" style="font-size:12px;font-weight:400">${totalCals} / ${this.state.calorieTarget} cal</span></h3>
      ${mealHtml || '<div class="empty-state">No meals planned yet.</div>'}
      ${totalCals ? `<div class="progress-wrap" style="margin-top:12px">
        <div class="progress-bar"><div class="progress-fill" style="width:${Math.min(100,Math.round(totalCals/this.state.calorieTarget*100))}%;background:${totalCals > this.state.calorieTarget ? 'var(--orange)' : 'var(--green)'}"></div></div>
      </div>` : ''}
      <button class="btn btn-secondary btn-sm" style="margin-top:12px" onclick="APP.showTab('meals')">Edit Meal Plan</button>
    `;

    // Upcoming milestones
    const upcoming = this.state.milestones
      .filter(m => !m.completed)
      .sort((a,b) => (a.dueDate||'9999') < (b.dueDate||'9999') ? -1 : 1)
      .slice(0, 3);
    document.getElementById('dash-milestones').innerHTML = `
      <h3 class="card-title">Upcoming Milestones</h3>
      ${upcoming.length ? upcoming.map(m => {
        const d = m.dueDate ? daysUntil(m.dueDate) : null;
        return `<div class="today-item" style="justify-content:space-between">
          <div><span class="today-icon">🎯</span> <strong>${m.title}</strong></div>
          ${d != null ? `<span style="font-size:12px;color:${d < 0 ? 'var(--red)' : d <= 7 ? 'var(--orange)' : 'var(--text-muted)'}">${d < 0 ? 'Overdue' : d === 0 ? 'Due today' : 'In '+d+'d'}</span>` : ''}
        </div>`;
      }).join('') : '<div class="empty-state">No active milestones.<br><button class="btn btn-secondary btn-sm" onclick="APP.showTab(\'milestones\')" style="margin-top:8px">Add Milestone</button></div>'}
      ${upcoming.length ? `<button class="btn btn-secondary btn-sm" style="margin-top:12px" onclick="APP.showTab('milestones')">View All</button>` : ''}
    `;
  },

  dayCalories(day) {
    const m = this.state.meals[day];
    return ['breakfast','lunch','dinner','snacks'].reduce((sum, s) =>
      sum + (m[s] || []).reduce((a, i) => a + (+i.calories || 0), 0), 0);
  },

  // ── Workouts ──
  renderWorkouts() {
    const today = todayDay();
    const grid = document.getElementById('workout-week');
    const now = new Date();
    grid.innerHTML = DAYS.map((d, i) => {
      const wo = this.state.workouts[d];
      const isToday = d === today;
      const exCount = wo.exercises.length;
      return `<div class="day-card ${isToday ? 'today-card' : ''}" onclick="APP.openWorkoutEditor('${d}')">
        <div class="day-name">${DAY_LABELS[i]}</div>
        ${wo.type !== 'rest' ? `<span class="day-badge badge-${wo.type}">${wo.type}</span>` : '<span class="day-badge badge-rest">Rest</span>'}
        <div style="font-weight:600;font-size:13px;margin-top:6px">${wo.name || (wo.type === 'rest' ? 'Rest Day' : 'Untitled')}</div>
        ${exCount ? `<div class="day-detail">${exCount} exercise${exCount !== 1 ? 's' : ''}</div>` : ''}
      </div>`;
    }).join('');
  },

  openWorkoutEditor(day) {
    this._editingDay = day;
    const wo = this.state.workouts[day];
    const idx = DAYS.indexOf(day);
    document.getElementById('we-title').textContent = DAY_FULL[idx];
    document.getElementById('we-name').value = wo.name || '';
    document.getElementById('we-type').value = wo.type || 'rest';
    this.renderExerciseList(wo.exercises);
    const editor = document.getElementById('workout-editor');
    editor.classList.remove('hidden');
    editor.scrollIntoView({ behavior: 'smooth', block: 'start' });
    // Highlight active card
    document.querySelectorAll('.day-card').forEach((c,i) => c.classList.toggle('active-day', DAYS[i] === day));
  },

  closeWorkoutEditor() {
    document.getElementById('workout-editor').classList.add('hidden');
    document.querySelectorAll('.day-card').forEach(c => c.classList.remove('active-day'));
  },

  renderExerciseList(exercises) {
    const list = document.getElementById('ex-list');
    if (!exercises.length) {
      list.innerHTML = '<div class="empty-state">No exercises yet. Add one below.</div>';
      return;
    }
    list.innerHTML = exercises.map(e => `
      <div class="exercise-item" id="ex-${e.id}">
        <div class="exercise-info">
          <div class="exercise-name">${e.name}</div>
          <div class="exercise-detail">${e.sets} sets × ${e.reps}${e.weight ? ' @ ' + e.weight : ''}${e.notes ? ' · ' + e.notes : ''}</div>
        </div>
        <div class="exercise-actions">
          <button class="icon-btn" onclick="APP.editExercise('${e.id}')" title="Edit">✏️</button>
          <button class="icon-btn" onclick="APP.deleteExercise('${e.id}')" title="Delete">🗑️</button>
        </div>
      </div>
    `).join('');
  },

  openExModal(editId) {
    document.getElementById('ex-day').value = this._editingDay;
    document.getElementById('ex-edit-id').value = editId || '';
    if (editId) {
      const ex = this.state.workouts[this._editingDay].exercises.find(e => e.id === editId);
      document.getElementById('ex-modal-title').textContent = 'Edit Exercise';
      document.getElementById('ex-name').value = ex.name;
      document.getElementById('ex-sets').value = ex.sets;
      document.getElementById('ex-reps').value = ex.reps;
      document.getElementById('ex-weight').value = ex.weight;
      document.getElementById('ex-notes').value = ex.notes || '';
    } else {
      document.getElementById('ex-modal-title').textContent = 'Add Exercise';
      document.getElementById('ex-name').value = '';
      document.getElementById('ex-sets').value = '';
      document.getElementById('ex-reps').value = '';
      document.getElementById('ex-weight').value = '';
      document.getElementById('ex-notes').value = '';
    }
    document.getElementById('ex-overlay').classList.remove('hidden');
  },

  closeExModal() {
    document.getElementById('ex-overlay').classList.add('hidden');
  },

  editExercise(id) { this.openExModal(id); },

  saveExercise() {
    const day = document.getElementById('ex-day').value;
    const editId = document.getElementById('ex-edit-id').value;
    const name = document.getElementById('ex-name').value.trim();
    if (!name) { this.toast('Please enter an exercise name.'); return; }
    const ex = {
      id: editId || uid(),
      name,
      sets: +document.getElementById('ex-sets').value || 3,
      reps: document.getElementById('ex-reps').value || '10',
      weight: document.getElementById('ex-weight').value.trim(),
      notes: document.getElementById('ex-notes').value.trim()
    };
    const exercises = this.state.workouts[day].exercises;
    if (editId) {
      const idx = exercises.findIndex(e => e.id === editId);
      if (idx !== -1) exercises[idx] = ex;
    } else {
      exercises.push(ex);
    }
    this.save();
    this.renderExerciseList(exercises);
    this.closeExModal();
  },

  deleteExercise(id) {
    const day = this._editingDay;
    this.state.workouts[day].exercises = this.state.workouts[day].exercises.filter(e => e.id !== id);
    this.save();
    this.renderExerciseList(this.state.workouts[day].exercises);
  },

  saveWorkoutDay() {
    const day = this._editingDay;
    this.state.workouts[day].name = document.getElementById('we-name').value.trim();
    this.state.workouts[day].type = document.getElementById('we-type').value;
    this.save();
    this.renderWorkouts();
    this.closeWorkoutEditor();
    this.toast('Workout saved!');
  },

  openTmplModal() {
    document.getElementById('tmpl-overlay').classList.remove('hidden');
  },

  closeTmplModal() {
    document.getElementById('tmpl-overlay').classList.add('hidden');
  },

  loadTemplate(name) {
    this.applyTemplate(name);
    this.save();
    this.closeTmplModal();
    this.renderWorkouts();
    this.toast(`${name.charAt(0).toUpperCase() + name.slice(1)} template loaded!`);
  },

  applyTemplate(name) {
    const t = TEMPLATES[name];
    if (!t) return;
    DAYS.forEach(d => {
      if (t[d]) {
        this.state.workouts[d] = {
          name: t[d].name,
          type: t[d].type,
          exercises: t[d].exercises.map(e => ({ ...e, id: uid() }))
        };
      }
    });
  },

  showTemplateSelector() { this.openTmplModal(); },

  // ── Meals ──
  renderMeals() {
    document.getElementById('cal-target').value = this.state.calorieTarget;
    const today = todayDay();
    document.getElementById('meal-week').innerHTML = DAYS.map((d, i) => {
      const cals = this.dayCalories(d);
      const isToday = d === today;
      const items = MEAL_SLOTS.reduce((sum, s) => sum + (this.state.meals[d][s.toLowerCase()] || []).length, 0);
      return `<div class="day-card ${isToday ? 'today-card' : ''}" onclick="APP.openMealEditor('${d}')">
        <div class="day-name">${DAY_LABELS[i]}</div>
        <div style="font-size:22px;font-weight:700;margin:6px 0">${cals ? cals : '—'}</div>
        <div class="day-detail">${cals ? 'calories' : 'no meals'}</div>
        <div class="day-detail">${items ? items + ' item' + (items !== 1 ? 's' : '') : ''}</div>
        <div style="margin-top:8px">
          <div class="progress-bar" style="height:6px">
            <div class="progress-fill" style="width:${this.state.calorieTarget ? Math.min(100,Math.round(cals/this.state.calorieTarget*100)) : 0}%;${cals > this.state.calorieTarget ? 'background:var(--orange)' : ''}"></div>
          </div>
        </div>
      </div>`;
    }).join('');
  },

  openMealEditor(day) {
    this._editingDay = day;
    const idx = DAYS.indexOf(day);
    document.getElementById('me-title').textContent = DAY_FULL[idx];
    this.renderMealSlots(day);
    const editor = document.getElementById('meal-editor');
    editor.classList.remove('hidden');
    editor.scrollIntoView({ behavior: 'smooth', block: 'start' });
    document.querySelectorAll('#meal-week .day-card').forEach((c,i) => c.classList.toggle('active-day', DAYS[i] === day));
  },

  closeMealEditor() {
    document.getElementById('meal-editor').classList.add('hidden');
    document.querySelectorAll('#meal-week .day-card').forEach(c => c.classList.remove('active-day'));
  },

  renderMealSlots(day) {
    const meals = this.state.meals[day];
    const totalCals = this.dayCalories(day);
    const slots = document.getElementById('meal-slots');
    slots.innerHTML = MEAL_SLOTS.map(slot => {
      const key = slot.toLowerCase();
      const items = meals[key] || [];
      const slotCals = items.reduce((s, i) => s + (+i.calories || 0), 0);
      return `<div class="meal-slot-section">
        <div class="meal-slot-header">
          <span class="meal-slot-title">${slot}</span>
          <div style="display:flex;align-items:center;gap:8px">
            ${slotCals ? `<span class="meal-slot-cals">${slotCals} cal</span>` : ''}
            <button class="btn btn-secondary btn-sm" onclick="APP.openMealModal('${day}','${key}')">+ Add</button>
          </div>
        </div>
        ${items.map(item => `
          <div class="meal-item">
            <div class="meal-item-info">
              <div class="meal-item-name">${item.name}</div>
              <div class="meal-item-macros">${[
                item.calories ? item.calories + ' cal' : '',
                item.protein ? item.protein + 'g protein' : '',
                item.carbs ? item.carbs + 'g carbs' : '',
                item.fat ? item.fat + 'g fat' : ''
              ].filter(Boolean).join(' · ')}</div>
            </div>
            <div class="meal-item-actions">
              <button class="icon-btn" onclick="APP.editMealItem('${day}','${key}','${item.id}')">✏️</button>
              <button class="icon-btn" onclick="APP.deleteMealItem('${day}','${key}','${item.id}')">🗑️</button>
            </div>
          </div>
        `).join('')}
        ${!items.length ? '<div style="font-size:12px;color:var(--text-muted);padding:4px 0">Nothing added yet</div>' : ''}
      </div>`;
    }).join('') + `<div class="day-cal-bar">
      <div class="cal-total">${totalCals} / ${this.state.calorieTarget} calories</div>
      <div class="progress-bar">
        <div class="progress-fill" style="width:${Math.min(100,Math.round(totalCals/this.state.calorieTarget*100))}%;${totalCals > this.state.calorieTarget ? 'background:var(--orange)' : ''}"></div>
      </div>
    </div>`;
  },

  openMealModal(day, slot, editId) {
    document.getElementById('meal-day').value = day;
    document.getElementById('meal-slot').value = slot;
    document.getElementById('meal-edit-id').value = editId || '';
    if (editId) {
      const item = this.state.meals[day][slot].find(i => i.id === editId);
      document.getElementById('meal-name').value = item.name || '';
      document.getElementById('meal-cal').value = item.calories || '';
      document.getElementById('meal-pro').value = item.protein || '';
      document.getElementById('meal-carb').value = item.carbs || '';
      document.getElementById('meal-fat').value = item.fat || '';
    } else {
      ['meal-name','meal-cal','meal-pro','meal-carb','meal-fat'].forEach(id => document.getElementById(id).value = '');
    }
    document.getElementById('meal-overlay').classList.remove('hidden');
  },

  closeMealModal() {
    document.getElementById('meal-overlay').classList.add('hidden');
  },

  editMealItem(day, slot, id) { this.openMealModal(day, slot, id); },

  deleteMealItem(day, slot, id) {
    this.state.meals[day][slot] = this.state.meals[day][slot].filter(i => i.id !== id);
    this.save();
    this.renderMealSlots(day);
    this.renderMeals();
  },

  saveMealItem() {
    const day = document.getElementById('meal-day').value;
    const slot = document.getElementById('meal-slot').value;
    const editId = document.getElementById('meal-edit-id').value;
    const name = document.getElementById('meal-name').value.trim();
    if (!name) { this.toast('Please enter a food name.'); return; }
    const item = {
      id: editId || uid(),
      name,
      calories: +document.getElementById('meal-cal').value || 0,
      protein: +document.getElementById('meal-pro').value || 0,
      carbs: +document.getElementById('meal-carb').value || 0,
      fat: +document.getElementById('meal-fat').value || 0
    };
    const arr = this.state.meals[day][slot];
    if (editId) {
      const idx = arr.findIndex(i => i.id === editId);
      if (idx !== -1) arr[idx] = item;
    } else {
      arr.push(item);
    }
    this.save();
    this.renderMealSlots(day);
    this.renderMeals();
    this.closeMealModal();
  },

  saveCalTarget(val) {
    this.state.calorieTarget = +val || 2000;
    this.save();
  },

  autoCalc() {
    const target = calcCalorieTarget(this.state.profile);
    this.state.calorieTarget = target;
    document.getElementById('cal-target').value = target;
    this.save();
    this.renderMeals();
    this.toast(`Calorie target set to ${target} (based on your profile)`);
  },

  // ── Milestones ──
  renderMilestones() {
    const filter = this._msFilter;
    let ms = [...this.state.milestones];
    if (filter === 'active') ms = ms.filter(m => !m.completed);
    if (filter === 'completed') ms = ms.filter(m => m.completed);
    ms.sort((a, b) => {
      if (a.completed !== b.completed) return a.completed ? 1 : -1;
      return (a.dueDate || '9999') < (b.dueDate || '9999') ? -1 : 1;
    });

    const list = document.getElementById('ms-list');
    if (!ms.length) {
      list.innerHTML = `<div style="text-align:center;padding:40px;color:var(--text-muted)">
        <div style="font-size:40px;margin-bottom:12px">🎯</div>
        <p>No milestones yet. Set a goal to stay motivated!</p>
        <button class="btn btn-primary" style="margin-top:16px" onclick="APP.openMsModal()">+ Add First Milestone</button>
      </div>`;
      return;
    }

    list.innerHTML = `<div class="ms-grid">${ms.map(m => this.msMilestoneCard(m)).join('')}</div>`;
  },

  msMilestoneCard(m) {
    const d = m.dueDate ? daysUntil(m.dueDate) : null;
    const overdue = !m.completed && d !== null && d < 0;
    const cw = this.currentWeight();
    let progressHtml = '';
    if (m.type === 'weight' && m.targetWeight && this.state.profile.startWeight) {
      const start = +this.state.profile.startWeight;
      const target = +m.targetWeight;
      const goal = +this.state.profile.goalWeight;
      const pct = goal !== start
        ? Math.min(100, Math.max(0, Math.round((start - cw) / (start - target) * 100)))
        : 0;
      progressHtml = `<div class="ms-progress-wrap">
        <div style="font-size:12px;color:var(--text-muted);margin-bottom:4px">Target: ${m.targetWeight} ${this.state.profile.unit}</div>
        <div class="progress-bar"><div class="progress-fill" style="width:${m.completed ? 100 : pct}%"></div></div>
      </div>`;
    }

    return `<div class="ms-card ${m.completed ? 'completed' : ''} ${overdue ? 'overdue' : ''}">
      <div class="ms-top">
        <div>
          <div class="ms-title">${m.completed ? '✅ ' : ''}${m.title}</div>
          ${m.description ? `<div class="ms-desc">${m.description}</div>` : ''}
        </div>
        <div class="ms-actions">
          <button class="icon-btn" onclick="APP.editMilestone('${m.id}')" title="Edit">✏️</button>
          <button class="icon-btn" onclick="APP.deleteMilestone('${m.id}')" title="Delete">🗑️</button>
        </div>
      </div>
      ${progressHtml}
      <div class="ms-meta">
        <span class="ms-badge ${m.completed ? 'completed' : overdue ? 'overdue' : ''}">${m.type}</span>
        ${m.dueDate ? `<span>📅 ${fmtDate(m.dueDate)}</span>` : ''}
        ${d !== null && !m.completed ? `<span style="color:${overdue ? 'var(--red)' : d <= 7 ? 'var(--orange)' : 'var(--text-muted)'}">${overdue ? 'Overdue by '+Math.abs(d)+'d' : d === 0 ? 'Due today!' : 'In '+d+' days'}</span>` : ''}
        ${m.completedDate ? `<span>Done ${fmtDate(m.completedDate)}</span>` : ''}
      </div>
      <button class="btn ${m.completed ? 'btn-ghost' : 'btn-primary'} btn-sm" style="margin-top:12px" onclick="APP.toggleMilestone('${m.id}')">
        ${m.completed ? '↩ Mark Incomplete' : '✓ Mark Complete'}
      </button>
    </div>`;
  },

  openMsModal(editId) {
    document.getElementById('ms-edit-id').value = editId || '';
    if (editId) {
      const m = this.state.milestones.find(x => x.id === editId);
      document.getElementById('ms-modal-title').textContent = 'Edit Milestone';
      document.getElementById('ms-title').value = m.title;
      document.getElementById('ms-desc').value = m.description || '';
      document.getElementById('ms-type').value = m.type;
      document.getElementById('ms-due').value = m.dueDate || '';
      document.getElementById('ms-target').value = m.targetWeight || '';
      this.toggleMsFields();
    } else {
      document.getElementById('ms-modal-title').textContent = 'Add Milestone';
      ['ms-title','ms-desc','ms-due','ms-target'].forEach(id => document.getElementById(id).value = '');
      document.getElementById('ms-type').value = 'weight';
      this.toggleMsFields();
    }
    document.getElementById('ms-overlay').classList.remove('hidden');
  },

  closeMsModal() {
    document.getElementById('ms-overlay').classList.add('hidden');
  },

  toggleMsFields() {
    const type = document.getElementById('ms-type').value;
    document.getElementById('ms-weight-fields').style.display = type === 'weight' ? '' : 'none';
  },

  editMilestone(id) { this.openMsModal(id); },

  saveMilestone() {
    const editId = document.getElementById('ms-edit-id').value;
    const title = document.getElementById('ms-title').value.trim();
    if (!title) { this.toast('Please enter a title.'); return; }
    const ms = {
      id: editId || uid(),
      title,
      description: document.getElementById('ms-desc').value.trim(),
      type: document.getElementById('ms-type').value,
      dueDate: document.getElementById('ms-due').value,
      targetWeight: +document.getElementById('ms-target').value || null,
      completed: false,
      completedDate: null,
      createdDate: todayStr()
    };
    if (editId) {
      const idx = this.state.milestones.findIndex(m => m.id === editId);
      if (idx !== -1) {
        ms.completed = this.state.milestones[idx].completed;
        ms.completedDate = this.state.milestones[idx].completedDate;
        this.state.milestones[idx] = ms;
      }
    } else {
      this.state.milestones.push(ms);
    }
    this.save();
    this.renderMilestones();
    this.closeMsModal();
    this.toast('Milestone saved!');
  },

  toggleMilestone(id) {
    const m = this.state.milestones.find(x => x.id === id);
    if (!m) return;
    m.completed = !m.completed;
    m.completedDate = m.completed ? todayStr() : null;
    this.save();
    this.renderMilestones();
    if (m.completed) this.toast('🎉 Milestone completed!');
  },

  deleteMilestone(id) {
    if (!confirm('Delete this milestone?')) return;
    this.state.milestones = this.state.milestones.filter(m => m.id !== id);
    this.save();
    this.renderMilestones();
  },

  filterMs(filter, btn) {
    this._msFilter = filter;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    this.renderMilestones();
  },

  // ── Weight Log ──
  renderLog() {
    document.getElementById('log-unit-label').textContent = this.state.profile.unit || 'lbs';
    this.renderLogStats();
    this.renderWeightTable();
    this.drawChart();
  },

  logWeight() {
    const date = document.getElementById('log-date').value;
    const weight = +document.getElementById('log-weight').value;
    const note = document.getElementById('log-note').value.trim();
    if (!date || !weight) { this.toast('Please enter a date and weight.'); return; }
    // Remove existing entry for same date
    this.state.weightLog = this.state.weightLog.filter(e => e.date !== date);
    this.state.weightLog.push({ id: uid(), date, weight, note });
    this.state.weightLog.sort((a,b) => a.date.localeCompare(b.date));
    this.save();
    this.updateSidebar();
    this.renderLog();
    document.getElementById('log-weight').value = '';
    document.getElementById('log-note').value = '';
    this.toast('Weight logged!');
  },

  deleteLogEntry(id) {
    this.state.weightLog = this.state.weightLog.filter(e => e.id !== id);
    this.save();
    this.renderLog();
    this.updateSidebar();
  },

  renderLogStats() {
    const log = this.state.weightLog;
    const unit = this.state.profile.unit || 'lbs';
    const el = document.getElementById('log-stats');
    if (!log.length) {
      el.innerHTML = '<div class="empty-state">No entries yet.</div>';
      return;
    }
    const weights = log.map(e => e.weight);
    const first = log[0].weight;
    const last = log[log.length-1].weight;
    const min = Math.min(...weights);
    const max = Math.max(...weights);
    const totalChange = last - first;
    const weekCount = Math.max(1, (new Date(log[log.length-1].date) - new Date(log[0].date)) / 604800000);
    const perWeek = totalChange / weekCount;
    const goal = +this.state.profile.goalWeight;

    el.innerHTML = `
      <div class="stat-row"><span>Current</span><strong>${last.toFixed(1)} ${unit}</strong></div>
      <div class="stat-row"><span>Starting</span><strong>${first.toFixed(1)} ${unit}</strong></div>
      <div class="stat-row"><span>Total change</span><strong style="color:${totalChange < 0 ? 'var(--green-dark)' : 'var(--orange)'}">${totalChange > 0 ? '+' : ''}${totalChange.toFixed(1)} ${unit}</strong></div>
      <div class="stat-row"><span>Avg / week</span><strong>${perWeek > 0 ? '+' : ''}${perWeek.toFixed(2)} ${unit}</strong></div>
      <div class="stat-row"><span>Lowest</span><strong>${min.toFixed(1)} ${unit}</strong></div>
      <div class="stat-row"><span>Highest</span><strong>${max.toFixed(1)} ${unit}</strong></div>
      ${goal ? `<div class="stat-row"><span>To goal</span><strong>${Math.abs(last - goal).toFixed(1)} ${unit}</strong></div>` : ''}
      <div class="stat-row"><span>Entries</span><strong>${log.length}</strong></div>
    `;
  },

  renderWeightTable() {
    const log = [...this.state.weightLog].reverse();
    const unit = this.state.profile.unit || 'lbs';
    const el = document.getElementById('weight-table');
    if (!log.length) {
      el.innerHTML = '<div class="empty-state">No entries logged yet.</div>';
      return;
    }
    el.innerHTML = `<div class="weight-table-wrap"><table>
      <thead><tr><th>Date</th><th>Weight (${unit})</th><th>Change</th><th>Note</th><th></th></tr></thead>
      <tbody>${log.map((e, i) => {
        const prev = log[i+1];
        const change = prev ? e.weight - prev.weight : null;
        return `<tr>
          <td>${fmtDate(e.date)}</td>
          <td><strong>${e.weight.toFixed(1)}</strong></td>
          <td style="color:${change !== null ? (change < 0 ? 'var(--green-dark)' : change > 0 ? 'var(--red)' : 'var(--text-muted)') : ''}">${change !== null ? (change > 0 ? '+' : '') + change.toFixed(1) : '—'}</td>
          <td style="color:var(--text-muted);font-size:12px">${e.note || ''}</td>
          <td><button class="del-btn" onclick="APP.deleteLogEntry('${e.id}')">Delete</button></td>
        </tr>`;
      }).join('')}</tbody>
    </table></div>`;
  },

  drawChart() {
    const canvas = document.getElementById('weight-chart');
    const ctx = canvas.getContext('2d');
    const log = this.state.weightLog;

    // Size canvas to container
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = Math.max(rect.width - 40, 300);
    canvas.height = 280;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (log.length < 1) {
      ctx.fillStyle = '#94a3b8';
      ctx.font = '14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Log your weight to see progress here', canvas.width / 2, canvas.height / 2);
      return;
    }

    const W = canvas.width;
    const H = canvas.height;
    const PAD = { top: 20, right: 20, bottom: 40, left: 50 };

    const weights = log.map(e => e.weight);
    const goal = +this.state.profile.goalWeight;
    const allVals = goal ? [...weights, goal] : weights;
    let minW = Math.min(...allVals);
    let maxW = Math.max(...allVals);
    const range = maxW - minW || 1;
    minW -= range * 0.1;
    maxW += range * 0.1;

    const xScale = i => PAD.left + (i / Math.max(log.length - 1, 1)) * (W - PAD.left - PAD.right);
    const yScale = w => PAD.top + (1 - (w - minW) / (maxW - minW)) * (H - PAD.top - PAD.bottom);

    // Grid lines
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    const steps = 5;
    for (let i = 0; i <= steps; i++) {
      const y = PAD.top + (i / steps) * (H - PAD.top - PAD.bottom);
      ctx.beginPath(); ctx.moveTo(PAD.left, y); ctx.lineTo(W - PAD.right, y); ctx.stroke();
      const val = maxW - (i / steps) * (maxW - minW);
      ctx.fillStyle = '#94a3b8';
      ctx.font = '11px sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(val.toFixed(1), PAD.left - 6, y + 4);
    }

    // Goal line
    if (goal) {
      const gy = yScale(goal);
      ctx.setLineDash([6, 4]);
      ctx.strokeStyle = '#22c55e';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(PAD.left, gy); ctx.lineTo(W - PAD.right, gy); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#22c55e';
      ctx.font = '11px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(`Goal: ${goal}`, PAD.left + 4, gy - 4);
    }

    // Gradient fill
    const grad = ctx.createLinearGradient(0, PAD.top, 0, H - PAD.bottom);
    grad.addColorStop(0, 'rgba(59,130,246,0.2)');
    grad.addColorStop(1, 'rgba(59,130,246,0)');
    ctx.beginPath();
    log.forEach((e, i) => {
      const x = xScale(i), y = yScale(e.weight);
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.lineTo(xScale(log.length - 1), H - PAD.bottom);
    ctx.lineTo(xScale(0), H - PAD.bottom);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    // Line
    ctx.beginPath();
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2.5;
    ctx.lineJoin = 'round';
    log.forEach((e, i) => {
      const x = xScale(i), y = yScale(e.weight);
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Dots
    log.forEach((e, i) => {
      const x = xScale(i), y = yScale(e.weight);
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#3b82f6';
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.stroke();
    });

    // X-axis labels (every Nth entry)
    const step = Math.max(1, Math.floor(log.length / 6));
    ctx.fillStyle = '#94a3b8';
    ctx.font = '10px sans-serif';
    ctx.textAlign = 'center';
    log.forEach((e, i) => {
      if (i % step === 0 || i === log.length - 1) {
        const x = xScale(i);
        ctx.fillText(e.date.slice(5), x, H - 8);
      }
    });
  },

  // ── Settings / Export / Import ──
  openSettings() {
    const used = new Blob([localStorage.getItem('fitplan_v1') || '']).size;
    const kb = (used / 1024).toFixed(1);
    document.getElementById('storage-info').textContent = `Currently using ~${kb} KB of storage`;
    document.getElementById('settings-overlay').classList.remove('hidden');
  },

  closeSettings() {
    document.getElementById('settings-overlay').classList.add('hidden');
  },

  _download(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  },

  exportJSON() {
    const timestamp = new Date().toISOString().slice(0, 10);
    const json = JSON.stringify(this.state, null, 2);
    this._download(json, `fitplan-backup-${timestamp}.json`, 'application/json');
    this.toast('Full backup downloaded!');
  },

  importJSON(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
      try {
        const data = JSON.parse(e.target.result);
        if (!data.profile || !data.workouts || !data.meals) {
          this.toast('Invalid backup file — missing required fields.'); return;
        }
        if (!confirm('This will replace ALL your current data with the backup. Continue?')) return;
        this.state = { ...defaultState(), ...data };
        this.save();
        this.updateSidebar();
        this.closeSettings();
        this.showTab('dashboard');
        this.toast('Backup restored successfully!');
      } catch(_) {
        this.toast('Could not read file — make sure it is a valid FitPlan JSON backup.');
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  },

  exportWeightCSV() {
    if (!this.state.weightLog.length) { this.toast('No weight entries to export.'); return; }
    const unit = this.state.profile.unit || 'lbs';
    const rows = [['Date', `Weight (${unit})`, 'Note']];
    [...this.state.weightLog]
      .sort((a,b) => a.date.localeCompare(b.date))
      .forEach(e => rows.push([e.date, e.weight, e.note || '']));
    this._download(rows.map(r => r.map(v => `"${v}"`).join(',')).join('\n'),
      'fitplan-weight-log.csv', 'text/csv');
    this.toast('Weight log exported!');
  },

  exportWorkoutText() {
    const unit = this.state.profile.unit || 'lbs';
    const lines = [`FitPlan — Workout Plan (${new Date().toLocaleDateString()})\n`];
    lines.push(`Profile: ${this.state.profile.name || 'User'} | Goal: ${this.state.profile.goalType} | Unit: ${unit}\n`);
    lines.push('='.repeat(60));
    DAYS.forEach((d, i) => {
      const wo = this.state.workouts[d];
      lines.push(`\n${DAY_FULL[i].toUpperCase()} — ${wo.name || wo.type}`);
      lines.push(`Type: ${wo.type}`);
      if (wo.exercises.length) {
        wo.exercises.forEach((ex, n) => {
          const weight = ex.weight ? ` @ ${ex.weight}` : '';
          const notes = ex.notes ? ` (${ex.notes})` : '';
          lines.push(`  ${n+1}. ${ex.name} — ${ex.sets} sets × ${ex.reps}${weight}${notes}`);
        });
      } else {
        lines.push('  Rest / No exercises');
      }
    });
    this._download(lines.join('\n'), 'fitplan-workout-plan.txt', 'text/plain');
    this.toast('Workout plan exported!');
  },

  exportMealCSV() {
    const rows = [['Day','Meal','Food / Item','Calories','Protein (g)','Carbs (g)','Fat (g)']];
    DAYS.forEach((d, i) => {
      MEAL_SLOTS.forEach(slot => {
        const key = slot.toLowerCase();
        const items = this.state.meals[d][key] || [];
        items.forEach(item => {
          rows.push([DAY_FULL[i], slot, item.name, item.calories||0, item.protein||0, item.carbs||0, item.fat||0]);
        });
      });
    });
    if (rows.length === 1) { this.toast('No meal data to export.'); return; }
    this._download(rows.map(r => r.map(v => `"${v}"`).join(',')).join('\n'),
      'fitplan-meal-plan.csv', 'text/csv');
    this.toast('Meal plan exported!');
  },

  exportMilestonesCSV() {
    if (!this.state.milestones.length) { this.toast('No milestones to export.'); return; }
    const rows = [['Title','Description','Type','Due Date','Target Weight','Completed','Completed Date','Created']];
    this.state.milestones.forEach(m => {
      rows.push([m.title, m.description||'', m.type, m.dueDate||'', m.targetWeight||'',
        m.completed ? 'Yes' : 'No', m.completedDate||'', m.createdDate||'']);
    });
    this._download(rows.map(r => r.map(v => `"${v}"`).join(',')).join('\n'),
      'fitplan-milestones.csv', 'text/csv');
    this.toast('Milestones exported!');
  },

  clearAllData() {
    if (!confirm('This will permanently delete ALL your data (profile, workouts, meals, milestones, weight log). This cannot be undone.\n\nAre you sure?')) return;
    localStorage.removeItem('fitplan_v1');
    this.state = defaultState();
    this.closeSettings();
    document.getElementById('app').classList.add('hidden');
    document.getElementById('setup-overlay').classList.remove('hidden');
    document.getElementById('setup-overlay').style.display = 'flex';
    this.toast('All data cleared.');
  },

  // ── Toast ──
  toast(msg, duration = 2800) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => el.classList.add('hidden'), duration);
  }
};

// Init
window.addEventListener('DOMContentLoaded', () => APP.init());
window.addEventListener('resize', () => {
  const logVisible = !document.getElementById('tab-log').classList.contains('hidden');
  if (logVisible) APP.drawChart();
});
