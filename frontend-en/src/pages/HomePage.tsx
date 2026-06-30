import { useState, useEffect } from 'react';
import { Search, Sparkles, TrendingUp } from 'lucide-react';
import { jobService } from '../services/job';
import { JobMatch } from '../types';
import { MatchCard } from '../components/MatchCard';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export const HomePage = ({ onNavigate }: HomePageProps) => {
  const [matches, setMatches] = useState<JobMatch[]>([]);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchRecommendedJobs();
  }, []);

  const fetchRecommendedJobs = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await jobService.getRecommendedJobs();
      setMatches(data);
    } catch (err: any) {
      setError(err.response?.data?.detail || '获取推荐职位失败');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await jobService.searchJobs({ keyword: searchKeyword });
      setMatches(data);
    } catch (err: any) {
      setError(err.response?.data?.detail || '搜索失败');
    } finally {
      setLoading(false);
    }
  };

  const handleMatchClick = (match: JobMatch) => {
    onNavigate(`job/${match.job_id}`);
  };

  return (
    <div className="pb-20">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 text-white mb-6">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5" />
          <span className="text-sm font-medium opacity-90">AI智能推荐</span>
        </div>
        <h1 className="text-2xl font-bold mb-2">为您推荐的职位</h1>
        <p className="text-sm opacity-80">基于您的能力图谱和职业偏好</p>
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          value={searchKeyword}
          onChange={(e) => setSearchKeyword(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          placeholder="搜索职位、公司或技能..."
          className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
        />
        <button
          onClick={handleSearch}
          className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
        >
          搜索
        </button>
      </div>

      {error && (
        <div className="mb-4 p-4 bg-red-50 text-red-600 rounded-xl">
          {error}
          <button onClick={fetchRecommendedJobs} className="ml-2 text-sm underline">
            重试
          </button>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : matches.length === 0 ? (
        <div className="text-center py-12">
          <TrendingUp className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">暂无匹配的职位</p>
          <p className="text-sm text-gray-400 mt-2">请完善您的能力图谱以获取推荐</p>
        </div>
      ) : (
        <div className="space-y-4">
          {matches.map((match) => (
            <MatchCard key={match.job_id} match={match} onClick={() => handleMatchClick(match)} />
          ))}
        </div>
      )}
    </div>
  );
};