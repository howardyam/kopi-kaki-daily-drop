/** YYYY-MM-DD calendar date in Malaysia Time (UTC+8) — R1 */
export type DateKey = string

export interface Question {
  text: string
  options: string[]
  correctIndex: number
}

export interface QuestionSet {
  set: number
  questions: Question[]
}

export interface RewardTier {
  name: string
  minPoints: number
  reward: string
}

export interface CampaignConfig {
  campaign: string
  timezone: string
  startDate: DateKey
  endDate: DateKey
  secondsPerQuestion: number
  questionSets: QuestionSet[]
  tiers: RewardTier[]
}

export interface ConfigIssue {
  level: 'warning' | 'error'
  message: string
}

export type CampaignPhase = 'before' | 'active' | 'ended'

export interface DayScore {
  correctCount: number
  totalQuestions: number
  answerPoints: number
  bonusPoints: number
  basePoints: number
  streak: number
  streakMultiplier: number
  weekendMultiplier: number
  multiplier: number
  multiplierCapped: boolean
  totalPoints: number
}

export interface PlayRecord {
  dateKey: DateKey
  dayNumber: number
  setNumber: number
  correctCount: number
  totalQuestions: number
  answerPoints: number
  bonusPoints: number
  streak: number
  streakMultiplier?: number
  weekendMultiplier?: number
  multiplier: number
  multiplierCapped?: boolean
  points: number
  completedAt: number
}

export interface UnlockedTier {
  name: string
  minPoints: number
  reward: string
  unlockedAt: number
}

export interface QuestionAnswer {
  questionIndex: number
  selectedIndex: number | null
  timedOut: boolean
  isCorrect: boolean
}

export interface ActiveSession {
  dateKey: DateKey
  dayNumber: number
  setNumber: number
  questionIndex: number
  questionStartedAt: number
  awaitingNext: boolean
  answers: QuestionAnswer[]
}

export interface PlayerProgress {
  version: 1
  plays: Record<DateKey, PlayRecord>
  unlockedTiers: UnlockedTier[]
  activeSession: ActiveSession | null
}
