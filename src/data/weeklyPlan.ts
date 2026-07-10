export interface WeeklyPlan {
  focus: string;
  movementIds: string[];
  coachTip: string;
}

export const weeklyPlan: Record<number, WeeklyPlan> = {
  // Sunday
  0: {
    focus: "Recovery",
    movementIds: [],
    coachTip: "Take a break. Watch popping videos and review your notes.",
  },

  // Monday
  1: {
    focus: "Foundation",
    movementIds: ["fresno", "old-man"],
    coachTip: "Build clean timing before increasing speed.",
  },

  // Tuesday
  2: {
    focus: "Dance Class",
    movementIds: [],
    coachTip: "Focus on learning in class today.",
  },

  // Wednesday
  3: {
    focus: "Direction",
    movementIds: ["walk-out", "fresno"],
    coachTip: "Control your direction before adding power.",
  },

  // Thursday
  4: {
    focus: "Dance Class",
    movementIds: [],
    coachTip: "Practice what your teacher emphasizes.",
  },

  // Friday
  5: {
    focus: "Flow",
    movementIds: ["wave", "twist-o-flex"],
    coachTip: "Smooth transitions are more important than speed.",
  },

  // Saturday
  6: {
    focus: "Dance Class",
    movementIds: [],
    coachTip: "Enjoy class and avoid extra fatigue.",
  },
};