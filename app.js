const STORAGE_KEY = "repready-state-v1";

const goals = {
  strength: {
    label: "Strength",
    summary: "Heavy compounds, longer rests, and clear progress targets.",
    title: "Strength plan",
    templates: [
      {
        title: "Upper Strength",
        description: "Bench, row, press, and loaded carries.",
        duration: 58,
        effort: 8,
        exercises: ["bench-press", "barbell-row", "overhead-press", "lat-pulldown", "farmers-carry"],
      },
      {
        title: "Lower Strength",
        description: "Squat pattern, hinge pattern, and trunk bracing.",
        duration: 62,
        effort: 8,
        exercises: ["back-squat", "romanian-deadlift", "walking-lunge", "plank", "sled-push"],
      },
      {
        title: "Pull Power",
        description: "Posterior chain and upper-back volume.",
        duration: 55,
        effort: 7,
        exercises: ["deadlift", "pull-up", "barbell-row", "face-pull", "hammer-curl"],
      },
      {
        title: "Push Volume",
        description: "Chest, shoulders, and triceps with controlled reps.",
        duration: 52,
        effort: 7,
        exercises: ["incline-dumbbell-press", "overhead-press", "push-up", "cable-fly", "triceps-rope"],
      },
      {
        title: "Posterior Chain",
        description: "Glutes, hamstrings, back, and grip.",
        duration: 56,
        effort: 8,
        exercises: ["romanian-deadlift", "hip-thrust", "seated-row", "farmers-carry", "plank"],
      },
      {
        title: "Conditioning",
        description: "Move well, sweat hard, and recover quickly.",
        duration: 42,
        effort: 7,
        exercises: ["sled-push", "kettlebell-swing", "bike-interval", "mountain-climber", "dead-bug"],
      },
    ],
  },
  muscle: {
    label: "Muscle gain",
    summary: "Balanced hypertrophy sessions with enough volume to grow.",
    title: "Muscle gain plan",
    templates: [
      {
        title: "Push Hypertrophy",
        description: "Chest, shoulders, and triceps with a pump finish.",
        duration: 54,
        effort: 8,
        exercises: ["incline-dumbbell-press", "bench-press", "cable-fly", "lateral-raise", "triceps-rope"],
      },
      {
        title: "Legs",
        description: "Quads, glutes, and hamstrings across full ranges.",
        duration: 60,
        effort: 8,
        exercises: ["back-squat", "walking-lunge", "hip-thrust", "leg-curl", "calf-raise"],
      },
      {
        title: "Pull Hypertrophy",
        description: "Back width, rear delts, and biceps.",
        duration: 56,
        effort: 8,
        exercises: ["pull-up", "lat-pulldown", "seated-row", "face-pull", "hammer-curl"],
      },
      {
        title: "Upper Pump",
        description: "Moderate loads and steady tempo for upper-body volume.",
        duration: 48,
        effort: 7,
        exercises: ["push-up", "seated-row", "lateral-raise", "cable-fly", "hammer-curl"],
      },
      {
        title: "Glutes & Hamstrings",
        description: "Hinge, thrust, curl, and brace.",
        duration: 52,
        effort: 8,
        exercises: ["romanian-deadlift", "hip-thrust", "leg-curl", "walking-lunge", "dead-bug"],
      },
      {
        title: "Arms & Core",
        description: "Direct arm work with anti-extension core training.",
        duration: 44,
        effort: 7,
        exercises: ["triceps-rope", "hammer-curl", "push-up", "plank", "dead-bug"],
      },
    ],
  },
  fatloss: {
    label: "Fat loss",
    summary: "Full-body work, intervals, and simple conditioning blocks.",
    title: "Fat loss plan",
    templates: [
      {
        title: "Full Body Circuit",
        description: "Strength moves paired with low-rest conditioning.",
        duration: 45,
        effort: 8,
        exercises: ["goblet-squat", "push-up", "seated-row", "kettlebell-swing", "mountain-climber"],
      },
      {
        title: "Lower Metcon",
        description: "Leg strength with sled and bike intervals.",
        duration: 48,
        effort: 8,
        exercises: ["back-squat", "walking-lunge", "sled-push", "bike-interval", "plank"],
      },
      {
        title: "Upper Circuit",
        description: "Upper body supersets with a steady cardio finish.",
        duration: 42,
        effort: 7,
        exercises: ["incline-dumbbell-press", "lat-pulldown", "face-pull", "triceps-rope", "bike-interval"],
      },
      {
        title: "Intervals & Core",
        description: "Short bursts, trunk control, and breathing work.",
        duration: 38,
        effort: 8,
        exercises: ["bike-interval", "mountain-climber", "sled-push", "dead-bug", "plank"],
      },
      {
        title: "Kettlebell Conditioning",
        description: "Hinge, squat, carry, and recover.",
        duration: 40,
        effort: 7,
        exercises: ["kettlebell-swing", "goblet-squat", "farmers-carry", "push-up", "dead-bug"],
      },
      {
        title: "Mobility Sweat",
        description: "Lower-impact work to keep momentum high.",
        duration: 35,
        effort: 6,
        exercises: ["walking-lunge", "push-up", "face-pull", "bike-interval", "plank"],
      },
    ],
  },
  mobility: {
    label: "Mobility & athletic",
    summary: "Control, range, core strength, and gym-friendly athletic work.",
    title: "Mobility and athletic plan",
    templates: [
      {
        title: "Mobility Strength",
        description: "Control through full ranges with clean technique.",
        duration: 46,
        effort: 6,
        exercises: ["goblet-squat", "romanian-deadlift", "push-up", "dead-bug", "face-pull"],
      },
      {
        title: "Lower Range",
        description: "Hips, ankles, and single-leg stability.",
        duration: 44,
        effort: 6,
        exercises: ["walking-lunge", "goblet-squat", "hip-thrust", "calf-raise", "plank"],
      },
      {
        title: "Upper Range",
        description: "Shoulders, upper back, and controlled pressing.",
        duration: 42,
        effort: 6,
        exercises: ["overhead-press", "lat-pulldown", "face-pull", "push-up", "dead-bug"],
      },
      {
        title: "Flow & Core",
        description: "Move smoothly, brace well, and leave fresh.",
        duration: 34,
        effort: 5,
        exercises: ["dead-bug", "plank", "mountain-climber", "walking-lunge", "face-pull"],
      },
      {
        title: "Full Body Control",
        description: "Moderate strength with strict tempo.",
        duration: 48,
        effort: 6,
        exercises: ["back-squat", "incline-dumbbell-press", "seated-row", "romanian-deadlift", "farmers-carry"],
      },
      {
        title: "Recovery Pump",
        description: "Easy blood flow for joints and muscles.",
        duration: 32,
        effort: 5,
        exercises: ["bike-interval", "cable-fly", "leg-curl", "lateral-raise", "calf-raise"],
      },
    ],
  },
};

