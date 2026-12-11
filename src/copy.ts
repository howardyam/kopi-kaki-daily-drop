// All customer-facing text lives here (R12: never use the restricted word anywhere in src/).

export const COPY = {
  storageNotice: "Browser storage is off — progress won't be saved after you close this tab.",
  dayCounter: (day: number, total: number) => `Day ${day} of ${total}`,

  beforeStart: {
    heading: 'Daily Drop starts soon',
    opensPrefix: 'Opens',
    description:
      'Answer 3 coffee questions a day, build a streak, and unlock rewards at the counter.',
    rewardsHeading: 'Rewards you can unlock',
  },

  ready: {
    heading: "Today's Drop is open",
    meta: (count: number, seconds: number) => `${count} questions · ${seconds} seconds each`,
    weekendBanner: 'Weekend double points today (×2)',
    cta: "Start today's Drop",
    streakLabel: 'Current streak',
    totalLabel: 'Total points',
  },

  quiz: {
    questionProgress: (current: number, total: number) => `Question ${current} of ${total}`,
    secondsLeft: (seconds: number) => `${seconds}s left`,
    timerWarning: (seconds: number) => `${seconds} seconds remaining`,
    timerExpiredAnnouncement: "Time's up",
    correctFeedback: (pts: number) => `Correct! +${pts} pts`,
    wrongFeedback: (answer: string) => `Not quite — the answer is ${answer}`,
    timeoutFeedback: (answer: string) => `Time's up — the answer is ${answer}`,
    nextQuestion: 'Next question',
    seeResults: 'See results',
  },

  results: {
    heading: "Today's Drop complete",
    earnedToday: 'earned today',
    correctRow: (correct: number, total: number) => `Correct answers (${correct}/${total})`,
    bonusRow: (total: number) => `All ${total} correct bonus`,
    multiplierRow: (streak: number, mult: number) => `${streak}-day streak multiplier (×${mult})`,
    streakMultiplierLabel: (streak: number) => `${streak}-day streak multiplier`,
    weekendRow: 'Weekend double points',
    totalMultiplierRow: (mult: number, capped: boolean) =>
      capped ? `Total multiplier (capped at ×${mult})` : `Total multiplier (×${mult})`,
    nextDrop: 'Next Drop opens at 12:00 AM MYT',
    finalDay: 'That was the final Drop of the campaign. Thanks for playing!',
  },

  playedToday: {
    heading: "You've played today's Drop",
    scoreSummary: (pts: number, correct: number, total: number) =>
      `Today's score: +${pts} pts (${correct}/${total} correct)`,
  },

  ended: {
    heading: 'Campaign has ended',
    subtitle: 'Thanks for playing Daily Drop this December.',
    finalPoints: 'Final points',
    finalTier: 'Final tier',
    counterHint: 'Show your unlocked rewards at any Kopi Kaki counter.',
    noRewards: 'No rewards unlocked this time — see you next campaign!',
  },

  tiers: {
    noTierYet: 'No tier yet',
    currentTierPrefix: 'Current tier:',
    nextRewardPrefix: 'Next reward:',
    pointsToGo: (pts: number) => `${pts} pts to go`,
    pointsToTier: (pts: number, name: string, reward: string) =>
      `${pts} pts to ${name} — ${reward}`,
    allUnlocked: 'All tiers unlocked',
    unlockedHeading: 'Your unlocked rewards',
    unlockedBadge: 'Unlocked',
    noRewardsYet: 'Keep playing to unlock your first reward.',
  },

  units: {
    days: (n: number) => `${n} ${n === 1 ? 'day' : 'days'}`,
    pts: (n: number) => `${n} pts`,
  },

  debug: {
    title: 'Debug · Malaysia Time (UTC+8)',
    hide: 'Hide',
    show: 'Show',
    activeLabel: 'Active MYT:',
    inputLabel: 'Simulated date & time (Malaysia Time, UTC+8)',
    apply: 'Apply time',
    realTime: 'Real time',
    resetAll: 'Reset all',
  },
} as const
