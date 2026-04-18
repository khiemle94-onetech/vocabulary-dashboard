import { useState, useEffect } from 'react';
import { VocabWord } from '../data/vocabulary';

interface WordProgress {
  id: string;
  isFavorited: boolean;
  isMastered: boolean;
  reviewCount: number;
  lastReviewed: string | null;
  correctCount: number;
  incorrectCount: number;
}

interface StudyStats {
  totalWords: number;
  masteredWords: number;
  favoritedWords: number;
  totalReviews: number;
  averageAccuracy: number;
  studyStreak: number;
  lastStudyDate: string | null;
}

const STORAGE_KEY = 'vocabmaster_progress';
const STATS_KEY = 'vocabmaster_stats';

export function useVocabularyProgress(words: VocabWord[]) {
  const [progress, setProgress] = useState<Record<string, WordProgress>>(() => {
    if (typeof window === 'undefined') return {};
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : {};
  });

  const [stats, setStats] = useState<StudyStats>(() => {
    if (typeof window === 'undefined') {
      return {
        totalWords: 0,
        masteredWords: 0,
        favoritedWords: 0,
        totalReviews: 0,
        averageAccuracy: 0,
        studyStreak: 0,
        lastStudyDate: null,
      };
    }
    const saved = localStorage.getItem(STATS_KEY);
    return saved ? JSON.parse(saved) : {
      totalWords: 0,
      masteredWords: 0,
      favoritedWords: 0,
      totalReviews: 0,
      averageAccuracy: 0,
      studyStreak: 0,
      lastStudyDate: null,
    };
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    updateStats();
  }, [progress]);

  useEffect(() => {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  }, [stats]);

  const getWordProgress = (word: string): WordProgress => {
    return progress[word] || {
      id: word,
      isFavorited: false,
      isMastered: false,
      reviewCount: 0,
      lastReviewed: null,
      correctCount: 0,
      incorrectCount: 0,
    };
  };

  const toggleFavorite = (word: string) => {
    setProgress(prev => ({
      ...prev,
      [word]: {
        ...getWordProgress(word),
        isFavorited: !getWordProgress(word).isFavorited,
      },
    }));
  };

  const toggleMastered = (word: string) => {
    setProgress(prev => ({
      ...prev,
      [word]: {
        ...getWordProgress(word),
        isMastered: !getWordProgress(word).isMastered,
      },
    }));
  };

  const markReviewed = (word: string, correct: boolean) => {
    const current = getWordProgress(word);
    setProgress(prev => ({
      ...prev,
      [word]: {
        ...current,
        reviewCount: current.reviewCount + 1,
        lastReviewed: new Date().toISOString(),
        correctCount: correct ? current.correctCount + 1 : current.correctCount,
        incorrectCount: !correct ? current.incorrectCount + 1 : current.incorrectCount,
      },
    }));
  };

  const updateStats = () => {
    const masteredCount = Object.values(progress).filter(p => p.isMastered).length;
    const favoritedCount = Object.values(progress).filter(p => p.isFavorited).length;
    const totalReviews = Object.values(progress).reduce((sum, p) => sum + p.reviewCount, 0);
    const totalCorrect = Object.values(progress).reduce((sum, p) => sum + p.correctCount, 0);
    const totalAttempts = Object.values(progress).reduce(
      (sum, p) => sum + p.correctCount + p.incorrectCount,
      0
    );
    const accuracy = totalAttempts > 0 ? (totalCorrect / totalAttempts) * 100 : 0;

    const today = new Date().toDateString();
    const lastStudy = stats.lastStudyDate ? new Date(stats.lastStudyDate).toDateString() : null;
    const yesterday = new Date(Date.now() - 86400000).toDateString();

    let newStreak = stats.studyStreak;
    if (totalReviews > stats.totalReviews) {
      if (lastStudy === today) {
        // Same day, keep streak
        newStreak = stats.studyStreak;
      } else if (lastStudy === yesterday) {
        // Consecutive day
        newStreak = stats.studyStreak + 1;
      } else if (lastStudy === null) {
        // First study
        newStreak = 1;
      } else {
        // Streak broken
        newStreak = 1;
      }
    }

    setStats({
      totalWords: words.length,
      masteredWords: masteredCount,
      favoritedWords: favoritedCount,
      totalReviews,
      averageAccuracy: Math.round(accuracy),
      studyStreak: newStreak,
      lastStudyDate: totalReviews > stats.totalReviews ? new Date().toISOString() : stats.lastStudyDate,
    });
  };

  const resetProgress = () => {
    setProgress({});
    setStats({
      totalWords: words.length,
      masteredWords: 0,
      favoritedWords: 0,
      totalReviews: 0,
      averageAccuracy: 0,
      studyStreak: 0,
      lastStudyDate: null,
    });
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(STATS_KEY);
  };

  return {
    progress,
    stats,
    getWordProgress,
    toggleFavorite,
    toggleMastered,
    markReviewed,
    resetProgress,
  };
}