const exercises = [
  {
    id: "back-squat",
    name: "Back Squat",
    muscle: "Legs",
    equipment: "Barbell",
    prescription: "4 sets x 4-8 reps",
    cue: "Brace hard, control depth, and drive the floor away.",
  },
  {
    id: "bench-press",
    name: "Bench Press",
    muscle: "Chest",
    equipment: "Barbell",
    prescription: "4 sets x 4-8 reps",
    cue: "Keep shoulder blades pinned and press with steady leg drive.",
  },
  {
    id: "deadlift",
    name: "Deadlift",
    muscle: "Back",
    equipment: "Barbell",
    prescription: "3 sets x 3-6 reps",
    cue: "Pull slack from the bar, keep lats tight, and stand tall.",
  },
  {
    id: "barbell-row",
    name: "Barbell Row",
    muscle: "Back",
    equipment: "Barbell",
    prescription: "4 sets x 6-10 reps",
    cue: "Hinge, pause at the ribs, and lower under control.",
  },
  {
    id: "overhead-press",
    name: "Overhead Press",
    muscle: "Shoulders",
    equipment: "Barbell",
    prescription: "4 sets x 5-8 reps",
    cue: "Squeeze glutes, keep ribs down, and press overhead.",
  },
  {
    id: "incline-dumbbell-press",
    name: "Incline Dumbbell Press",
    muscle: "Chest",
    equipment: "Dumbbells",
    prescription: "3 sets x 8-12 reps",
    cue: "Use a slight arch and meet the dumbbells over the chest.",
  },
  {
    id: "lat-pulldown",
    name: "Lat Pulldown",
    muscle: "Back",
    equipment: "Cable",
    prescription: "3 sets x 10-12 reps",
    cue: "Pull elbows toward pockets without leaning far back.",
  },
  {
    id: "seated-row",
    name: "Seated Cable Row",
    muscle: "Back",
    equipment: "Cable",
    prescription: "3 sets x 10-12 reps",
    cue: "Lead with elbows and avoid shrugging at the finish.",
  },
  {
    id: "pull-up",
    name: "Pull-Up",
    muscle: "Back",
    equipment: "Bodyweight",
    prescription: "4 sets x 5-10 reps",
    cue: "Start from a dead hang and pull chest toward the bar.",
  },
  {
    id: "push-up",
    name: "Push-Up",
    muscle: "Chest",
    equipment: "Bodyweight",
    prescription: "3 sets x 8-20 reps",
    cue: "Keep a straight line from head to heels.",
  },
  {
    id: "walking-lunge",
    name: "Walking Lunge",
    muscle: "Legs",
    equipment: "Dumbbells",
    prescription: "3 sets x 10 each leg",
    cue: "Step long enough to keep the front heel planted.",
  },
  {
    id: "romanian-deadlift",
    name: "Romanian Deadlift",
    muscle: "Legs",
    equipment: "Barbell",
    prescription: "3 sets x 8-10 reps",
    cue: "Push hips back and feel hamstrings load before standing.",
  },
  {
    id: "hip-thrust",
    name: "Hip Thrust",
    muscle: "Legs",
    equipment: "Barbell",
    prescription: "4 sets x 8-12 reps",
    cue: "Tuck ribs down and pause at full hip extension.",
  },
  {
    id: "leg-curl",
    name: "Leg Curl",
    muscle: "Legs",
    equipment: "Machine",
    prescription: "3 sets x 10-15 reps",
    cue: "Squeeze hamstrings and control the return.",
  },
  {
    id: "calf-raise",
    name: "Standing Calf Raise",
    muscle: "Legs",
    equipment: "Machine",
    prescription: "4 sets x 10-15 reps",
    cue: "Pause at the stretch and finish high on the toes.",
  },
  {
    id: "lateral-raise",
    name: "Lateral Raise",
    muscle: "Shoulders",
    equipment: "Dumbbells",
    prescription: "3 sets x 12-20 reps",
    cue: "Raise with soft elbows and stop around shoulder height.",
  },
  {
    id: "face-pull",
    name: "Face Pull",
    muscle: "Shoulders",
    equipment: "Cable",
    prescription: "3 sets x 12-15 reps",
    cue: "Pull toward eyebrows and rotate thumbs behind you.",
  },
  {
    id: "cable-fly",
    name: "Cable Fly",
    muscle: "Chest",
    equipment: "Cable",
    prescription: "3 sets x 10-15 reps",
    cue: "Hug wide, keep tension, and avoid over-stretching.",
  },
  {
    id: "triceps-rope",
    name: "Rope Pressdown",
    muscle: "Arms",
    equipment: "Cable",
    prescription: "3 sets x 10-15 reps",
    cue: "Pin elbows and spread the rope at the bottom.",
  },
  {
    id: "hammer-curl",
    name: "Hammer Curl",
    muscle: "Arms",
    equipment: "Dumbbells",
    prescription: "3 sets x 8-12 reps",
    cue: "Curl with neutral wrists and no shoulder swing.",
  },
  {
    id: "plank",
    name: "Plank",
    muscle: "Core",
    equipment: "Bodyweight",
    prescription: "3 sets x 30-60 sec",
    cue: "Squeeze glutes and pull elbows toward toes.",
  },
  {
    id: "dead-bug",
    name: "Dead Bug",
    muscle: "Core",
    equipment: "Bodyweight",
    prescription: "3 sets x 8 each side",
    cue: "Keep low back down while limbs move slowly.",
  },
  {
    id: "mountain-climber",
    name: "Mountain Climber",
    muscle: "Core",
    equipment: "Bodyweight",
    prescription: "4 rounds x 30 sec",
    cue: "Drive knees fast while keeping shoulders stacked.",
  },
  {
    id: "goblet-squat",
    name: "Goblet Squat",
    muscle: "Legs",
    equipment: "Dumbbell",
    prescription: "3 sets x 10-12 reps",
    cue: "Hold the weight close and sit between the hips.",
  },
  {
    id: "kettlebell-swing",
    name: "Kettlebell Swing",
    muscle: "Conditioning",
    equipment: "Kettlebell",
    prescription: "5 rounds x 15 reps",
    cue: "Snap hips through; the bell floats from momentum.",
  },
  {
    id: "sled-push",
    name: "Sled Push",
    muscle: "Conditioning",
    equipment: "Sled",
    prescription: "6 pushes x 20 meters",
    cue: "Lean forward, drive knees, and keep steps powerful.",
  },
  {
    id: "bike-interval",
    name: "Bike Interval",
    muscle: "Conditioning",
    equipment: "Bike",
    prescription: "8 rounds x 20 sec hard",
    cue: "Sprint hard, breathe deep, and recover between rounds.",
  },
  {
    id: "farmers-carry",
    name: "Farmer's Carry",
    muscle: "Core",
    equipment: "Dumbbells",
    prescription: "4 carries x 30 meters",
    cue: "Stand tall, crush the handles, and walk with control.",
  },
];

