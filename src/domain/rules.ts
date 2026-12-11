// Central business rule constants (R4, R7, R9)

export const POINTS_PER_CORRECT = 10 // R7
export const PERFECT_BONUS = 5 // R7: bonus when all questions in a Drop are correct

// R9: ordered highest threshold first
export const STREAK_MULTIPLIERS: ReadonlyArray<{ minStreak: number; multiplier: number }> = [
  { minStreak: 7, multiplier: 2 },
  { minStreak: 3, multiplier: 1.5 },
]

export const WEEKEND_MULTIPLIER = 2 // Change request: Saturday & Sunday MYT double points
export const MAX_TOTAL_MULTIPLIER = 3 // Change request: combined multiplier capped at x3

export const QUESTION_SET_CYCLE = 5 // R4: ((N - 1) mod 5) + 1
export const FALLBACK_SET_NUMBER = 1 // Client decision: missing Set 4 falls back to Set 1
