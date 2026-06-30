import { useState, useEffect } from 'react';
import { ArrowLeft, MapPin, Briefcase, Star, Clock, Award, CheckCircle, AlertCircle, Lightbulb } from 'lucide-react';
import { jobService } from '../services/job';
import { MatchReport } from '../types';

interface JobDetailPageProps {
  jobId: string;
  onNavigate: (page: string) => void;
}

export const JobDetailPage = ({ jobId, onNavigate }: JobDetailPageProps) => {
  const [report, setReport] = useState<MatchReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchMatchReport();
  }, [jobId]);

  const fetchMatchReport = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await jobService.getMatchReport(jobId);
      setReport(data);
    } catch (err: any) {
      setError(err.response?.data?.detail || '获取匹配报告失败');
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 80) return 'bg-green-100';
    if (score >= 60) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <AlertCircle className="w-16 h-16 text-gray-300 mb-4" />
        <p className="text-gray-500">{error || '未找到职位信息'}</p>
        <button
          onClick={() => onNavigate('home')}
          className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          返回首页
        </button>
      </div>
    );
  }

  return (
    <div className="pb-20">
      <button
        onClick={() => onNavigate('home')}
        className="flex items-center gap-2 mb-4 text-gray-600 hover:text-gray-800"
      >
        <ArrowLeft className="w-5 h-5" />
        返回
      </button>

      <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">{report.job_title}</h1>
            <p className="text-gray-500">{report.company_name || '未知公司'}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            <span>工作地点</span>
          </div>
          <div className="flex items-center gap-1">
            <Briefcase className="w-4 h-4" />
            <span>{report.job_title}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>经验要求</span>
          </div>
          <div className="flex items-center gap-1">
            <Award className="w-4 h-4" />
            <span>{report.education_requirement}</span>
          </div>
        </div>
      </div>

      <div className={`bg-white rounded-2xl shadow-sm p-6 mb-6 ${getScoreBgColor(report.match_score)}`}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-800">匹配度分析</h2>
          <div className={`flex items-center gap-2 px-4 py-2 rounded-full ${getScoreBgColor(report.match_score)}`}>
            <Star className={`w-5 h-5 ${getScoreColor(report.match_score)}`} />
            <span className={`text-xl font-bold ${getScoreColor(report.match_score)}`}>
              {report.match_score}%
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-white rounded-xl p-4">
            <p className="text-sm text-gray-500 mb-1">结构化匹配</p>
            <p className="text-2xl font-bold text-blue-600">{report.structured_score}%</p>
          </div>
          <div className="bg-white rounded-xl p-4">
            <p className="text-sm text-gray-500 mb-1">规则匹配</p>
            <p className="text-2xl font-bold text-green-600">{report.rule_score}%</p>
          </div>
        </div>

        {report.education_penalty > 0 && (
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
            <p className="text-sm text-orange-600">
              学历惩罚: -{(report.education_penalty * 100).toFixed(0)}%
            </p>
          </div>
        )}
      </div>

      {report.highlights.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <h2 className="text-lg font-bold text-gray-800">匹配亮点</h2>
          </div>
          <ul className="space-y-2">
            {report.highlights.map((highlight, index) => (
              <li key={index} className="flex items-start gap-2 text-gray-600">
                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {report.gaps.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="w-5 h-5 text-orange-600" />
            <h2 className="text-lg font-bold text-gray-800">能力差距</h2>
          </div>
          <ul className="space-y-2">
            {report.gaps.map((gap, index) => (
              <li key={index} className="flex items-start gap-2 text-gray-600">
                <AlertCircle className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                <span>{gap}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {report.suggestions.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Lightbulb className="w-5 h-5 text-yellow-600" />
            <h2 className="text-lg font-bold text-gray-800">改进建议</h2>
          </div>
          <ul className="space-y-2">
            {report.suggestions.map((suggestion, index) => (
              <li key={index} className="flex items-start gap-2 text-gray-600">
                <Lightbulb className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                <span>{suggestion}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="fixed bottom-20 left-0 right-0 px-4">
        <button className="w-full py-4 bg-blue-600 text-white text-lg font-bold rounded-xl shadow-lg hover:bg-blue-700 transition-colors">
          申请该职位
        </button>
      </div>
    </div>
  );
};