const activeDayIndexes = {
  2: [0, 3],
  3: [0, 2, 4],
  4: [0, 1, 3, 5],
  5: [0, 1, 2, 4, 5],
  6: [0, 1, 2, 3, 4, 5],
};

const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const exerciseMap = new Map(exercises.map((exercise) => [exercise.id, exercise]));

const defaultState = {
  goal: "muscle",
  days: 4,
  level: "intermediate",
  selectedMuscle: "All",
  search: "",
  completed: {},
  habits: {},
};

const elements = {
  goalOptions: document.querySelector("#goalOptions"),
  daysRange: document.querySelector("#daysRange"),
  daysValue: document.querySelector("#daysValue"),
  levelSelect: document.querySelector("#levelSelect"),
  planTitle: document.querySelector("#planTitle"),
  planPill: document.querySelector("#planPill"),
  weekPlan: document.querySelector("#weekPlan"),
  todayFocus: document.querySelector("#todayFocus"),
  todayDuration: document.querySelector("#todayDuration"),
  todayExercises: document.querySelector("#todayExercises"),
  todayEffort: document.querySelector("#todayEffort"),
  sessionName: document.querySelector("#sessionName"),
  exerciseChecklist: document.querySelector("#exerciseChecklist"),
  completionBar: document.querySelector("#completionBar"),
  completionText: document.querySelector("#completionText"),
  resetChecklist: document.querySelector("#resetChecklist"),
  readinessScore: document.querySelector("#readinessScore"),
  habitInputs: document.querySelectorAll("[data-habit]"),
  exerciseSearch: document.querySelector("#exerciseSearch"),
  muscleFilters: document.querySelector("#muscleFilters"),
  exerciseGrid: document.querySelector("#exerciseGrid"),
};

