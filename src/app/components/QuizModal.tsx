import { useState, useEffect } from 'react';
import { X, Check, AlertCircle, Trophy } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface VocabWord {
  word: string;
  meaning: string;
  category: string;
  imageUrl: string;
  phonetic: string;
}

interface QuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  words: VocabWord[];
  onAnswerWord?: (word: string, correct: boolean) => void;
}

export function QuizModal({ isOpen, onClose, words, onAnswerWord }: QuizModalProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [quizWords, setQuizWords] = useState<VocabWord[]>([]);
  const [options, setOptions] = useState<string[]>([]);

  useEffect(() => {
    if (isOpen && words.length > 0) {
      const shuffled = [...words].sort(() => Math.random() - 0.5).slice(0, 10);
      setQuizWords(shuffled);
      setCurrentQuestion(0);
      setScore(0);
      setSelectedAnswer(null);
      setShowResult(false);
    }
  }, [isOpen, words]);

  useEffect(() => {
    if (quizWords.length > 0 && currentQuestion < quizWords.length) {
      generateOptions();
    }
  }, [currentQuestion, quizWords]);

  const generateOptions = () => {
    const correctWord = quizWords[currentQuestion];
    const otherWords = words.filter(w => w.word !== correctWord.word);
    const randomWords = otherWords.sort(() => Math.random() - 0.5).slice(0, 3);
    const allOptions = [...randomWords, correctWord]
      .sort(() => Math.random() - 0.5)
      .map(w => w.word);
    setOptions(allOptions);
  };

  const handleAnswer = (index: number) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(index);
    const isCorrect = options[index] === quizWords[currentQuestion].word;

    if (isCorrect) {
      setScore(score + 1);
    }

    // Track the answer for progress
    onAnswerWord?.(quizWords[currentQuestion].word, isCorrect);

    setTimeout(() => {
      if (currentQuestion + 1 < quizWords.length) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  const handleRestart = () => {
    const shuffled = [...words].sort(() => Math.random() - 0.5).slice(0, 10);
    setQuizWords(shuffled);
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowResult(false);
  };

  if (!isOpen || quizWords.length === 0) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative bg-white rounded-xl sm:rounded-2xl shadow-2xl max-w-2xl w-full max-h-[95vh] sm:max-h-[90vh] overflow-y-auto"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 hover:bg-slate-100 rounded-full transition-colors z-10"
            >
              <X className="w-5 h-5 text-slate-600" />
            </button>

            {!showResult ? (
              <div className="p-4 sm:p-6 md:p-8">
                <div className="mb-4 sm:mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl sm:text-2xl text-slate-900">Vocabulary Quiz</h2>
                    <span className="text-xs sm:text-sm text-slate-500">
                      Question {currentQuestion + 1} of {quizWords.length}
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${((currentQuestion + 1) / quizWords.length) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="mb-6 sm:mb-8">
                  <div className="bg-slate-50 rounded-xl p-4 sm:p-6 mb-4 sm:mb-6">
                    <p className="text-slate-600 text-xs sm:text-sm mb-2">What does this word mean?</p>
                    <p className="text-xl sm:text-2xl md:text-3xl text-slate-900 leading-tight">{quizWords[currentQuestion].meaning}</p>
                  </div>

                  <div className="space-y-3">
                    {options.map((option, index) => {
                      const isSelected = selectedAnswer === index;
                      const isCorrect = option === quizWords[currentQuestion].word;
                      const showCorrect = selectedAnswer !== null && isCorrect;
                      const showIncorrect = selectedAnswer !== null && isSelected && !isCorrect;

                      return (
                        <button
                          key={index}
                          onClick={() => handleAnswer(index)}
                          disabled={selectedAnswer !== null}
                          className={`w-full p-3 sm:p-4 rounded-xl text-left transition-all flex items-center justify-between text-sm sm:text-base ${
                            showCorrect
                              ? 'bg-green-100 border-2 border-green-500'
                              : showIncorrect
                              ? 'bg-red-100 border-2 border-red-500'
                              : 'bg-white border-2 border-slate-200 hover:border-indigo-400'
                          }`}
                        >
                          <span className="text-slate-900 capitalize">{option}</span>
                          {showCorrect && <Check className="w-5 h-5 text-green-600" />}
                          {showIncorrect && <AlertCircle className="w-5 h-5 text-red-600" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-slate-600">
                  <span>Score: {score}/{quizWords.length}</span>
                </div>
              </div>
            ) : (
              <div className="p-4 sm:p-6 md:p-8 text-center">
                <div className="mb-4 sm:mb-6">
                  <Trophy className="w-16 sm:w-20 h-16 sm:h-20 text-yellow-500 mx-auto mb-3 sm:mb-4" />
                  <h2 className="text-2xl sm:text-3xl text-slate-900 mb-2">Quiz Complete!</h2>
                  <p className="text-sm sm:text-base text-slate-600">You've finished the vocabulary quiz</p>
                </div>

                <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl p-6 sm:p-8 mb-4 sm:mb-6">
                  <div className="text-4xl sm:text-6xl text-indigo-600 mb-2">
                    {score}/{quizWords.length}
                  </div>
                  <p className="text-sm sm:text-base text-slate-700">Correct Answers</p>
                  <div className="mt-3 sm:mt-4">
                    <div className="text-xl sm:text-2xl text-slate-900">
                      {Math.round((score / quizWords.length) * 100)}%
                    </div>
                    <p className="text-slate-600 text-xs sm:text-sm">Accuracy</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={handleRestart}
                    className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-colors text-sm sm:text-base"
                  >
                    Try Again
                  </button>
                  <button
                    onClick={onClose}
                    className="flex-1 py-3 bg-slate-200 hover:bg-slate-300 text-slate-900 rounded-xl transition-colors text-sm sm:text-base"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
