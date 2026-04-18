import { TrendingUp, Heart, CheckCircle2, BookOpen, Target, Flame } from 'lucide-react';
import { motion } from 'motion/react';

interface ProgressStatsProps {
  totalWords: number;
  masteredWords: number;
  favoritedWords: number;
  totalReviews: number;
  averageAccuracy: number;
  studyStreak: number;
}

export function ProgressStats({
  totalWords,
  masteredWords,
  favoritedWords,
  totalReviews,
  averageAccuracy,
  studyStreak,
}: ProgressStatsProps) {
  const masteryPercentage = totalWords > 0 ? Math.round((masteredWords / totalWords) * 100) : 0;

  const stats = [
    {
      icon: CheckCircle2,
      label: 'Mastered',
      value: `${masteredWords}/${totalWords}`,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      percentage: masteryPercentage,
    },
    {
      icon: Heart,
      label: 'Favorites',
      value: favoritedWords,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
    },
    {
      icon: BookOpen,
      label: 'Total Reviews',
      value: totalReviews,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      icon: Target,
      label: 'Accuracy',
      value: `${averageAccuracy}%`,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
    },
    {
      icon: Flame,
      label: 'Study Streak',
      value: `${studyStreak} ${studyStreak === 1 ? 'day' : 'days'}`,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-md p-4 sm:p-6 mb-6">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp className="w-5 h-5 text-indigo-600" />
        <h3 className="text-lg sm:text-xl text-slate-900">Your Progress</h3>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`${stat.bgColor} rounded-xl p-3 sm:p-4`}
          >
            <div className="flex items-center gap-2 mb-2">
              <stat.icon className={`w-4 h-4 sm:w-5 sm:h-5 ${stat.color}`} />
              <span className="text-xs sm:text-sm text-slate-600">{stat.label}</span>
            </div>
            <div className={`text-xl sm:text-2xl ${stat.color}`}>
              {stat.value}
            </div>
            {stat.percentage !== undefined && (
              <div className="mt-2">
                <div className="w-full bg-white rounded-full h-2">
                  <div
                    className="bg-green-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${stat.percentage}%` }}
                  />
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