let state = loadState();

function loadState() {
  try {
    const savedState = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return { ...defaultState, ...savedState };
  } catch {
    return { ...defaultState };
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function createPlan() {
  const activeIndexes = activeDayIndexes[state.days];
  const templates = goals[state.goal].templates;
  let templateIndex = 0;

  return dayNames.map((day, index) => {
    if (!activeIndexes.includes(index)) {
      return {
        day,
        rest: true,
        title: "Recovery",
        description: "Walk, stretch, meal prep, and sleep well.",
        duration: 20,
        effort: 3,
        exercises: [],
      };
    }

    const template = templates[templateIndex % templates.length];
    templateIndex += 1;

    return {
      day,
      rest: false,
      ...template,
      duration: adjustDuration(template.duration),
      effort: adjustEffort(template.effort),
    };
  });
}

function adjustDuration(duration) {
  const adjustments = {
    beginner: -6,
    intermediate: 0,
    advanced: 8,
  };

  return Math.max(25, duration + adjustments[state.level]);
}

function adjustEffort(effort) {
  const adjustments = {
    beginner: -1,
    intermediate: 0,
    advanced: 1,
  };

  return Math.min(10, Math.max(1, effort + adjustments[state.level]));
}

function getFeaturedSession(plan) {
  const todayIndex = (new Date().getDay() + 6) % 7;
  return plan[todayIndex].rest ? plan.find((day) => !day.rest) : plan[todayIndex];
}

function getSessionKey(session) {
  const date = new Date().toISOString().slice(0, 10);
  return [date, state.goal, state.days, state.level, session.title].join("|");
}

function renderGoalOptions() {
  elements.goalOptions.innerHTML = Object.entries(goals)
    .map(
      ([key, goal]) => `
        <label class="goal-option">
          <input type="radio" name="goal" value="${key}" ${state.goal === key ? "checked" : ""} />
          <span>
            <strong>${goal.label}</strong>
            <small>${goal.summary}</small>
          </span>
        </label>
      `,
    )
    .join("");
}

function renderPlan(plan) {
  const selectedGoal = goals[state.goal];

  elements.daysValue.textContent = state.days;
  elements.daysRange.value = state.days;
  elements.levelSelect.value = state.level;
  elements.planTitle.textContent = selectedGoal.title;
  elements.planPill.textContent = `${state.days} days`;
  elements.weekPlan.innerHTML = plan
    .map(
      (day) => `
        <article class="day-card ${day.rest ? "rest" : ""}">
          <span class="day-name">${day.day}</span>
          <div>
            <h4>${day.title}</h4>
            <p>${day.description}</p>
          </div>
          <span class="day-duration">${day.rest ? "Reset" : `${day.duration} min`}</span>
        </article>
      `,
    )
    .join("");
}

function renderSession(session) {
  const sessionExercises = session.exercises.map((id) => exerciseMap.get(id)).filter(Boolean);
  const sessionKey = getSessionKey(session);
  const completedIds = new Set(state.completed[sessionKey] || []);
  const completedCount = sessionExercises.filter((exercise) => completedIds.has(exercise.id)).length;
  const completionPercent = sessionExercises.length
    ? Math.round((completedCount / sessionExercises.length) * 100)
    : 0;

  elements.todayFocus.textContent = session.title;
  elements.todayDuration.textContent = session.duration;
  elements.todayExercises.textContent = sessionExercises.length;
  elements.todayEffort.textContent = session.effort;
  elements.sessionName.textContent = session.title;
  elements.completionBar.style.width = `${completionPercent}%`;
  elements.completionText.textContent = `${completedCount} of ${sessionExercises.length} complete`;
  elements.exerciseChecklist.dataset.sessionKey = sessionKey;
  elements.exerciseChecklist.innerHTML = sessionExercises
    .map(
      (exercise) => `
        <li>
          <label>
            <input type="checkbox" value="${exercise.id}" ${completedIds.has(exercise.id) ? "checked" : ""} />
            <span>
              <strong>${exercise.name}</strong>
              <span>${exercise.prescription} - ${exercise.cue}</span>
            </span>
          </label>
        </li>
      `,
    )
    .join("");
}

function renderHabitState() {
  let completedHabits = 0;

  elements.habitInputs.forEach((input) => {
    input.checked = Boolean(state.habits[input.dataset.habit]);

    if (input.checked) {
      completedHabits += 1;
    }
  });

  const score = 50 + completedHabits * 15;
  elements.readinessScore.textContent = `${Math.min(score, 95)}%`;
}

function renderFilters() {
  const muscles = ["All", ...new Set(exercises.map((exercise) => exercise.muscle))];

  elements.muscleFilters.innerHTML = muscles
    .map(
      (muscle) => `
        <button class="filter-tab ${state.selectedMuscle === muscle ? "active" : ""}" type="button" data-muscle="${muscle}">
          ${muscle}
        </button>
      `,
    )
    .join("");
}

function renderExerciseGrid() {
  const query = state.search.trim().toLowerCase();
  const filteredExercises = exercises.filter((exercise) => {
    const muscleMatches = state.selectedMuscle === "All" || exercise.muscle === state.selectedMuscle;
    const searchTarget = `${exercise.name} ${exercise.equipment} ${exercise.prescription} ${exercise.cue}`.toLowerCase();
    const searchMatches = !query || searchTarget.includes(query);

    return muscleMatches && searchMatches;
  });

  elements.exerciseSearch.value = state.search;
  elements.exerciseGrid.innerHTML = filteredExercises.length
    ? filteredExercises
        .map(
          (exercise) => `
            <article class="exercise-card">
              <div class="exercise-meta">
                <span>${exercise.muscle}</span>
                <span>${exercise.equipment}</span>
              </div>
              <h3>${exercise.name}</h3>
              <p><strong>${exercise.prescription}</strong></p>
              <p>${exercise.cue}</p>
            </article>
          `,
        )
        .join("")
    : '<div class="empty-state">No exercises match those filters. Try a different muscle group or search term.</div>';
}

function renderApp() {
  const plan = createPlan();
  const featuredSession = getFeaturedSession(plan);

  renderGoalOptions();
  renderPlan(plan);
  renderSession(featuredSession);
  renderHabitState();
  renderFilters();
  renderExerciseGrid();
}

function updatePlanner(updates) {
  state = { ...state, ...updates };
  saveState();
  renderApp();
}

elements.goalOptions.addEventListener("change", (event) => {
  if (event.target.matches("input[name='goal']")) {
    updatePlanner({ goal: event.target.value });
  }
});

elements.daysRange.addEventListener("input", (event) => {
  updatePlanner({ days: Number(event.target.value) });
});

elements.levelSelect.addEventListener("change", (event) => {
  updatePlanner({ level: event.target.value });
});

elements.exerciseChecklist.addEventListener("change", (event) => {
  if (!event.target.matches("input[type='checkbox']")) {
    return;
  }

  const sessionKey = elements.exerciseChecklist.dataset.sessionKey;
  const checkedIds = [...elements.exerciseChecklist.querySelectorAll("input:checked")].map((input) => input.value);

  state.completed = {
    ...state.completed,
    [sessionKey]: checkedIds,
  };
  saveState();
  renderSession(getFeaturedSession(createPlan()));
});

elements.resetChecklist.addEventListener("click", () => {
  const sessionKey = elements.exerciseChecklist.dataset.sessionKey;
  state.completed = {
    ...state.completed,
    [sessionKey]: [],
  };
  saveState();
  renderSession(getFeaturedSession(createPlan()));
});

elements.habitInputs.forEach((input) => {
  input.addEventListener("change", () => {
    state.habits = {
      ...state.habits,
      [input.dataset.habit]: input.checked,
    };
    saveState();
    renderHabitState();
  });
});

elements.exerciseSearch.addEventListener("input", (event) => {
  state.search = event.target.value;
  saveState();
  renderExerciseGrid();
});

elements.muscleFilters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-muscle]");

  if (!button) {
    return;
  }

  state.selectedMuscle = button.dataset.muscle;
  saveState();
  renderFilters();
  renderExerciseGrid();
});

renderApp();
