import { MapPin, Briefcase, Star } from 'lucide-react';
import { JobMatch } from '../types';

interface MatchCardProps {
  match: JobMatch;
  onClick: () => void;
}

export const MatchCard = ({ match, onClick }: MatchCardProps) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-100';
    if (score >= 60) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl shadow-sm p-4 cursor-pointer hover:shadow-md transition-shadow"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-800">{match.title}</h3>
          <p className="text-sm text-gray-500">{match.company_name || '未知公司'}</p>
        </div>
        <div className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${getScoreColor(match.match_score)}`}>
          <Star className="w-4 h-4" />
          {match.match_score}%
        </div>
      </div>

      <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
        <div className="flex items-center gap-1">
          <MapPin className="w-4 h-4" />
          {match.location}
        </div>
        <div className="flex items-center gap-1">
          <Briefcase className="w-4 h-4" />
          {match.industry}
        </div>
        <div>
          {match.salary_min}k-{match.salary_max}k
        </div>
      </div>

      {match.highlights.length > 0 && (
        <div className="mb-2">
          <p className="text-xs font-medium text-green-600 mb-1">匹配亮点:</p>
          <div className="flex flex-wrap gap-1">
            {match.highlights.slice(0, 3).map((highlight, index) => (
              <span
                key={index}
                className="text-xs px-2 py-1 bg-green-50 text-green-700 rounded"
              >
                {highlight}
              </span>
            ))}
          </div>
        </div>
      )}

      {match.gaps.length > 0 && (
        <div>
          <p className="text-xs font-medium text-orange-600 mb-1">能力差距:</p>
          <div className="flex flex-wrap gap-1">
            {match.gaps.slice(0, 3).map((gap, index) => (
              <span
                key={index}
                className="text-xs px-2 py-1 bg-orange-50 text-orange-700 rounded"
              >
                {gap}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};