import { useState } from 'react';
import { FlashCard } from './components/FlashCard';
import { QuizModal } from './components/QuizModal';
import { ProgressStats } from './components/ProgressStats';
import { GraduationCap, BookOpen, Sparkles, Filter, Menu, X, Heart, CheckCircle2, RotateCcw, Target } from 'lucide-react';
import { vocabularyData, type VocabWord } from './data/vocabulary';
import { useVocabularyProgress } from './hooks/useVocabularyProgress';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Words');
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [studyFilter, setStudyFilter] = useState<'all' | 'favorites' | 'unmastered' | 'mastered'>('all');

  const {
    progress,
    stats,
    getWordProgress,
    toggleFavorite,
    toggleMastered,
    markReviewed,
    resetProgress,
  } = useVocabularyProgress(vocabularyData);

  const categories = ['All Words', 'Verb', 'Noun', 'Adjective', 'Adverb', 'Phrase', 'Pronoun', 'Conjunction'];

  const filteredWords = vocabularyData
    .filter(word => {
      // Category filter
      if (selectedCategory !== 'All Words' && word.category !== selectedCategory) {
        return false;
      }

      // Study filter
      const wordProgress = getWordProgress(word.word);
      if (studyFilter === 'favorites' && !wordProgress.isFavorited) return false;
      if (studyFilter === 'unmastered' && wordProgress.isMastered) return false;
      if (studyFilter === 'mastered' && !wordProgress.isMastered) return false;

      return true;
    });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-white shadow-md z-50 p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-6 h-6 text-indigo-600" />
          <h1 className="text-xl text-slate-900">VocabMaster</h1>
        </div>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`fixed left-0 top-0 h-screen w-64 bg-white shadow-lg border-r border-slate-200 p-6 flex flex-col transition-transform duration-300 z-40 ${
        isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>
        <div className="mb-8 hidden lg:block">
          <div className="flex items-center gap-2 mb-2">
            <GraduationCap className="w-8 h-8 text-indigo-600" />
            <h1 className="text-2xl text-slate-900">VocabMaster</h1>
          </div>
          <p className="text-sm text-slate-500">Master English vocabulary</p>
        </div>

        <div className="mb-8 lg:hidden pt-16">
          <p className="text-sm text-slate-500">Master English vocabulary</p>
        </div>

        <div className="mb-6">
          <button
            onClick={() => setIsQuizOpen(true)}
            className="w-full py-4 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
          >
            <Sparkles className="w-5 h-5" />
            Take a Quiz
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3 text-slate-700">
              <Filter className="w-4 h-4" />
              <h2 className="text-sm uppercase tracking-wide">Study Mode</h2>
            </div>
            <div className="space-y-2">
              {[
                { value: 'all' as const, label: 'All Words', icon: BookOpen },
                { value: 'favorites' as const, label: 'Favorites', icon: Heart },
                { value: 'unmastered' as const, label: 'To Learn', icon: Target },
                { value: 'mastered' as const, label: 'Mastered', icon: CheckCircle2 },
              ].map((filter) => (
                <button
                  key={filter.value}
                  onClick={() => {
                    setStudyFilter(filter.value);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full px-4 py-2.5 rounded-lg text-left transition-all flex items-center gap-2 ${
                    studyFilter === filter.value
                      ? 'bg-indigo-100 text-indigo-900'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <filter.icon className="w-4 h-4" />
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3 text-slate-700">
              <Filter className="w-4 h-4" />
              <h2 className="text-sm uppercase tracking-wide">Categories</h2>
            </div>
            <div className="space-y-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => {
                    setSelectedCategory(category);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full px-4 py-2.5 rounded-lg text-left transition-all ${
                    selectedCategory === category
                      ? 'bg-indigo-100 text-indigo-900'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="pb-4">
            <button
              onClick={resetProgress}
              className="w-full px-4 py-2.5 rounded-lg text-left transition-all text-slate-600 hover:bg-red-50 hover:text-red-600 flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              Reset Progress
            </button>
          </div>
        </div>

        <div className="mt-auto pt-6 border-t border-slate-200">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <BookOpen className="w-4 h-4" />
            <span>{filteredWords.length} words</span>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile menu */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="lg:ml-64 p-4 md:p-6 lg:p-8 pt-20 lg:pt-8">
        <div className="max-w-7xl mx-auto">
          <ProgressStats
            totalWords={vocabularyData.length}
            masteredWords={stats.masteredWords}
            favoritedWords={stats.favoritedWords}
            totalReviews={stats.totalReviews}
            averageAccuracy={stats.averageAccuracy}
            studyStreak={stats.studyStreak}
          />

          <div className="mb-6 md:mb-8">
            <h2 className="text-2xl md:text-3xl text-slate-900 mb-2">
              {studyFilter === 'all'
                ? (selectedCategory === 'All Words' ? 'All Vocabulary' : selectedCategory + 's')
                : studyFilter === 'favorites'
                ? 'Favorite Words'
                : studyFilter === 'mastered'
                ? 'Mastered Words'
                : 'Words to Learn'}
            </h2>
            <p className="text-sm md:text-base text-slate-600">
              {filteredWords.length} word{filteredWords.length !== 1 ? 's' : ''} • Click any card to reveal its meaning
            </p>
          </div>

          {filteredWords.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">📚</div>
              <h3 className="text-xl text-slate-900 mb-2">No words found</h3>
              <p className="text-slate-600 mb-4">
                {studyFilter === 'favorites'
                  ? "You haven't favorited any words yet. Click the heart icon on cards to add them."
                  : studyFilter === 'mastered'
                  ? "You haven't mastered any words yet. Keep studying!"
                  : "Start favoriting and marking words to track your progress."}
              </p>
              <button
                onClick={() => setStudyFilter('all')}
                className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors"
              >
                View All Words
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {filteredWords.map((word, index) => {
                const wordProgress = getWordProgress(word.word);
                return (
                  <FlashCard
                    key={index}
                    word={word.word}
                    meaning={word.meaning}
                    imageUrl={word.imageUrl}
                    category={word.category}
                    phonetic={word.phonetic}
                    isFavorited={wordProgress.isFavorited}
                    isMastered={wordProgress.isMastered}
                    onToggleFavorite={() => toggleFavorite(word.word)}
                    onToggleMastered={() => toggleMastered(word.word)}
                  />
                );
              })}
            </div>
          )}
        </div>
      </main>

      <QuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        words={vocabularyData}
        onAnswerWord={markReviewed}
      />
    </div>
  );
}