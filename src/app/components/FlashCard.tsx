import { useState } from 'react';
import { motion } from 'motion/react';
import { Volume2, Heart, CheckCircle2 } from 'lucide-react';

interface FlashCardProps {
  word: string;
  meaning: string;
  imageUrl: string;
  category: string;
  phonetic: string;
  isFavorited?: boolean;
  isMastered?: boolean;
  onToggleFavorite?: () => void;
  onToggleMastered?: () => void;
}

export function FlashCard({
  word,
  meaning,
  imageUrl,
  category,
  phonetic,
  isFavorited = false,
  isMastered = false,
  onToggleFavorite,
  onToggleMastered,
}: FlashCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleAudio = (e: React.MouseEvent) => {
    e.stopPropagation();
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = 'en-US';
    utterance.rate = 0.8;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite?.();
  };

  const handleMastered = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleMastered?.();
  };

  return (
    <motion.div
      className="relative h-[340px] sm:h-[380px] cursor-pointer perspective-1000"
      onClick={handleFlip}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        className="relative w-full h-full"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Front of card */}
        <div
          className="absolute inset-0 bg-white rounded-2xl shadow-md overflow-hidden backface-hidden"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="relative h-40 sm:h-48 overflow-hidden bg-slate-100">
            <img
              src={imageUrl}
              alt={word}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-3 right-3 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs text-slate-600">
              {category}
            </div>
            <div className="absolute top-3 left-3 flex gap-2">
              <button
                onClick={handleFavorite}
                className={`p-2 rounded-full backdrop-blur-sm transition-all ${
                  isFavorited
                    ? 'bg-red-500 text-white'
                    : 'bg-white/90 text-slate-400 hover:text-red-500'
                }`}
                aria-label="Toggle favorite"
              >
                <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`} />
              </button>
              <button
                onClick={handleMastered}
                className={`p-2 rounded-full backdrop-blur-sm transition-all ${
                  isMastered
                    ? 'bg-green-500 text-white'
                    : 'bg-white/90 text-slate-400 hover:text-green-500'
                }`}
                aria-label="Toggle mastered"
              >
                <CheckCircle2 className={`w-4 h-4 ${isMastered ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>
          <div className="p-4 sm:p-6 flex flex-col justify-between h-[calc(100%-10rem)] sm:h-[calc(100%-12rem)]">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-xl sm:text-2xl text-slate-900 capitalize line-clamp-2">{word}</h3>
                <button
                  onClick={handleAudio}
                  className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                  aria-label="Pronounce word"
                >
                  <Volume2 className="w-4 h-4 text-indigo-600" />
                </button>
              </div>
              <p className="text-indigo-600 text-xs sm:text-sm mb-2">{phonetic}</p>
            </div>
            <button className="w-full py-2.5 sm:py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-colors text-sm sm:text-base">
              Flip to reveal
            </button>
          </div>
        </div>

        {/* Back of card */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-2xl shadow-md p-6 flex flex-col items-center justify-center backface-hidden"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <div className="text-center px-4">
            <p className="text-indigo-100 mb-3 sm:mb-4 capitalize text-sm sm:text-base">{word}</p>
            <p className="text-white text-base sm:text-xl leading-relaxed mb-4 sm:mb-6">{meaning}</p>
            <button className="px-4 sm:px-6 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg transition-colors text-sm sm:text-base">
              Flip back
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
