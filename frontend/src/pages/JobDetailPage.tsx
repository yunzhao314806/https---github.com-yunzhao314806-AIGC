import { useState, useEffect } from 'react';
import { ArrowLeft, MapPin, Briefcase, Star, Clock, Award, CheckCircle, AlertCircle, Lightbulb, Send, Bookmark, Building2 } from 'lucide-react';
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
  const [isBookmarked, setIsBookmarked] = useState(false);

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
    if (score >= 80) return '#52c41a';
    if (score >= 60) return '#faad14';
    return '#ff4d4f';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 80) return '#f6ffed';
    if (score >= 60) return '#fffbe6';
    return '#fff2f0';
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '48px' }}>
        <div style={{
          width: '32px',
          height: '32px',
          border: '3px solid #e8f3ff',
          borderTopColor: '#1677ff',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }} />
      </div>
    );
  }

  if (error || !report) {
    return (
      <div style={{ textAlign: 'center', padding: '48px', animation: 'fadeIn 0.3s ease' }}>
        <div style={{
          width: '64px',
          height: '64px',
          background: '#f5f5f5',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 16px'
        }}>
          <AlertCircle style={{ width: '32px', height: '32px', color: '#cccccc' }} />
        </div>
        <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111111', marginBottom: '8px' }}>{error || '未找到职位信息'}</h3>
        <button
          onClick={() => onNavigate('home')}
          style={{
            padding: '12px 32px',
            background: 'linear-gradient(135deg, #1677ff, #4096ff)',
            color: '#ffffff',
            fontSize: '14px',
            fontWeight: '600',
            borderRadius: '8px',
            border: 'none',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.02)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          返回首页
        </button>
      </div>
    );
  }

  return (
    <div className="page-transition" style={{ paddingBottom: '100px' }}>
      <div style={{
        background: '#ffffff',
        borderBottom: '1px solid #eeeeee',
        position: 'sticky',
        top: '0',
        zIndex: '40'
      }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '16px 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <button
              onClick={() => onNavigate('home')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                color: '#444444',
                border: 'none',
                background: 'transparent',
                cursor: 'pointer',
                padding: '8px 12px',
                borderRadius: '8px',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#f5f5f5';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
              }}
            >
              <ArrowLeft style={{ width: '18px', height: '18px' }} />
              <span style={{ fontSize: '14px', fontWeight: '500' }}>返回</span>
            </button>
            <button
              onClick={() => setIsBookmarked(!isBookmarked)}
              style={{
                padding: '10px',
                borderRadius: '8px',
                border: 'none',
                background: 'transparent',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                color: isBookmarked ? '#faad14' : '#888888'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = isBookmarked ? '#fffbe6' : '#f5f5f5';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
              }}
            >
              <Bookmark style={{ width: '20px', height: '20px', fill: isBookmarked ? 'currentColor' : 'none' }} />
            </button>
          </div>
        </div>
      </div>

      <div className="card" style={{
        padding: '24px',
        marginBottom: '24px',
        background: 'linear-gradient(135deg, #1677ff, #4096ff)',
        animation: 'fadeInUp 0.4s ease'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{
            width: '56px',
            height: '56px',
            background: 'rgba(255,255,255,0.2)',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Building2 style={{ width: '28px', height: '28px', color: '#ffffff' }} />
          </div>
          <div>
            <p style={{ fontSize: '14px', color: '#ffffff', opacity: '0.8', marginBottom: '4px' }}>{report.company_name || '未知公司'}</p>
            <h1 style={{ fontSize: '24px', fontWeight: '700', color: '#ffffff' }}>{report.job_title}</h1>
          </div>
        </div>
        
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginTop: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ffffff', opacity: '0.9' }}>
            <MapPin style={{ width: '16px', height: '16px' }} />
            <span style={{ fontSize: '14px' }}>{report.location || '北京市朝阳区'}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ffffff', opacity: '0.9' }}>
            <Briefcase style={{ width: '16px', height: '16px' }} />
            <span style={{ fontSize: '14px' }}>全职</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ffffff', opacity: '0.9' }}>
            <Clock style={{ width: '16px', height: '16px' }} />
            <span style={{ fontSize: '14px' }}>{report.experience_requirement || '3-5年经验'}</span>
          </div>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '16px',
        marginBottom: '24px'
      }}>
        <div className="card" style={{ padding: '20px', animation: 'fadeInUp 0.4s ease 0.1s' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              background: '#f5f5f5',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <MapPin style={{ width: '18px', height: '18px', color: '#888888' }} />
            </div>
            <div>
              <p style={{ fontSize: '12px', color: '#888888' }}>工作地点</p>
              <p style={{ fontSize: '14px', fontWeight: '600', color: '#111111' }}>{report.location || '北京市朝阳区'}</p>
            </div>
          </div>
        </div>
        <div className="card" style={{ padding: '20px', animation: 'fadeInUp 0.4s ease 0.2s' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              background: '#f5f5f5',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Briefcase style={{ width: '18px', height: '18px', color: '#888888' }} />
            </div>
            <div>
              <p style={{ fontSize: '12px', color: '#888888' }}>职位类型</p>
              <p style={{ fontSize: '14px', fontWeight: '600', color: '#111111' }}>全职</p>
            </div>
          </div>
        </div>
        <div className="card" style={{ padding: '20px', animation: 'fadeInUp 0.4s ease 0.3s' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              background: '#f5f5f5',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Clock style={{ width: '18px', height: '18px', color: '#888888' }} />
            </div>
            <div>
              <p style={{ fontSize: '12px', color: '#888888' }}>经验要求</p>
              <p style={{ fontSize: '14px', fontWeight: '600', color: '#111111' }}>{report.experience_requirement || '3-5年'}</p>
            </div>
          </div>
        </div>
        <div className="card" style={{ padding: '20px', animation: 'fadeInUp 0.4s ease 0.4s' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              background: '#f5f5f5',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Award style={{ width: '18px', height: '18px', color: '#888888' }} />
            </div>
            <div>
              <p style={{ fontSize: '12px', color: '#888888' }}>学历要求</p>
              <p style={{ fontSize: '14px', fontWeight: '600', color: '#111111' }}>{report.education_requirement}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="card" style={{
        padding: '24px',
        marginBottom: '24px',
        border: `2px solid ${getScoreBgColor(report.match_score)}`,
        animation: 'fadeInUp 0.4s ease 0.5s'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              background: getScoreBgColor(report.match_score),
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Star style={{ width: '18px', height: '18px', color: getScoreColor(report.match_score), fill: getScoreColor(report.match_score) }} />
            </div>
            <div>
              <h2 style={{ fontSize: '18px', fontWeight: '700', color: '#111111' }}>匹配度分析</h2>
              <p style={{ fontSize: '12px', color: '#888888' }}>基于您的能力图谱智能分析</p>
            </div>
          </div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 20px',
            borderRadius: '20px',
            background: getScoreBgColor(report.match_score)
          }}>
            <Star style={{ width: '18px', height: '18px', color: getScoreColor(report.match_score), fill: getScoreColor(report.match_score) }} />
            <span style={{ fontSize: '24px', fontWeight: '700', color: getScoreColor(report.match_score) }}>{report.match_score}%</span>
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '16px',
          marginBottom: '20px'
        }}>
          <div style={{
            padding: '16px',
            background: '#f5f9ff',
            borderRadius: '8px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <CheckCircle style={{ width: '16px', height: '16px', color: '#1677ff' }} />
              <p style={{ fontSize: '14px', fontWeight: '500', color: '#444444' }}>结构化匹配</p>
            </div>
            <p style={{ fontSize: '28px', fontWeight: '700', color: '#1677ff', marginBottom: '8px' }}>{report.structured_score}%</p>
            <div style={{ width: '100%', height: '6px', background: '#e8f3ff', borderRadius: '3px', overflow: 'hidden' }}>
              <div 
                style={{
                  height: '100%',
                  background: 'linear-gradient(90deg, #1677ff, #4096ff)',
                  borderRadius: '3px',
                  width: `${report.structured_score}%`
                }}
              />
            </div>
          </div>
          <div style={{
            padding: '16px',
            background: '#f6ffed',
            borderRadius: '8px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <CheckCircle style={{ width: '16px', height: '16px', color: '#52c41a' }} />
              <p style={{ fontSize: '14px', fontWeight: '500', color: '#444444' }}>规则匹配</p>
            </div>
            <p style={{ fontSize: '28px', fontWeight: '700', color: '#52c41a', marginBottom: '8px' }}>{report.rule_score}%</p>
            <div style={{ width: '100%', height: '6px', background: '#d9f7be', borderRadius: '3px', overflow: 'hidden' }}>
              <div 
                style={{
                  height: '100%',
                  background: 'linear-gradient(90deg, #52c41a, #73d13d)',
                  borderRadius: '3px',
                  width: `${report.rule_score}%`
                }}
              />
            </div>
          </div>
        </div>

        {report.education_penalty > 0 && (
          <div style={{
            padding: '12px 16px',
            background: '#fffbe6',
            border: '1px solid #ffe58f',
            borderRadius: '8px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '32px',
                height: '32px',
                background: '#ffe58f',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <AlertCircle style={{ width: '14px', height: '14px', color: '#d48806' }} />
              </div>
              <div>
                <p style={{ fontSize: '14px', fontWeight: '500', color: '#d48806' }}>学历惩罚</p>
                <p style={{ fontSize: '12px', color: '#faad14' }}>-{(report.education_penalty * 100).toFixed(0)}% 匹配分数</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {report.highlights.length > 0 && (
        <div className="card" style={{ padding: '24px', marginBottom: '24px', animation: 'fadeInUp 0.4s ease 0.6s' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              background: '#f6ffed',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <CheckCircle style={{ width: '18px', height: '18px', color: '#52c41a' }} />
            </div>
            <div>
              <h2 style={{ fontSize: '16px', fontWeight: '600', color: '#111111' }}>匹配亮点</h2>
              <p style={{ fontSize: '12px', color: '#888888' }}>{report.highlights.length}项核心优势</p>
            </div>
          </div>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {report.highlights.map((highlight, index) => (
              <li key={index} style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px',
                padding: '12px 16px',
                background: '#f6ffed',
                borderRadius: '8px'
              }}>
                <div style={{
                  width: '24px',
                  height: '24px',
                  background: '#b7eb8f',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: '0'
                }}>
                  <CheckCircle style={{ width: '12px', height: '12px', color: '#52c41a' }} />
                </div>
                <span style={{ fontSize: '14px', color: '#444444' }}>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {report.gaps.length > 0 && (
        <div className="card" style={{ padding: '24px', marginBottom: '24px', animation: 'fadeInUp 0.4s ease 0.7s' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              background: '#fffbe6',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <AlertCircle style={{ width: '18px', height: '18px', color: '#faad14' }} />
            </div>
            <div>
              <h2 style={{ fontSize: '16px', fontWeight: '600', color: '#111111' }}>能力差距</h2>
              <p style={{ fontSize: '12px', color: '#888888' }}>{report.gaps.length}项待提升能力</p>
            </div>
          </div>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {report.gaps.map((gap, index) => (
              <li key={index} style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px',
                padding: '12px 16px',
                background: '#fffbe6',
                borderRadius: '8px'
              }}>
                <div style={{
                  width: '24px',
                  height: '24px',
                  background: '#ffe58f',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: '0'
                }}>
                  <AlertCircle style={{ width: '12px', height: '12px', color: '#d48806' }} />
                </div>
                <span style={{ fontSize: '14px', color: '#444444' }}>{gap}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {report.suggestions.length > 0 && (
        <div className="card" style={{ padding: '24px', marginBottom: '24px', animation: 'fadeInUp 0.4s ease 0.8s' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              background: '#f5f0ff',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Lightbulb style={{ width: '18px', height: '18px', color: '#722ed1' }} />
            </div>
            <div>
              <h2 style={{ fontSize: '16px', fontWeight: '600', color: '#111111' }}>改进建议</h2>
              <p style={{ fontSize: '12px', color: '#888888' }}>AI为您提供的针对性提升方案</p>
            </div>
          </div>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {report.suggestions.map((suggestion, index) => (
              <li key={index} style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px',
                padding: '12px 16px',
                background: '#f5f0ff',
                borderRadius: '8px'
              }}>
                <div style={{
                  width: '24px',
                  height: '24px',
                  background: '#d3adf7',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: '0'
                }}>
                  <Lightbulb style={{ width: '12px', height: '12px', color: '#722ed1' }} />
                </div>
                <span style={{ fontSize: '14px', color: '#444444' }}>{suggestion}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div style={{
        background: '#ffffff',
        borderTop: '1px solid #eeeeee',
        padding: '16px 24px',
        position: 'fixed',
        bottom: '0',
        left: '0',
        right: '0'
      }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', gap: '16px' }}>
          <button style={{
            flex: '1',
            padding: '14px',
            border: '2px solid #1677ff',
            color: '#1677ff',
            fontSize: '14px',
            fontWeight: '600',
            borderRadius: '8px',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            background: 'transparent'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#e8f3ff';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent';
          }}>
            收藏职位
          </button>
          <button style={{
            flex: '1',
            padding: '14px',
            background: 'linear-gradient(135deg, #1677ff, #4096ff)',
            color: '#ffffff',
            fontSize: '14px',
            fontWeight: '600',
            borderRadius: '8px',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.02)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
          }}>
            <Send style={{ width: '16px', height: '16px' }} />
            申请该职位
          </button>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          div[style*="grid-template-columns: repeat(2, 1fr)"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};
