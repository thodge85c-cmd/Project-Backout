    // Exercise Library
    const defaultExerciseLibrary = [
    {
        "id": "e1",
        "name": "Bench Press",
        "muscle": "Chest",
        "muscles": [
            "Chest",
            "Triceps",
            "Shoulders"
        ]
    },
    {
        "id": "e2",
        "name": "Incline Bench Press",
        "muscle": "Chest",
        "muscles": [
            "Chest",
            "Shoulders",
            "Triceps"
        ]
    },
    {
        "id": "e3",
        "name": "Decline Bench Press",
        "muscle": "Chest",
        "muscles": [
            "Chest",
            "Triceps",
            "Shoulders"
        ]
    },
    {
        "id": "e4",
        "name": "Dumbbell Bench Press",
        "muscle": "Chest",
        "muscles": [
            "Chest",
            "Triceps",
            "Shoulders"
        ]
    },
    {
        "id": "e5",
        "name": "Incline Dumbbell Press",
        "muscle": "Chest",
        "muscles": [
            "Chest",
            "Shoulders",
            "Triceps"
        ]
    },
    {
        "id": "e6",
        "name": "Machine Chest Press",
        "muscle": "Chest",
        "muscles": [
            "Chest",
            "Triceps",
            "Shoulders"
        ]
    },
    {
        "id": "e7",
        "name": "Push-Up",
        "muscle": "Chest",
        "muscles": [
            "Chest",
            "Triceps",
            "Shoulders",
            "Abs"
        ]
    },
    {
        "id": "e8",
        "name": "Weighted Push-Up",
        "muscle": "Chest",
        "muscles": [
            "Chest",
            "Triceps",
            "Shoulders",
            "Abs"
        ]
    },
    {
        "id": "e9",
        "name": "Dips",
        "muscle": "Chest",
        "muscles": [
            "Chest",
            "Triceps",
            "Shoulders"
        ]
    },
    {
        "id": "e10",
        "name": "Weighted Dips",
        "muscle": "Chest",
        "muscles": [
            "Chest",
            "Triceps",
            "Shoulders"
        ]
    },
    {
        "id": "e11",
        "name": "Cable Crossover",
        "muscle": "Chest",
        "muscles": [
            "Chest",
            "Shoulders"
        ]
    },
    {
        "id": "e12",
        "name": "Machine Pec Fly",
        "muscle": "Chest",
        "muscles": [
            "Chest",
            "Shoulders"
        ]
    },
    {
        "id": "e13",
        "name": "Dumbbell Fly",
        "muscle": "Chest",
        "muscles": [
            "Chest",
            "Shoulders"
        ]
    },
    {
        "id": "e14",
        "name": "Incline Dumbbell Fly",
        "muscle": "Chest",
        "muscles": [
            "Chest",
            "Shoulders"
        ]
    },
    {
        "id": "e15",
        "name": "Guillotine Press",
        "muscle": "Chest",
        "muscles": [
            "Chest",
            "Shoulders"
        ]
    },
    {
        "id": "e16",
        "name": "Pullover",
        "muscle": "Chest",
        "muscles": [
            "Chest",
            "Back",
            "Triceps"
        ]
    },
    {
        "id": "e17",
        "name": "Overhead Press",
        "muscle": "Shoulders",
        "muscles": [
            "Shoulders",
            "Triceps",
            "Traps"
        ]
    },
    {
        "id": "e18",
        "name": "Seated Dumbbell Press",
        "muscle": "Shoulders",
        "muscles": [
            "Shoulders",
            "Triceps"
        ]
    },
    {
        "id": "e19",
        "name": "Arnold Press",
        "muscle": "Shoulders",
        "muscles": [
            "Shoulders",
            "Triceps"
        ]
    },
    {
        "id": "e20",
        "name": "Machine Shoulder Press",
        "muscle": "Shoulders",
        "muscles": [
            "Shoulders",
            "Triceps"
        ]
    },
    {
        "id": "e21",
        "name": "Lateral Raise",
        "muscle": "Shoulders",
        "muscles": [
            "Shoulders",
            "Traps"
        ]
    },
    {
        "id": "e22",
        "name": "Cable Lateral Raise",
        "muscle": "Shoulders",
        "muscles": [
            "Shoulders",
            "Traps"
        ]
    },
    {
        "id": "e23",
        "name": "Front Raise",
        "muscle": "Shoulders",
        "muscles": [
            "Shoulders"
        ]
    },
    {
        "id": "e24",
        "name": "Cable Front Raise",
        "muscle": "Shoulders",
        "muscles": [
            "Shoulders"
        ]
    },
    {
        "id": "e25",
        "name": "Upright Row",
        "muscle": "Shoulders",
        "muscles": [
            "Shoulders",
            "Traps",
            "Biceps"
        ]
    },
    {
        "id": "e26",
        "name": "Rear Delt Fly",
        "muscle": "Shoulders",
        "muscles": [
            "Shoulders",
            "Back"
        ]
    },
    {
        "id": "e27",
        "name": "Cable Rear Delt Fly",
        "muscle": "Shoulders",
        "muscles": [
            "Shoulders",
            "Back"
        ]
    },
    {
        "id": "e28",
        "name": "Face Pulls",
        "muscle": "Shoulders",
        "muscles": [
            "Shoulders",
            "Back",
            "Traps",
            "Biceps"
        ]
    },
    {
        "id": "e29",
        "name": "Push Press",
        "muscle": "Shoulders",
        "muscles": [
            "Shoulders",
            "Triceps",
            "Quads",
            "Glutes"
        ]
    },
    {
        "id": "e30",
        "name": "Deadlift",
        "muscle": "Back",
        "muscles": [
            "Back",
            "Hamstrings",
            "Glutes",
            "LowerBack",
            "Traps",
            "Forearms"
        ]
    },
    {
        "id": "e31",
        "name": "Sumo Deadlift",
        "muscle": "Back",
        "muscles": [
            "Back",
            "Quads",
            "Glutes",
            "LowerBack",
            "Hamstrings",
            "Forearms"
        ]
    },
    {
        "id": "e32",
        "name": "Romanian Deadlift",
        "muscle": "Hamstrings",
        "muscles": [
            "Hamstrings",
            "Glutes",
            "LowerBack",
            "Back"
        ]
    },
    {
        "id": "e33",
        "name": "Deficit Deadlift",
        "muscle": "Back",
        "muscles": [
            "Back",
            "Hamstrings",
            "Glutes",
            "LowerBack",
            "Quads"
        ]
    },
    {
        "id": "e34",
        "name": "Rack Pull",
        "muscle": "Back",
        "muscles": [
            "Back",
            "Hamstrings",
            "Glutes",
            "LowerBack",
            "Forearms"
        ]
    },
    {
        "id": "e35",
        "name": "Barbell Row",
        "muscle": "Back",
        "muscles": [
            "Back",
            "Biceps",
            "LowerBack"
        ]
    },
    {
        "id": "e36",
        "name": "Pendlay Row",
        "muscle": "Back",
        "muscles": [
            "Back",
            "Biceps",
            "LowerBack",
            "Hamstrings"
        ]
    },
    {
        "id": "e37",
        "name": "T-Bar Row",
        "muscle": "Back",
        "muscles": [
            "Back",
            "Biceps",
            "LowerBack"
        ]
    },
    {
        "id": "e38",
        "name": "Dumbbell Row",
        "muscle": "Back",
        "muscles": [
            "Back",
            "Biceps"
        ]
    },
    {
        "id": "e39",
        "name": "Meadows Row",
        "muscle": "Back",
        "muscles": [
            "Back",
            "Biceps"
        ]
    },
    {
        "id": "e40",
        "name": "Seated Cable Row",
        "muscle": "Back",
        "muscles": [
            "Back",
            "Biceps"
        ]
    },
    {
        "id": "e41",
        "name": "Lat Pulldown",
        "muscle": "Back",
        "muscles": [
            "Back",
            "Biceps"
        ]
    },
    {
        "id": "e42",
        "name": "Close-Grip Pulldown",
        "muscle": "Back",
        "muscles": [
            "Back",
            "Biceps"
        ]
    },
    {
        "id": "e43",
        "name": "Straight Arm Pulldown",
        "muscle": "Back",
        "muscles": [
            "Back",
            "Triceps"
        ]
    },
    {
        "id": "e44",
        "name": "Pull-Up",
        "muscle": "Back",
        "muscles": [
            "Back",
            "Biceps",
            "Abs"
        ]
    },
    {
        "id": "e45",
        "name": "Weighted Pull-Up",
        "muscle": "Back",
        "muscles": [
            "Back",
            "Biceps",
            "Abs"
        ]
    },
    {
        "id": "e46",
        "name": "Chin-Up",
        "muscle": "Back",
        "muscles": [
            "Back",
            "Biceps",
            "Abs"
        ]
    },
    {
        "id": "e47",
        "name": "Machine Row",
        "muscle": "Back",
        "muscles": [
            "Back",
            "Biceps"
        ]
    },
    {
        "id": "e48",
        "name": "Good Morning",
        "muscle": "Hamstrings",
        "muscles": [
            "Hamstrings",
            "LowerBack",
            "Glutes"
        ]
    },
    {
        "id": "e49",
        "name": "Back Extension",
        "muscle": "LowerBack",
        "muscles": [
            "LowerBack",
            "Glutes",
            "Hamstrings"
        ]
    },
    {
        "id": "e50",
        "name": "Superman",
        "muscle": "LowerBack",
        "muscles": [
            "LowerBack",
            "Hamstrings",
            "Glutes"
        ]
    },
    {
        "id": "e51",
        "name": "Reverse Hyperextension",
        "muscle": "LowerBack",
        "muscles": [
            "LowerBack",
            "Glutes",
            "Hamstrings"
        ]
    },
    {
        "id": "e52",
        "name": "Barbell Shrug",
        "muscle": "Traps",
        "muscles": [
            "Traps",
            "Forearms"
        ]
    },
    {
        "id": "e53",
        "name": "Dumbbell Shrug",
        "muscle": "Traps",
        "muscles": [
            "Traps",
            "Forearms"
        ]
    },
    {
        "id": "e54",
        "name": "Trap Bar Shrug",
        "muscle": "Traps",
        "muscles": [
            "Traps",
            "Forearms"
        ]
    },
    {
        "id": "e55",
        "name": "Farmer Walk",
        "muscle": "Traps",
        "muscles": [
            "Traps",
            "Forearms",
            "Abs"
        ]
    },
    {
        "id": "e56",
        "name": "Barbell Curl",
        "muscle": "Biceps",
        "muscles": [
            "Biceps",
            "Forearms"
        ]
    },
    {
        "id": "e57",
        "name": "EZ Bar Curl",
        "muscle": "Biceps",
        "muscles": [
            "Biceps",
            "Forearms"
        ]
    },
    {
        "id": "e58",
        "name": "Dumbbell Curl",
        "muscle": "Biceps",
        "muscles": [
            "Biceps",
            "Forearms"
        ]
    },
    {
        "id": "e59",
        "name": "Hammer Curl",
        "muscle": "Biceps",
        "muscles": [
            "Biceps",
            "Forearms"
        ]
    },
    {
        "id": "e60",
        "name": "Preacher Curl",
        "muscle": "Biceps",
        "muscles": [
            "Biceps",
            "Forearms"
        ]
    },
    {
        "id": "e61",
        "name": "Cable Curl",
        "muscle": "Biceps",
        "muscles": [
            "Biceps"
        ]
    },
    {
        "id": "e62",
        "name": "Concentration Curl",
        "muscle": "Biceps",
        "muscles": [
            "Biceps"
        ]
    },
    {
        "id": "e63",
        "name": "Incline Dumbbell Curl",
        "muscle": "Biceps",
        "muscles": [
            "Biceps"
        ]
    },
    {
        "id": "e64",
        "name": "Spider Curl",
        "muscle": "Biceps",
        "muscles": [
            "Biceps"
        ]
    },
    {
        "id": "e65",
        "name": "Tricep Pushdown",
        "muscle": "Triceps",
        "muscles": [
            "Triceps"
        ]
    },
    {
        "id": "e66",
        "name": "Overhead Tricep Extension",
        "muscle": "Triceps",
        "muscles": [
            "Triceps"
        ]
    },
    {
        "id": "e67",
        "name": "Skull Crusher",
        "muscle": "Triceps",
        "muscles": [
            "Triceps"
        ]
    },
    {
        "id": "e68",
        "name": "Close-Grip Bench Press",
        "muscle": "Triceps",
        "muscles": [
            "Triceps",
            "Chest",
            "Shoulders"
        ]
    },
    {
        "id": "e69",
        "name": "Dumbbell Tricep Extension",
        "muscle": "Triceps",
        "muscles": [
            "Triceps"
        ]
    },
    {
        "id": "e70",
        "name": "Tricep Kickback",
        "muscle": "Triceps",
        "muscles": [
            "Triceps"
        ]
    },
    {
        "id": "e71",
        "name": "JM Press",
        "muscle": "Triceps",
        "muscles": [
            "Triceps",
            "Chest"
        ]
    },
    {
        "id": "e72",
        "name": "Diamond Push-Up",
        "muscle": "Triceps",
        "muscles": [
            "Triceps",
            "Chest",
            "Shoulders"
        ]
    },
    {
        "id": "e73",
        "name": "Wrist Curl",
        "muscle": "Forearms",
        "muscles": [
            "Forearms"
        ]
    },
    {
        "id": "e74",
        "name": "Reverse Wrist Curl",
        "muscle": "Forearms",
        "muscles": [
            "Forearms"
        ]
    },
    {
        "id": "e75",
        "name": "Reverse Barbell Curl",
        "muscle": "Forearms",
        "muscles": [
            "Forearms",
            "Biceps"
        ]
    },
    {
        "id": "e76",
        "name": "Zottman Curl",
        "muscle": "Forearms",
        "muscles": [
            "Forearms",
            "Biceps"
        ]
    },
    {
        "id": "e77",
        "name": "Dead Hang",
        "muscle": "Forearms",
        "muscles": [
            "Forearms",
            "Back"
        ]
    },
    {
        "id": "e78",
        "name": "Plate Pinch",
        "muscle": "Forearms",
        "muscles": [
            "Forearms"
        ]
    },
    {
        "id": "e79",
        "name": "Squat",
        "muscle": "Quads",
        "muscles": [
            "Quads",
            "Glutes",
            "LowerBack",
            "Adductors"
        ]
    },
    {
        "id": "e80",
        "name": "Front Squat",
        "muscle": "Quads",
        "muscles": [
            "Quads",
            "Glutes",
            "Abs",
            "LowerBack"
        ]
    },
    {
        "id": "e81",
        "name": "Bulgarian Split Squat",
        "muscle": "Quads",
        "muscles": [
            "Quads",
            "Glutes",
            "Hamstrings"
        ]
    },
    {
        "id": "e82",
        "name": "Goblet Squat",
        "muscle": "Quads",
        "muscles": [
            "Quads",
            "Abs",
            "Glutes"
        ]
    },
    {
        "id": "e83",
        "name": "Leg Press",
        "muscle": "Quads",
        "muscles": [
            "Quads",
            "Glutes",
            "Hamstrings"
        ]
    },
    {
        "id": "e84",
        "name": "Hack Squat",
        "muscle": "Quads",
        "muscles": [
            "Quads",
            "Glutes"
        ]
    },
    {
        "id": "e85",
        "name": "Leg Extension",
        "muscle": "Quads",
        "muscles": [
            "Quads"
        ]
    },
    {
        "id": "e86",
        "name": "Sissy Squat",
        "muscle": "Quads",
        "muscles": [
            "Quads"
        ]
    },
    {
        "id": "e87",
        "name": "Lunges",
        "muscle": "Quads",
        "muscles": [
            "Quads",
            "Glutes",
            "Hamstrings"
        ]
    },
    {
        "id": "e88",
        "name": "Walking Lunges",
        "muscle": "Quads",
        "muscles": [
            "Quads",
            "Glutes",
            "Hamstrings"
        ]
    },
    {
        "id": "e89",
        "name": "Step-Ups",
        "muscle": "Quads",
        "muscles": [
            "Quads",
            "Glutes",
            "Hamstrings"
        ]
    },
    {
        "id": "e90",
        "name": "Lying Leg Curl",
        "muscle": "Hamstrings",
        "muscles": [
            "Hamstrings",
            "Calves"
        ]
    },
    {
        "id": "e91",
        "name": "Seated Leg Curl",
        "muscle": "Hamstrings",
        "muscles": [
            "Hamstrings",
            "Calves"
        ]
    },
    {
        "id": "e92",
        "name": "Nordic Hamstring Curl",
        "muscle": "Hamstrings",
        "muscles": [
            "Hamstrings",
            "Glutes",
            "Calves"
        ]
    },
    {
        "id": "e93",
        "name": "Glute Ham Raise",
        "muscle": "Hamstrings",
        "muscles": [
            "Hamstrings",
            "Glutes"
        ]
    },
    {
        "id": "e94",
        "name": "Stiff-Leg Deadlift",
        "muscle": "Hamstrings",
        "muscles": [
            "Hamstrings",
            "Glutes",
            "LowerBack"
        ]
    },
    {
        "id": "e95",
        "name": "Cable Pull Through",
        "muscle": "Hamstrings",
        "muscles": [
            "Hamstrings",
            "Glutes",
            "LowerBack"
        ]
    },
    {
        "id": "e96",
        "name": "Hip Thrust",
        "muscle": "Glutes",
        "muscles": [
            "Glutes",
            "Hamstrings"
        ]
    },
    {
        "id": "e97",
        "name": "Glute Bridge",
        "muscle": "Glutes",
        "muscles": [
            "Glutes",
            "Hamstrings"
        ]
    },
    {
        "id": "e98",
        "name": "Cable Kickback",
        "muscle": "Glutes",
        "muscles": [
            "Glutes",
            "Hamstrings"
        ]
    },
    {
        "id": "e99",
        "name": "Kettlebell Swing",
        "muscle": "Glutes",
        "muscles": [
            "Glutes",
            "Hamstrings",
            "LowerBack"
        ]
    },
    {
        "id": "e100",
        "name": "Hip Adduction Machine",
        "muscle": "Adductors",
        "muscles": [
            "Adductors"
        ]
    },
    {
        "id": "e101",
        "name": "Hip Abduction Machine",
        "muscle": "Glutes",
        "muscles": [
            "Glutes"
        ]
    },
    {
        "id": "e102",
        "name": "Copenhagen Plank",
        "muscle": "Adductors",
        "muscles": [
            "Adductors",
            "Obliques"
        ]
    },
    {
        "id": "e103",
        "name": "Standing Calf Raise",
        "muscle": "Calves",
        "muscles": [
            "Calves"
        ]
    },
    {
        "id": "e104",
        "name": "Seated Calf Raise",
        "muscle": "Calves",
        "muscles": [
            "Calves"
        ]
    },
    {
        "id": "e105",
        "name": "Donkey Calf Raise",
        "muscle": "Calves",
        "muscles": [
            "Calves"
        ]
    },
    {
        "id": "e106",
        "name": "Leg Press Calf Raise",
        "muscle": "Calves",
        "muscles": [
            "Calves"
        ]
    },
    {
        "id": "e107",
        "name": "Tibialis Raise",
        "muscle": "Calves",
        "muscles": [
            "Calves"
        ]
    },
    {
        "id": "e108",
        "name": "Crunch",
        "muscle": "Abs",
        "muscles": [
            "Abs"
        ]
    },
    {
        "id": "e109",
        "name": "Plank",
        "muscle": "Abs",
        "muscles": [
            "Abs",
            "Obliques"
        ]
    },
    {
        "id": "e110",
        "name": "Hanging Leg Raise",
        "muscle": "Abs",
        "muscles": [
            "Abs"
        ]
    },
    {
        "id": "e111",
        "name": "Hanging Knee Raise",
        "muscle": "Abs",
        "muscles": [
            "Abs"
        ]
    },
    {
        "id": "e112",
        "name": "L-Sit",
        "muscle": "Abs",
        "muscles": [
            "Abs",
            "Quads"
        ]
    },
    {
        "id": "e113",
        "name": "Ab Rollout",
        "muscle": "Abs",
        "muscles": [
            "Abs",
            "Back",
            "Shoulders"
        ]
    },
    {
        "id": "e114",
        "name": "Cable Crunch",
        "muscle": "Abs",
        "muscles": [
            "Abs"
        ]
    },
    {
        "id": "e115",
        "name": "Reverse Crunch",
        "muscle": "Abs",
        "muscles": [
            "Abs"
        ]
    },
    {
        "id": "e116",
        "name": "Bicycle Crunch",
        "muscle": "Abs",
        "muscles": [
            "Abs",
            "Obliques"
        ]
    },
    {
        "id": "e117",
        "name": "Russian Twist",
        "muscle": "Obliques",
        "muscles": [
            "Obliques",
            "Abs"
        ]
    },
    {
        "id": "e118",
        "name": "Woodchopper",
        "muscle": "Obliques",
        "muscles": [
            "Obliques",
            "Abs"
        ]
    },
    {
        "id": "e119",
        "name": "Side Plank",
        "muscle": "Obliques",
        "muscles": [
            "Obliques",
            "Abs"
        ]
    },
    {
        "id": "e120",
        "name": "V-Up",
        "muscle": "Abs",
        "muscles": [
            "Abs",
            "Quads"
        ]
    },
    {
        "id": "e121",
        "name": "Dragon Flag",
        "muscle": "Abs",
        "muscles": [
            "Abs",
            "Quads",
            "Triceps"
        ]
    },
    {
        "id": "e122",
        "name": "Power Clean",
        "muscle": "Back",
        "muscles": [
            "Back",
            "Hamstrings",
            "Glutes",
            "Quads",
            "Traps"
        ]
    },
    {
        "id": "e123",
        "name": "Power Snatch",
        "muscle": "Back",
        "muscles": [
            "Back",
            "Hamstrings",
            "Glutes",
            "Quads",
            "Traps",
            "Shoulders"
        ]
    },
    {
        "id": "e124",
        "name": "Clean and Jerk",
        "muscle": "Quads",
        "muscles": [
            "Quads",
            "Hamstrings",
            "Glutes",
            "Back",
            "Shoulders",
            "Triceps"
        ]
    },
    {
        "id": "e125",
        "name": "Muscle-Up",
        "muscle": "Back",
        "muscles": [
            "Back",
            "Triceps",
            "Chest",
            "Shoulders",
            "Abs"
        ]
    },
    {
        "id": "e126",
        "name": "Thruster",
        "muscle": "Shoulders",
        "muscles": [
            "Shoulders",
            "Quads",
            "Glutes",
            "Triceps"
        ]
    }
];

    // Load state or create fresh
    const existingRaw = localStorage.getItem('fitnessState');
    let AppState;
    if(existingRaw) {
      AppState = JSON.parse(existingRaw);
      // Patch: remove empty pre-seeded workouts from old versions
      AppState.workoutDays = AppState.workoutDays.filter(d => {
        if((d.id === 'wd_1' || d.id === 'wd_2') && d.exercises.length === 0) return false;
        return true;
      });
      AppState.exerciseLibrary = defaultExerciseLibrary;
      // Ensure sets arrays exist on all exercises
      AppState.workoutDays.forEach(day => {
        day.exercises.forEach(ex => {
          if(!ex.sets) ex.sets = [];
          if(!ex.muscles) ex.muscles = [ex.muscle];
        });
      });
    } else {
      AppState = {
        workoutDays: [],
        exerciseLibrary: defaultExerciseLibrary,
        sessions: [],
        activeSession: null,
        bodyWeight: [],
        goalWeight: null,
        muscleLastTrained: {},
        schedule: {},
        settings: {}
      };
    }

    let activeWorkoutDayId = null;

    function saveState() {
       localStorage.setItem('fitnessState', JSON.stringify(AppState));
    }

    // ── Navigation ──
    const navItems = document.querySelectorAll('.nav-item');
    const views = document.querySelectorAll('.view');
    const headerTitle = document.getElementById('app-header');

    navItems.forEach(item => {
      item.addEventListener('click', () => {
        navItems.forEach(n => n.classList.remove('active'));
        item.classList.add('active');
        const targetId = item.getAttribute('data-target');
        views.forEach(v => v.classList.remove('active'));
        document.getElementById(targetId).classList.add('active');
        headerTitle.textContent = item.querySelector('span').textContent;
        // Re-render dynamic views
        if(targetId === 'view-history') renderHistoryView();
        if(targetId === 'view-calendar') renderCalendarView();
        if(targetId === 'view-body') { renderWeightHistory(); updateMusclesSVG(); renderMuscleStatusList(); }
        if(targetId === 'view-sets') renderSetsView();
      });
    });

    // ── Sets View ──
    function renderSetsView() {
      const container = document.getElementById('workout-days-list');
      container.innerHTML = '';
      if(AppState.workoutDays.length === 0) {
        container.innerHTML = '<div style="text-align:center; padding:40px 20px;"><p style="color:var(--text-sec); font-size:16px;">No workout days yet.</p><p style="color:var(--text-sec); font-size:13px; margin-top:8px;">Tap the button below to create your first workout!</p></div>';
        return;
      }
      AppState.workoutDays.forEach(day => {
        const div = document.createElement('div');
        div.className = 'card';
        div.style.cursor = 'pointer';
        div.onclick = () => openWorkoutDetail(day.id);
        div.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <div>
              <h3>${day.name}</h3>
              <p style="color: var(--text-sec); margin-top: 5px; font-size:14px;">${day.exercises.length} Exercise${day.exercises.length !== 1 ? 's' : ''}</p>
            </div>
            <div style="color:var(--text-sec); font-size:20px;">›</div>
          </div>
        `;
        container.appendChild(div);
      });
    }

    function showNewWorkoutModal() {
      document.getElementById('new-workout-modal').classList.add('active');
      const input = document.getElementById('new-workout-name');
      input.value = '';
      setTimeout(() => input.focus(), 100);
    }

    function hideNewWorkoutModal() {
      document.getElementById('new-workout-modal').classList.remove('active');
    }

    function confirmNewWorkoutDay() {
      const name = document.getElementById('new-workout-name').value.trim();
      if(name) {
        AppState.workoutDays.push({
          id: 'wd_' + Date.now(),
          name: name,
          exercises: []
        });
        saveState();
        renderSetsView();
        hideNewWorkoutModal();
      }
    }

    // Enter key support for modal
    document.getElementById('new-workout-name').addEventListener('keydown', e => {
      if(e.key === 'Enter') confirmNewWorkoutDay();
    });

    function deleteWorkoutDay() {
      if(activeWorkoutDayId) {
        AppState.workoutDays = AppState.workoutDays.filter(d => d.id !== activeWorkoutDayId);
        
        // Clean up schedule if this workout is deleted
        if (AppState.schedule) {
            Object.keys(AppState.schedule).forEach(dateStr => {
                if(AppState.schedule[dateStr] === activeWorkoutDayId) {
                    delete AppState.schedule[dateStr];
                }
            });
        }
        
        saveState();
        closeWorkoutDetail();
        renderSetsView();
        renderCalendarView();
      }
    }

    function openWorkoutDetail(dayId) {
      activeWorkoutDayId = dayId;
      const day = AppState.workoutDays.find(d => d.id === dayId);
      document.getElementById('workout-detail-title').innerText = day.name;
      
      const exContainer = document.getElementById('workout-detail-exercises');
      exContainer.innerHTML = '';
      
      // Show/hide complete button based on whether exercises exist
      document.getElementById('complete-workout-btn').style.display = day.exercises.length > 0 ? 'block' : 'none';

      if (day.exercises.length === 0) {
        exContainer.innerHTML = '<p style="color:var(--text-sec); text-align:center; margin-top:20px;">No exercises added yet.</p>';
      } else {
        day.exercises.forEach((ex, idx) => {
          const div = document.createElement('div');
          div.className = 'card';
          
          // Build sets HTML
          let setsHtml = '';
          if(!ex.sets) ex.sets = [];
          ex.sets.forEach((set, si) => {
            setsHtml += `
              <div style="display:flex; gap:8px; align-items:center; margin-bottom:8px;" data-ex="${idx}" data-set="${si}">
                <span style="color:var(--text-sec); font-size:12px; width:35px;">Set ${si+1}</span>
                <input type="number" value="${set.reps || ''}" placeholder="Reps" onchange="updateSet(${idx},${si},'reps',this.value)" style="flex:1; background:var(--bg); border:1px solid var(--card-border); color:white; padding:8px; border-radius:6px; font-size:14px; font-family:inherit; text-align:center;" />
                <span style="color:var(--text-sec); font-size:12px;">×</span>
                <input type="number" value="${set.weight || ''}" placeholder="lbs" onchange="updateSet(${idx},${si},'weight',this.value)" style="flex:1; background:var(--bg); border:1px solid var(--card-border); color:white; padding:8px; border-radius:6px; font-size:14px; font-family:inherit; text-align:center;" />
                <button onclick="removeSet(${idx},${si})" style="background:transparent; border:none; color:var(--red); font-size:16px; cursor:pointer; padding:4px;">✕</button>
              </div>
            `;
          });

          div.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <h4 style="color:var(--accent);">${ex.name}</h4>
              <button onclick="removeExercise(${idx})" style="background:transparent; border:none; color:var(--red); font-size:18px; cursor:pointer;">&times;</button>
            </div>
            <span style="font-size:12px; color:var(--text-sec); background:#333; padding:2px 8px; border-radius:10px; display:inline-block; margin-top:6px; margin-bottom:12px;">${ex.muscle}</span>
            <div id="sets-container-${idx}">
              ${setsHtml}
            </div>
            <button onclick="addSet(${idx})" style="background:transparent; border:1px dashed var(--card-border); color:var(--accent); padding:8px; border-radius:8px; width:100%; cursor:pointer; font-size:13px; font-family:inherit;">+ Add Set</button>
          `;
          exContainer.appendChild(div);
        });
      }
      
      document.getElementById('subview-workout-detail').style.display = 'block';
    }

    function addSet(exIdx) {
      const day = AppState.workoutDays.find(d => d.id === activeWorkoutDayId);
      if(!day.exercises[exIdx].sets) day.exercises[exIdx].sets = [];
      day.exercises[exIdx].sets.push({ reps: '', weight: '' });
      saveState();
      openWorkoutDetail(activeWorkoutDayId);
    }

    function removeSet(exIdx, setIdx) {
      const day = AppState.workoutDays.find(d => d.id === activeWorkoutDayId);
      day.exercises[exIdx].sets.splice(setIdx, 1);
      saveState();
      openWorkoutDetail(activeWorkoutDayId);
    }

    function updateSet(exIdx, setIdx, field, value) {
      const day = AppState.workoutDays.find(d => d.id === activeWorkoutDayId);
      day.exercises[exIdx].sets[setIdx][field] = value;
      saveState();
    }

    function completeWorkout() {
      const day = AppState.workoutDays.find(d => d.id === activeWorkoutDayId);
      if(!day) return;
      
      const now = new Date().toISOString();
      // Count total sets per muscle group
      const muscleSetsMap = {};
      day.exercises.forEach(ex => {
        const setCount = (ex.sets || []).length;
        const targetMuscles = (ex.muscles && ex.muscles.length > 0) ? ex.muscles : [ex.muscle];
        targetMuscles.forEach(m => {
          if(!muscleSetsMap[m]) muscleSetsMap[m] = 0;
          muscleSetsMap[m] += setCount;
        });
      });

      // Update muscleLastTrained with date AND set count
      Object.keys(muscleSetsMap).forEach(muscle => {
        AppState.muscleLastTrained[muscle] = {
          date: now,
          sets: muscleSetsMap[muscle]
        };
      });

      // Log the workout to sessions history
      AppState.sessions.push({
          date: now,
          workoutName: day.name,
          workoutId: day.id
      });

      saveState();
      updateMusclesSVG();
      renderMuscleStatusList();
      renderSessionHistoryChips();
      renderHistoryView();
      renderCalendarView();

      // Visual feedback
      const btn = document.getElementById('complete-workout-btn');
      const muscleList = Object.keys(muscleSetsMap).join(', ');
      btn.innerText = '✓ Workout Logged!';
      btn.style.background = '#333';
      btn.style.color = 'var(--accent)';
      setTimeout(() => {
        btn.innerText = '✓ Complete Workout';
        btn.style.background = '';
        btn.style.color = '';
      }, 2000);
    }

    function closeWorkoutDetail() {
      document.getElementById('subview-workout-detail').style.display = 'none';
      activeWorkoutDayId = null;
    }
    
    function removeExercise(idx) {
      if(activeWorkoutDayId) {
        const day = AppState.workoutDays.find(d => d.id === activeWorkoutDayId);
        day.exercises.splice(idx, 1);
        saveState();
        openWorkoutDetail(activeWorkoutDayId);
      }
    }

    // ── Exercise Library ──
    function openExerciseLibrary() {
      document.getElementById('exercise-search').value = '';
      document.getElementById('subview-exercise-library').style.display = 'block';
      renderExerciseLibrary();
    }

    function closeExerciseLibrary() {
      document.getElementById('subview-exercise-library').style.display = 'none';
    }

    function renderExerciseLibrary() {
      const q = document.getElementById('exercise-search').value.toLowerCase();
      const list = document.getElementById('exercise-library-list');
      list.innerHTML = '';
      
      const filtered = AppState.exerciseLibrary.filter(ex => ex.name.toLowerCase().includes(q) || ex.muscle.toLowerCase().includes(q));
      
      // Group by muscle
      const groups = {};
      filtered.forEach(ex => {
        if(!groups[ex.muscle]) groups[ex.muscle] = [];
        groups[ex.muscle].push(ex);
      });

      Object.keys(groups).forEach(muscle => {
        const header = document.createElement('h4');
        header.style.cssText = 'color:var(--accent); margin:15px 0 8px; font-size:14px; text-transform:uppercase; letter-spacing:1px;';
        header.textContent = muscle;
        list.appendChild(header);

        groups[muscle].forEach(ex => {
          const div = document.createElement('div');
          div.className = 'card';
          div.style.cursor = 'pointer';
          div.style.display = 'flex';
          div.style.justifyContent = 'space-between';
          div.style.alignItems = 'center';
          div.onclick = () => addExerciseToWorkout(ex);
          div.innerHTML = `
            <h4 style="font-size:15px;">${ex.name}</h4>
            <div style="color:var(--accent); font-size:24px; line-height:1;">+</div>
          `;
          list.appendChild(div);
        });
      });
    }

    function addExerciseToWorkout(ex) {
      if(activeWorkoutDayId) {
        const day = AppState.workoutDays.find(d => d.id === activeWorkoutDayId);
        day.exercises.push({
          id: ex.id + '_' + Date.now(),
          name: ex.name,
          muscle: ex.muscle,
          muscles: ex.muscles || [ex.muscle],
          sets: []
        });
        saveState();
        closeExerciseLibrary();
        openWorkoutDetail(activeWorkoutDayId);
      }
    }

    // ── Session Timer ──
    let sessionInterval = null;
    let sessionStartTime = null;

    function toggleSession() {
      if(!AppState.activeSession) {
        AppState.activeSession = { startTime: Date.now() };
        saveState();
        document.getElementById('session-timer-label').style.display = 'none';
        document.getElementById('session-timer-display').style.display = 'block';
        document.getElementById('session-timer-circle').style.borderColor = 'var(--red)';
        document.getElementById('session-timer-circle').style.background = 'radial-gradient(circle, rgba(244,67,54,0.15) 0%, rgba(10,10,10,1) 70%)';
        document.getElementById('session-timer-circle').style.animation = 'pulse 2s infinite';
        document.getElementById('end-session-btn').style.display = 'block';
        sessionStartTime = AppState.activeSession.startTime;
        sessionInterval = setInterval(updateSessionTimer, 1000);
      }
    }

    function updateSessionTimer() {
        if(!sessionStartTime) return;
        const diff = Math.floor((Date.now() - sessionStartTime) / 1000);
        const h = String(Math.floor(diff / 3600)).padStart(2, '0');
        const m = String(Math.floor((diff % 3600) / 60)).padStart(2, '0');
        const s = String(diff % 60).padStart(2, '0');
        document.getElementById('session-timer-display').innerText = `${h}:${m}:${s}`;
    }

    function endSession() {
      if(AppState.activeSession) {
        clearInterval(sessionInterval);
        const duration = Math.floor((Date.now() - sessionStartTime) / 1000);
        AppState.sessions.push({
            date: new Date().toISOString(),
            duration: duration
        });
        AppState.activeSession = null;
        saveState();
        
        document.getElementById('session-timer-label').style.display = 'block';
        document.getElementById('session-timer-display').style.display = 'none';
        document.getElementById('session-timer-circle').style.borderColor = 'var(--accent)';
        document.getElementById('session-timer-circle').style.background = 'radial-gradient(circle, rgba(0,230,118,0.15) 0%, rgba(10,10,10,1) 70%)';
        document.getElementById('session-timer-circle').style.animation = 'none';
        document.getElementById('end-session-btn').style.display = 'none';
        renderSessionHistoryChips();
      }
    }

    function renderSessionHistoryChips() {
        const container = document.getElementById('session-history-chips');
        let html = '<h4 style="margin-bottom:10px;">Recent Sessions</h4>';
        if(AppState.sessions.length === 0) {
            html += '<p style="color:var(--text-sec); font-size:14px;">No recent sessions</p>';
        } else {
            const recent = AppState.sessions.slice(-5).reverse();
            recent.forEach(s => {
                const d = new Date(s.date);
                if (s.workoutName) {
                    html += `<div style="display:inline-block; background:#222; border:1px solid #333; padding:6px 12px; border-radius:15px; font-size:13px; margin-right:5px; margin-bottom:8px;">${d.toLocaleDateString()} • <span style="color:var(--accent);">${s.workoutName}</span></div>`;
                } else {
                    const minutes = Math.floor(s.duration / 60);
                    html += `<div style="display:inline-block; background:#222; border:1px solid #333; padding:6px 12px; border-radius:15px; font-size:13px; margin-right:5px; margin-bottom:8px;">${d.toLocaleDateString()} • <span style="color:var(--text-sec);">⏱ ${minutes}m</span></div>`;
                }
            });
        }
        container.innerHTML = html;
    }

    // ── Rest Timer ──
    let restTimeLeft = 90;
    let restInterval = null;

    function openRestTimer() {
        document.getElementById('rest-timer-modal').style.display = 'block';
        updateRestDisplay();
    }

    function closeRestTimer() {
        document.getElementById('rest-timer-modal').style.display = 'none';
    }

    function adjustRestTimer(delta) {
        if(restInterval) return;
        restTimeLeft = Math.max(0, restTimeLeft + delta);
        updateRestDisplay();
    }

    function updateRestDisplay() {
        const m = String(Math.floor(restTimeLeft / 60)).padStart(2, '0');
        const s = String(restTimeLeft % 60).padStart(2, '0');
        document.getElementById('rest-timer-display').innerText = `${m}:${s}`;
    }

    function startRestTimer() {
        const btn = document.getElementById('rest-timer-start-btn');
        if(restInterval) {
            clearInterval(restInterval);
            restInterval = null;
            btn.innerText = 'Start Rest';
            restTimeLeft = 90;
            updateRestDisplay();
        } else {
            btn.innerText = 'Stop';
            restInterval = setInterval(() => {
                restTimeLeft--;
                updateRestDisplay();
                if(restTimeLeft <= 0) {
                    clearInterval(restInterval);
                    restInterval = null;
                    btn.innerText = 'Start Rest';
                    restTimeLeft = 90;
                    if(navigator.vibrate) navigator.vibrate([200, 100, 200]);
                    // Audio beep
                    try {
                      const ctx = new (window.AudioContext || window.webkitAudioContext)();
                      const osc = ctx.createOscillator();
                      osc.frequency.value = 880;
                      osc.connect(ctx.destination);
                      osc.start(); osc.stop(ctx.currentTime + 0.3);
                    } catch(e) {}
                    alert('Rest time is over!');
                }
            }, 1000);
        }
    }

    // ── Body View — Weight ──
    function logWeight() {
      const val = document.getElementById('weight-input').value;
      if(val) {
        AppState.bodyWeight.push({ date: new Date().toISOString(), weight: parseFloat(val) });
        saveState();
        document.getElementById('weight-input').value = '';
        renderWeightHistory();
      }
    }

    function renderWeightHistory() {
      const list = document.getElementById('weight-history-list');
      list.innerHTML = '';
      const rev = [...AppState.bodyWeight].reverse().slice(0, 10);
      rev.forEach((entry, i) => {
         const div = document.createElement('div');
         div.style.cssText = 'display:flex; justify-content:space-between; margin-bottom:5px; border-bottom:1px solid var(--card-border); padding-bottom:5px;';
         const delta = i < rev.length - 1 ? (entry.weight - rev[i+1].weight).toFixed(1) : 0;
         const deltaColor = delta > 0 ? 'var(--red)' : delta < 0 ? 'var(--accent)' : 'var(--text-sec)';
         const deltaStr = delta > 0 ? `+${delta}` : delta;
         div.innerHTML = `<span style="color:var(--text-sec);">${new Date(entry.date).toLocaleDateString()}</span> <span><span style="color:var(--accent); font-weight:bold;">${entry.weight}</span> <span style="font-size:11px; color:${deltaColor};">${deltaStr}</span></span>`;
         list.appendChild(div);
      });
    }

    // ── Body View — Muscle Recovery ──
    const untouchedColor = '#2a2a2a';

    // Recovery formula: more sets = longer recovery
    // Base: 2 days + 1 extra day per 3 sets
    // e.g. 3 sets = 3 days, 6 sets = 4 days, 9 sets = 5 days
    function getRecoveryDays(sets) {
      return Math.min(2 + Math.ceil((sets || 1) / 3), 7);
    }

    function getMuscleData(muscleName) {
      const data = AppState.muscleLastTrained[muscleName];
      if(!data) return { daysAgo: -1, sets: 0, recoveryDays: 0, progress: 0 };

      // Handle old format (plain date string) for backwards compatibility
      let dateStr, sets;
      if(typeof data === 'string') {
        dateStr = data; sets = 3; // assume moderate for old data
      } else {
        dateStr = data.date; sets = data.sets || 1;
      }

      const daysAgo = Math.floor((Date.now() - new Date(dateStr).getTime()) / (1000 * 3600 * 24));
      const recoveryDays = getRecoveryDays(sets);
      const progress = Math.min(daysAgo / recoveryDays, 1); // 0 = just trained, 1 = fully recovered
      return { daysAgo, sets, recoveryDays, progress };
    }

    function getMuscleColor(muscleName) {
      const { daysAgo, progress } = getMuscleData(muscleName);
      if(daysAgo < 0) return untouchedColor;
      if(daysAgo === 0) return '#f44336';          // Red — trained today
      if(progress < 0.4) return '#ff9800';          // Orange — still sore
      if(progress < 0.85) return '#ffeb3b';         // Yellow — recovering
      return '#00e676';                              // Green — recovered
    }

    function updateMusclesSVG() {
      const allMuscles = ['Chest','Shoulders','Back','Traps','Biceps','Triceps','Forearms','Abs','Obliques','Quads','Hamstrings','Glutes','Calves','Adductors','LowerBack'];
      allMuscles.forEach(m => {
        const color = getMuscleColor(m);
        const els = document.querySelectorAll(`[data-muscle="${m}"]`);
        els.forEach(el => {
          if (el) el.setAttribute('fill', color);
        });
      });
    }

    function renderMuscleStatusList() {
      const container = document.getElementById('muscle-status-list');
      const allMuscles = ['Chest','Shoulders','Back','Traps','Biceps','Triceps','Forearms','Abs','Obliques','Quads','Hamstrings','Glutes','Calves','Adductors','LowerBack'];
      let html = '';
      allMuscles.forEach(m => {
         const { daysAgo, sets, recoveryDays, progress } = getMuscleData(m);
         const color = getMuscleColor(m);

         let label = 'Not tracked';
         let sublabel = '';
         if(daysAgo < 0) {
           label = '—';
           sublabel = '';
         } else if(progress >= 0.85) {
           label = 'Recovered ✓';
           sublabel = `${sets} sets • ${daysAgo}d ago`;
         } else {
           const daysLeft = Math.max(1, recoveryDays - daysAgo);
           label = `~${daysLeft}d left`;
           sublabel = `${sets} sets • ${daysAgo === 0 ? 'today' : daysAgo + 'd ago'}`;
         }

         // Progress bar width
         const barWidth = daysAgo < 0 ? 0 : Math.round(progress * 100);

         html += `<div style="padding:10px 0; border-bottom:1px solid #1a1a1a;">
           <div style="display:flex; justify-content:space-between; align-items:center;">
             <div style="display:flex; align-items:center; gap:8px;">
               <div style="width:10px; height:10px; border-radius:50%; background:${color};"></div>
               <span style="font-size:14px;">${m}</span>
             </div>
             <div style="text-align:right;">
               <span style="font-size:13px; color:${color}; font-weight:600;">${label}</span>
               ${sublabel ? `<br><span style="font-size:11px; color:var(--text-sec);">${sublabel}</span>` : ''}
             </div>
           </div>
           ${daysAgo >= 0 ? `<div style="margin-top:6px; height:4px; background:#1a1a1a; border-radius:2px; overflow:hidden;">
             <div style="height:100%; width:${barWidth}%; background:${color}; border-radius:2px; transition:width 0.4s;"></div>
           </div>` : ''}
         </div>`;
      });
      container.innerHTML = html;
    }

    // ── History ──
    function renderHistoryView() {
        const container = document.getElementById('full-history-list');
        if(AppState.sessions.length === 0) {
            container.innerHTML = '<p style="color:var(--text-sec); text-align:center; margin-top:50px;">No sessions completed yet.</p>';
            return;
        }
        container.innerHTML = '';
        [...AppState.sessions].reverse().forEach((s, revIdx) => {
            const actualIdx = AppState.sessions.length - 1 - revIdx;
            const date = new Date(s.date);
            const div = document.createElement('div');
            div.className = 'card';
            
            const delBtnHtml = `<button onclick="deleteSession(${actualIdx})" style="background:transparent; border:none; color:var(--red); font-size:16px; cursor:pointer; margin-left:15px; padding:0;">🗑</button>`;
            
            if (s.workoutName) {
                div.innerHTML = `
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                     <div>
                        <h4 style="margin-bottom:5px;">${date.toLocaleDateString()}</h4>
                        <span style="font-size:12px; color:var(--text-sec);">${date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                     </div>
                     <div style="display:flex; align-items:center;">
                        <div style="color:var(--accent); font-weight:bold; font-size:16px;">${s.workoutName}</div>
                        ${delBtnHtml}
                     </div>
                  </div>
                `;
            } else {
                const mInfo = Math.floor(s.duration / 60);
                const sInfo = s.duration % 60;
                div.innerHTML = `
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                     <div>
                        <h4 style="margin-bottom:5px;">${date.toLocaleDateString()}</h4>
                        <span style="font-size:12px; color:var(--text-sec);">${date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                     </div>
                     <div style="display:flex; align-items:center;">
                        <div style="color:var(--text-sec); font-weight:bold; font-size:16px;">⏱ ${mInfo}m ${sInfo}s</div>
                        ${delBtnHtml}
                     </div>
                  </div>
                `;
            }
            container.appendChild(div);
        });
    }

    function deleteSession(idx) {
        AppState.sessions.splice(idx, 1);
        saveState();
        renderHistoryView();
        renderSessionHistoryChips();
        renderCalendarView();
    }

    // ── Calendar ──
    let editingCalendarDate = null;
    
    function renderCalendarView() {
        const today = new Date();
        const year = today.getFullYear();
        const month = today.getMonth();
        
        const monthNames = ["January","February","March","April","May","June","July","August","September","October","November","December"];
        document.getElementById('calendar-month-year').innerText = `${monthNames[month]} ${year}`;
        
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        
        const grid = document.getElementById('calendar-grid');
        grid.innerHTML = '';
        
        for(let i=0; i<firstDay; i++) {
            grid.innerHTML += '<div></div>';
        }
        
        const sessionsByDate = {};
        AppState.sessions.forEach(s => {
            const d = new Date(s.date);
            const dStr = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
            if (!sessionsByDate[dStr]) sessionsByDate[dStr] = { timer: false, workoutName: null };
            if (s.workoutName) sessionsByDate[dStr].workoutName = s.workoutName;
            if (s.duration !== undefined) sessionsByDate[dStr].timer = true;
        });

        const tStr = `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`;

        if (!AppState.schedule) AppState.schedule = {};

        for(let i=1; i<=daysInMonth; i++) {
            const tempDate = new Date(year, month, i);
            const isoDate = `${tempDate.getFullYear()}-${String(tempDate.getMonth()+1).padStart(2,'0')}-${String(tempDate.getDate()).padStart(2,'0')}`;
            
            const dStr = `${year}-${month}-${i}`;
            const sess = sessionsByDate[dStr];
            const hasSession = !!sess;
            const isToday = dStr === tStr;
            
            const plan = AppState.schedule[isoDate];
            let planText = '';
            let planColor = 'transparent';
            if (plan) {
               if (plan === 'rest') {
                  planText = 'REST';
                  planColor = 'rgba(255, 152, 0, 0.2)'; // Orange
               } else {
                  const wd = AppState.workoutDays.find(w => w.id === plan);
                  if (wd) {
                     planText = wd.name.substring(0,4).toUpperCase();
                     planColor = 'rgba(33, 150, 243, 0.2)'; // Blue
                  } else {
                     // workout deleted?
                     delete AppState.schedule[isoDate];
                  }
               }
            }

            // Override text if actually completed
            if (sess && sess.workoutName) {
                planText = sess.workoutName.substring(0,4).toUpperCase();
            } else if (sess && sess.timer && !planText) {
                planText = 'DONE';
            }
            
            let bgStr = planColor;
            if(hasSession) bgStr = 'rgba(0, 230, 118, 0.2)'; // Green overrides if completed
            
            let borderStr = isToday ? '2px solid var(--accent)' : '1px solid transparent';
            
            // Generate cell
            const cellHtml = `<div onclick="openCalendarDayModal('${isoDate}')" style="aspect-ratio:1; display:flex; flex-direction:column; justify-content:center; align-items:center; border-radius:50%; background:${bgStr}; border:${borderStr}; font-size:14px; position:relative; cursor:pointer;">
              <span style="font-weight:bold;">${i}</span>
              ${planText ? `<span style="font-size:9px; color:var(--text-sec); letter-spacing:-0.5px;">${planText}</span>` : ''}
              ${hasSession ? '<div style="position:absolute; bottom:2px; width:4px; height:4px; background:var(--accent); border-radius:50%;"></div>' : ''}
            </div>`;
            grid.innerHTML += cellHtml;
        }
    }

    // Modal Logic for Calendar Day
    function openCalendarDayModal(isoDate) {
       editingCalendarDate = isoDate;
       document.getElementById('cal-day-date').innerText = isoDate;
       const sel = document.getElementById('cal-day-select');
       sel.innerHTML = '<option value="none">None (Clear)</option><option value="rest">Rest Day</option>';
       AppState.workoutDays.forEach(wd => {
          sel.innerHTML += `<option value="${wd.id}">${wd.name}</option>`;
       });
       const current = AppState.schedule[isoDate];
       if (current) {
          sel.value = current;
       } else {
          sel.value = 'none';
       }
       document.getElementById('calendar-day-modal').classList.add('active');
    }

    function closeCalendarDayModal() {
       document.getElementById('calendar-day-modal').classList.remove('active');
    }

    function saveCalendarDay() {
       const val = document.getElementById('cal-day-select').value;
       if (val === 'none') {
           delete AppState.schedule[editingCalendarDate];
       } else {
           AppState.schedule[editingCalendarDate] = val;
       }
       saveState();
       renderCalendarView();
       closeCalendarDayModal();
    }

    // Shift Logic: Moves everything from editingCalendarDate onward by 1 day
    function shiftScheduleForward() {
       const targetTs = new Date(editingCalendarDate).getTime();
       const dates = Object.keys(AppState.schedule).sort();
       
       const newSchedule = {};
       dates.forEach(d => {
          const t = new Date(d).getTime();
          if (t >= targetTs) {
             const nextDay = new Date(t + 24 * 3600 * 1000);
             const nextIso = `${nextDay.getFullYear()}-${String(nextDay.getMonth()+1).padStart(2,'0')}-${String(nextDay.getDate()).padStart(2,'0')}`;
             newSchedule[nextIso] = AppState.schedule[d];
          } else {
             newSchedule[d] = AppState.schedule[d];
          }
       });
       AppState.schedule = newSchedule;
       saveState();
       renderCalendarView();
       closeCalendarDayModal();
       alert("Schedule shifted 1 day forward.");
    }

    // Modal Logic for Split Planner
    let splitBlocks = [];
    function openSplitPlannerModal() {
       splitBlocks = ['none'];
       renderSplitBlocks();
       const tzoffset = (new Date()).getTimezoneOffset() * 60000;
       const localISOTime = (new Date(Date.now() - tzoffset)).toISOString().slice(0, 10);
       document.getElementById('split-start-date').value = localISOTime;
       document.getElementById('split-planner-modal').classList.add('active');
    }

    function closeSplitPlannerModal() {
       document.getElementById('split-planner-modal').classList.remove('active');
    }

    function renderSplitBlocks() {
       const container = document.getElementById('split-blocks-container');
       container.innerHTML = '';
       let options = '<option value="none">- Select -</option><option value="rest">Rest Day</option>';
       AppState.workoutDays.forEach(wd => {
          options += `<option value="${wd.id}">${wd.name}</option>`;
       });
       
       splitBlocks.forEach((val, idx) => {
          const div = document.createElement('div');
          div.style.cssText = 'display:flex; align-items:center; gap:10px; background:var(--card-bg); padding:10px; border-radius:8px; border:1px solid var(--card-border);';
          div.innerHTML = `
             <span style="font-weight:bold; color:var(--text-sec); width:20px;">${idx+1}</span>
             <select style="flex:1;" onchange="updateSplitBlock(${idx}, this.value)">
                ${options}
             </select>
             <button style="background:transparent; border:none; color:var(--red); font-size:20px; cursor:pointer;" onclick="removeSplitBlock(${idx})">&times;</button>
          `;
          div.querySelector('select').value = val;
          container.appendChild(div);
       });
    }

    function addSplitBlock() {
       splitBlocks.push('none');
       renderSplitBlocks();
    }
    
    function updateSplitBlock(idx, val) {
       splitBlocks[idx] = val;
    }
    
    function removeSplitBlock(idx) {
       splitBlocks.splice(idx, 1);
       renderSplitBlocks();
    }

    function generateSplitSchedule() {
       const validBlocks = splitBlocks.filter(b => b !== 'none');
       if (validBlocks.length === 0) return alert("Add at least one valid workout or rest day block.");
       const startDate = document.getElementById('split-start-date').value;
       if (!startDate) return alert("Please select a start date.");

       if (!AppState.schedule) AppState.schedule = {};
       
       let currentTs = new Date(startDate).getTime();
       // Generate for next 30 days
       const limit = 30;
       
       for(let i=0; i<limit; i++) {
          const d = new Date(currentTs);
          // Account for timezone drift
          const isoDate = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
          
          const blockType = validBlocks[i % validBlocks.length];
          AppState.schedule[isoDate] = blockType;
          
          currentTs += 24 * 3600 * 1000;
       }
       saveState();
       renderCalendarView();
       closeSplitPlannerModal();
       alert("Successfully generated 30 days of workouts!");
    }


    // ── Init ──
    renderSetsView();
    renderSessionHistoryChips();
    renderWeightHistory();
    updateMusclesSVG();
    renderMuscleStatusList();
    renderHistoryView();
    renderCalendarView();

    if(AppState.activeSession) {
        sessionStartTime = AppState.activeSession.startTime;
        document.getElementById('session-timer-label').style.display = 'none';
        document.getElementById('session-timer-display').style.display = 'block';
        document.getElementById('session-timer-circle').style.borderColor = 'var(--red)';
        document.getElementById('session-timer-circle').style.background = 'radial-gradient(circle, rgba(244,67,54,0.15) 0%, rgba(10,10,10,1) 70%)';
        document.getElementById('session-timer-circle').style.animation = 'pulse 2s infinite';
        document.getElementById('end-session-btn').style.display = 'block';
        sessionInterval = setInterval(updateSessionTimer, 1000);
    }

