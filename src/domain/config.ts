import type { CampaignConfig, ConfigIssue, Question, QuestionSet, RewardTier } from './types'
import { isValidDateKey, daysBetween } from './time'

export interface ParsedCampaignConfig {
  config: CampaignConfig
  issues: ConfigIssue[]
}

/** R10 / E29: Always sort tiers ascending by minPoints in code (never trust JSON order). */
export function sortTiers(tiers: ReadonlyArray<RewardTier>): RewardTier[] {
  return [...tiers].sort((a, b) => a.minPoints - b.minPoints)
}

function isValidQuestion(q: unknown): q is Question {
  if (!q || typeof q !== 'object') return false
  const rec = q as Record<string, unknown>
  if (typeof rec.text !== 'string' || rec.text.trim().length === 0) return false
  if (!Array.isArray(rec.options) || rec.options.length < 2) return false
  if (!rec.options.every((opt) => typeof opt === 'string' && opt.trim().length > 0)) return false
  if (
    typeof rec.correctIndex !== 'number' ||
    !Number.isInteger(rec.correctIndex) ||
    rec.correctIndex < 0 ||
    rec.correctIndex >= rec.options.length
  ) {
    return false
  }
  return true
}

/**
 * Validate and sanitize client campaign JSON.
 * - E29: sorts tiers by minPoints ascending
 * - E30: rejects any question set with bad correctIndex or <2 options (triggers fallback)
 * - E31: shipped campaign.json must produce zero issues
 */
export function parseCampaignConfig(raw: unknown): ParsedCampaignConfig {
  const issues: ConfigIssue[] = []
  const obj = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>

  const campaign =
    typeof obj.campaign === 'string' && obj.campaign.trim()
      ? obj.campaign.trim()
      : (issues.push({ level: 'error', message: 'Missing campaign name' }), 'Kopi Kaki Daily Drop')

  const timezone =
    typeof obj.timezone === 'string' && obj.timezone.trim()
      ? obj.timezone.trim()
      : (issues.push({ level: 'warning', message: 'Missing timezone; defaulting to Asia/Kuala_Lumpur' }),
        'Asia/Kuala_Lumpur')

  const startDate =
    typeof obj.startDate === 'string' && isValidDateKey(obj.startDate)
      ? obj.startDate
      : (issues.push({ level: 'error', message: 'Invalid startDate' }), '2026-12-01')

  const endDate =
    typeof obj.endDate === 'string' && isValidDateKey(obj.endDate)
      ? obj.endDate
      : (issues.push({ level: 'error', message: 'Invalid endDate' }), '2026-12-30')

  if (daysBetween(startDate, endDate) < 0) {
    issues.push({ level: 'error', message: `endDate (${endDate}) is before startDate (${startDate})` })
  }

  const secondsPerQuestion =
    typeof obj.secondsPerQuestion === 'number' &&
    Number.isFinite(obj.secondsPerQuestion) &&
    obj.secondsPerQuestion > 0
      ? obj.secondsPerQuestion
      : (issues.push({ level: 'error', message: 'Invalid secondsPerQuestion; defaulting to 20' }), 20)

  const questionSets: QuestionSet[] = []
  const rawSets = Array.isArray(obj.questionSets) ? obj.questionSets : []
  if (rawSets.length === 0) {
    issues.push({ level: 'error', message: 'No questionSets provided' })
  }

  for (const rawSet of rawSets) {
    if (!rawSet || typeof rawSet !== 'object') {
      issues.push({ level: 'error', message: 'Invalid question set entry' })
      continue
    }
    const setRec = rawSet as Record<string, unknown>
    const setNum = setRec.set
    if (typeof setNum !== 'number' || !Number.isInteger(setNum) || setNum < 1) {
      issues.push({ level: 'error', message: `Invalid set number: ${String(setNum)}` })
      continue
    }
    if (!Array.isArray(setRec.questions) || setRec.questions.length === 0) {
      issues.push({ level: 'error', message: `Set ${setNum} has no questions` })
      continue
    }

    let setValid = true
    const cleanQuestions: Question[] = []
    setRec.questions.forEach((q, idx) => {
      if (!isValidQuestion(q)) {
        setValid = false
        issues.push({
          level: 'error',
          message: `Set ${setNum}, Q${idx + 1} has invalid options or out-of-range correctIndex`,
        })
      } else {
        cleanQuestions.push({
          text: q.text.trim(),
          options: q.options.map((o) => o.trim()),
          correctIndex: q.correctIndex,
        })
      }
    })

    // E30: if any question in a set is invalid, drop the whole set so fallback handles it cleanly
    if (setValid) {
      questionSets.push({ set: setNum, questions: cleanQuestions })
    }
  }

  const rawTiers = Array.isArray(obj.tiers) ? obj.tiers : []
  const validTiers: RewardTier[] = []
  for (const rawTier of rawTiers) {
    if (!rawTier || typeof rawTier !== 'object') {
      issues.push({ level: 'error', message: 'Invalid tier entry' })
      continue
    }
    const t = rawTier as Record<string, unknown>
    if (
      typeof t.name !== 'string' ||
      !t.name.trim() ||
      typeof t.reward !== 'string' ||
      !t.reward.trim() ||
      typeof t.minPoints !== 'number' ||
      !Number.isFinite(t.minPoints) ||
      t.minPoints < 0
    ) {
      issues.push({ level: 'error', message: `Invalid tier definition: ${JSON.stringify(rawTier)}` })
      continue
    }
    validTiers.push({
      name: t.name.trim(),
      minPoints: t.minPoints,
      reward: t.reward.trim(),
    })
  }

  const sortedTiers = sortTiers(validTiers)
  for (let i = 1; i < sortedTiers.length; i++) {
    if (sortedTiers[i].minPoints === sortedTiers[i - 1].minPoints) {
      issues.push({
        level: 'warning',
        message: `Duplicate tier threshold (${sortedTiers[i].minPoints} pts): ${sortedTiers[i - 1].name} and ${sortedTiers[i].name}`,
      })
    }
  }

  return {
    config: {
      campaign,
      timezone,
      startDate,
      endDate,
      secondsPerQuestion,
      questionSets,
      tiers: sortedTiers,
    },
    issues,
  }
}
