import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import type { Question } from '../../types';
import { QuestionRenderer } from './QuestionRenderer';
import { CodeBlock } from '../CodeBlock';
import { useGame } from '../../context/GameContext';
import { calculateQuizXP } from '../../utils/xpCalculation';

const DEFAULT_TIME_PER_QUESTION = 30;
const EXTRA_TIME_POWERUP = 10;

export interface QuizEngineProps {
  questions: Question[];
  onComplete: (result: {
    score: number;
    totalQuestions: number;
    xpGained: number;
    weakTopics: string[];
  }) => void;
  isBoss?: boolean;
  isDailyChallenge?: boolean;
}

function normalizeAnswer(answer: string | string[]): string {
  if (Array.isArray(answer)) return answer.join('|');
  return String(answer).trim().toLowerCase();
}

function isCorrect(userAnswer: string | string[], correctAnswer: string | string[]): boolean {
  const user = normalizeAnswer(userAnswer);
  const correct = normalizeAnswer(correctAnswer);
  return user === correct;
}

export function QuizEngine({
  questions,
  onComplete,
  isBoss = false,
  isDailyChallenge = false,
}: QuizEngineProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(DEFAULT_TIME_PER_QUESTION);
  const [answers, setAnswers] = useState<{ correct: boolean; topic: string }[]>([]);
  const answersRef = useRef<{ correct: boolean; topic: string }[]>([]);
  const [streak, setStreak] = useState(0);
  const streakRef = useRef(0);
  const [answered, setAnswered] = useState(false);
  const [lastUserAnswer, setLastUserAnswer] = useState<string | string[] | null>(null);
  const [lastAnswerCorrect, setLastAnswerCorrect] = useState<boolean | null>(null);
  const [usedDoubleXP, setUsedDoubleXP] = useState(false);

  const {
    addXP,
    updateStreak,
    usePowerUp,
    addPowerUp,
    getPowerUpCount,
  } = useGame();

  const question = questions[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;

  // Timer
  useEffect(() => {
    if (!question || answered) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleAnswer('__timeout__');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentIndex, answered, question?.id]);

  const handleAnswer = useCallback(
    (userAnswer: string | string[]) => {
      if (answered || !question) return;
      const correct = isCorrect(userAnswer, question.correctAnswer);
      const topic = question.topic;

      setLastUserAnswer(userAnswer);
      setLastAnswerCorrect(correct);
      setAnswered(true);

      const newAnswer = { correct, topic };
      setAnswers((prev) => {
        const next = [...prev, newAnswer];
        answersRef.current = next;
        return next;
      });

      if (correct) {
        const newStreak = streak + 1;
        setStreak(newStreak);
        streakRef.current = newStreak;
      } else {
        setStreak(0);
        streakRef.current = 0;
      }
    },
    [answered, question, streak]
  );

  const handleNext = useCallback(() => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1);
      setAnswered(false);
      setLastUserAnswer(null);
      setLastAnswerCorrect(null);
      setTimeLeft(DEFAULT_TIME_PER_QUESTION);
    } else {
      finishQuiz();
    }
  }, [currentIndex, questions.length]);

  const finishQuiz = useCallback(() => {
    const currentAnswers = answersRef.current;
    const correctCount = currentAnswers.filter((a) => a.correct).length;
    const totalCount = questions.length;
    const isPerfect = correctCount === totalCount && totalCount > 0;

    const weakTopics = [...new Set(
      currentAnswers.filter((a) => !a.correct).map((a) => a.topic)
    )];

    const xpGained = calculateQuizXP({
      correctCount,
      totalCount,
      streakCount: streakRef.current,
      isPerfect,
      isBoss,
      isDailyChallenge,
      usedDoubleXP,
    });

    addXP(xpGained);
    if (correctCount > 0) updateStreak();

    onComplete({
      score: correctCount,
      totalQuestions: totalCount,
      xpGained,
      weakTopics,
    });
  }, [questions.length, isBoss, isDailyChallenge, usedDoubleXP, addXP, updateStreak, onComplete]);

  const handleExtraTime = () => {
    if (usePowerUp('extra_time')) {
      setTimeLeft((prev) => prev + EXTRA_TIME_POWERUP);
    }
  };

  const handleSkip = () => {
    if (usePowerUp('skip')) {
      handleAnswer('__skip__');
      setTimeout(handleNext, 300);
    }
  };

  const handleDoubleXP = () => {
    if (usePowerUp('double_xp')) {
      setUsedDoubleXP(true);
    }
  };

  const handleRemoveOptions = () => {
    if (usePowerUp('remove_options')) {
      // Handled in QuestionRenderer - we'd need to pass filtered options
      // For now, power-up is consumed but effect is in renderer
      // We could pass a prop to filter 2 wrong options
    }
  };

  if (!question) {
    if (questions.length === 0) {
      return null;
    }
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#6366f1" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.progress}>
          {currentIndex + 1} / {questions.length}
        </Text>
        <View style={styles.timerRow}>
          <Text style={[styles.timer, timeLeft <= 10 && styles.timerLow]}>
            {timeLeft}s
          </Text>
        </View>
      </View>

      {/* Power-ups */}
      <View style={styles.powerUps}>
        {getPowerUpCount('extra_time') > 0 && (
          <TouchableOpacity style={styles.powerUp} onPress={handleExtraTime}>
            <Text style={styles.powerUpText}>+10s</Text>
          </TouchableOpacity>
        )}
        {getPowerUpCount('skip') > 0 && (
          <TouchableOpacity style={styles.powerUp} onPress={handleSkip}>
            <Text style={styles.powerUpText}>Skip</Text>
          </TouchableOpacity>
        )}
        {getPowerUpCount('double_xp') > 0 && !usedDoubleXP && (
          <TouchableOpacity style={styles.powerUp} onPress={handleDoubleXP}>
            <Text style={styles.powerUpText}>2x XP</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Question */}
      <View style={styles.content}>
        <Text style={styles.topic}>{question.topic}</Text>
        <Text style={styles.questionText}>{question.question}</Text>
        {question.code && <CodeBlock code={question.code} />}
        <QuestionRenderer
          question={question}
          onAnswer={handleAnswer}
          disabled={!!answered}
          userAnswer={lastUserAnswer}
          isCorrect={lastAnswerCorrect}
        />
      </View>

      {/* Feedback & Next */}
      {answered && (
        <View style={styles.feedback}>
          <View
            style={[
              styles.feedbackBox,
              lastAnswerCorrect === true && styles.feedbackCorrect,
              lastAnswerCorrect === false && styles.feedbackWrong,
            ]}
          >
            <Text
              style={[
                styles.explanationLabel,
                lastAnswerCorrect === true && styles.feedbackLabelCorrect,
                lastAnswerCorrect === false && styles.feedbackLabelWrong,
              ]}
            >
              {lastAnswerCorrect ? '✓ Correct!' : '✗ Incorrect'}
            </Text>
            <Text style={styles.explanation}>{question.explanation}</Text>
          </View>
          <TouchableOpacity style={styles.nextBtn} onPress={handleNext}>
            <Text style={styles.nextText}>
              {isLastQuestion ? 'See Results' : 'Next'}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0f',
    padding: 24,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  progress: {
    color: '#6b7280',
    fontSize: 14,
  },
  timerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timer: {
    color: '#22c55e',
    fontSize: 18,
    fontWeight: '700',
  },
  timerLow: {
    color: '#ef4444',
  },
  powerUps: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  powerUp: {
    backgroundColor: '#1e1e2e',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  powerUpText: {
    color: '#6366f1',
    fontSize: 12,
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  topic: {
    color: '#6366f1',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 8,
  },
  questionText: {
    color: '#fff',
    fontSize: 18,
    lineHeight: 26,
    marginBottom: 8,
  },
  feedback: {
    marginTop: 24,
    gap: 16,
  },
  feedbackBox: {
    backgroundColor: '#12121a',
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  feedbackCorrect: {
    backgroundColor: '#0f1f14',
    borderColor: '#22c55e',
  },
  feedbackWrong: {
    backgroundColor: '#1f0f0f',
    borderColor: '#ef4444',
  },
  feedbackLabelCorrect: {
    color: '#22c55e',
  },
  feedbackLabelWrong: {
    color: '#ef4444',
  },
  explanationLabel: {
    color: '#6366f1',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 8,
  },
  explanation: {
    color: '#9ca3af',
    fontSize: 14,
    lineHeight: 22,
  },
  nextBtn: {
    backgroundColor: '#6366f1',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  nextText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
