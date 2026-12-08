import type { ActiveSession, DateKey, QuestionAnswer, QuestionSet } from './types'

/** R5: Start a new daily quiz session with the first question's start timestamp. */
export function createSession(
  dateKey: DateKey,
  dayNumber: number,
  setNumber: number,
  nowMs: number,
): ActiveSession {
  return {
    dateKey,
    dayNumber,
    setNumber,
    questionIndex: 0,
    questionStartedAt: nowMs,
    awaitingNext: false,
    answers: [],
  }
}

/**
 * R5 + E12 + E13 + E42:
 * Compute remaining milliseconds from elapsed clock time (prevents drift & refresh exploits).
 */
export function getRemainingMs(
  session: ActiveSession,
  secondsPerQuestion: number,
  nowMs: number,
): number {
  const durationMs = secondsPerQuestion * 1000
  const elapsed = Math.max(0, nowMs - session.questionStartedAt)
  return Math.max(0, durationMs - elapsed)
}

/**
 * R5 + E15 + E16:
 * Lock in an answer tap.
 * - Ignored if already awaitingNext (prevents double-tap E15).
 * - First-lock tie-break (E16): remainingMs > 0 accepts answer; <= 0 counts as timeout.
 */
export function answerQuestion(
  session: ActiveSession,
  questionSet: QuestionSet,
  selectedIndex: number,
  secondsPerQuestion: number,
  nowMs: number,
): ActiveSession {
  if (session.awaitingNext) return session

  const question = questionSet.questions[session.questionIndex]
  if (!question) return session

  const remaining = getRemainingMs(session, secondsPerQuestion, nowMs)
  if (remaining <= 0) {
    return expireQuestionIfTimedOut(session, secondsPerQuestion, nowMs)
  }

  const answer: QuestionAnswer = {
    questionIndex: session.questionIndex,
    selectedIndex,
    timedOut: false,
    isCorrect: selectedIndex === question.correctIndex,
  }

  return {
    ...session,
    awaitingNext: true,
    answers: [...session.answers, answer],
  }
}

/**
 * R5 + E11 + E12 + E42:
 * If the current question's timer has hit 0, mark only THIS question as timed out
 * and wait for the player to tap "Next" (do not auto-start the next question's timer).
 */
export function expireQuestionIfTimedOut(
  session: ActiveSession,
  secondsPerQuestion: number,
  nowMs: number,
): ActiveSession {
  if (session.awaitingNext) return session
  if (getRemainingMs(session, secondsPerQuestion, nowMs) > 0) return session

  const answer: QuestionAnswer = {
    questionIndex: session.questionIndex,
    selectedIndex: null,
    timedOut: true,
    isCorrect: false,
  }

  return {
    ...session,
    awaitingNext: true,
    answers: [...session.answers, answer],
  }
}

/**
 * R5 + R6:
 * Explicit "Next question" / "See results" transition after feedback.
 * Starts the next question's timer at `nowMs`, or returns all completed answers after the last question.
 */
export function advanceQuestion(
  session: ActiveSession,
  totalQuestions: number,
  nowMs: number,
): { session: ActiveSession | null; completedAnswers: QuestionAnswer[] | null } {
  if (!session.awaitingNext) {
    return { session, completedAnswers: null }
  }

  const nextIndex = session.questionIndex + 1
  if (nextIndex >= totalQuestions) {
    return { session: null, completedAnswers: session.answers }
  }

  return {
    session: {
      ...session,
      questionIndex: nextIndex,
      questionStartedAt: nowMs,
      awaitingNext: false,
    },
    completedAnswers: null,
  }
}

/**
 * E14: Player left mid-quiz and came back on a later day.
 * Keep any answers already recorded, mark all unanswered questions as timed out (0 pts),
 * so the play is saved to its original day and counts toward that day's streak.
 */
export function finalizeAbandonedSession(
  session: ActiveSession,
  totalQuestions: number,
): QuestionAnswer[] {
  const byIndex = new Map<number, QuestionAnswer>()
  for (const ans of session.answers) {
    byIndex.set(ans.questionIndex, ans)
  }

  const result: QuestionAnswer[] = []
  for (let i = 0; i < totalQuestions; i++) {
    const existing = byIndex.get(i)
    result.push(
      existing ?? {
        questionIndex: i,
        selectedIndex: null,
        timedOut: true,
        isCorrect: false,
      },
    )
  }
  return result
}
