import { useState, useEffect } from 'react';
import { Search, Briefcase, Users, FileText, ArrowRight, Target, TrendingUp } from 'lucide-react';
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

  const stats = [
    { label: '我的岗位', value: '1', icon: Briefcase, desc: '已发布岗位' },
    { label: '匹配人才', value: '1', icon: Users, desc: '匹配成功人数' },
    { label: '收到简历', value: '0', icon: FileText, desc: '收到投递数量' },
  ];

  const trendData = [
    { day: '周一', value: 3 },
    { day: '周二', value: 5 },
    { day: '周三', value: 2 },
    { day: '周四', value: 8 },
    { day: '周五', value: 6 },
    { day: '周六', value: 4 },
    { day: '周日', value: 7 },
  ];

  const quickActions = [
    { label: '我的岗位', icon: Briefcase, path: 'home' },
    { label: '人才匹配', icon: Users, path: 'ability' },
    { label: '岗位分析', icon: TrendingUp, path: 'home' },
    { label: '消息中心', icon: Target, path: 'profile' },
  ];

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

  const maxTrendValue = Math.max(...trendData.map(d => d.value));

  return (
    <div className="page-transition" style={{ paddingBottom: '80px' }}>
      <div style={{ marginBottom: '24px', animation: 'fadeIn 0.3s ease' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '700', color: '#111111', marginBottom: '8px' }}>欢迎回来</h1>
        <p style={{ fontSize: '14px', color: '#888888' }}>下午好，继续努力工作吧！</p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '16px',
        marginBottom: '24px'
      }}>
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="card"
              style={{
                padding: '20px',
                background: '#ffffff',
                borderRadius: '12px',
                boxShadow: '0 2px 16px rgba(22, 119, 255, 0.08)',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                animation: `fadeInUp 0.4s ease ${index * 0.1}s`
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 4px 24px rgba(22, 119, 255, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 2px 16px rgba(22, 119, 255, 0.08)';
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  background: 'linear-gradient(135deg, #1677ff, #4096ff)',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Icon style={{ width: '18px', height: '18px', color: '#ffffff' }} />
                </div>
                <span style={{
                  padding: '4px 12px',
                  borderRadius: '20px',
                  fontSize: '12px',
                  fontWeight: '500',
                  background: '#f5f5f5',
                  color: '#888888'
                }}>
                  {stat.desc}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                <p style={{ fontSize: '28px', fontWeight: '700', color: '#111111' }}>{stat.value}</p>
                <span style={{ fontSize: '14px', color: '#888888' }}>个</span>
              </div>
              <p style={{ fontSize: '14px', fontWeight: '500', color: '#444444', marginTop: '4px' }}>{stat.label}</p>
            </div>
          );
        })}
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '2fr 1fr',
        gap: '16px',
        marginBottom: '24px'
      }}>
        <div className="card" style={{ padding: '24px', animation: 'fadeInUp 0.4s ease' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                background: '#e8f3ff',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <TrendingUp style={{ width: '18px', height: '18px', color: '#1677ff' }} />
              </div>
              <div>
                <h2 style={{ fontSize: '16px', fontWeight: '600', color: '#111111' }}>匹配趋势</h2>
                <p style={{ fontSize: '12px', color: '#888888' }}>近7天职位匹配数据分析</p>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button style={{
                padding: '8px 16px',
                background: 'linear-gradient(135deg, #1677ff, #4096ff)',
                color: '#ffffff',
                fontSize: '12px',
                fontWeight: '600',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer'
              }}>近7天</button>
              <button style={{
                padding: '8px 16px',
                background: '#f5f5f5',
                color: '#888888',
                fontSize: '12px',
                fontWeight: '500',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#eeeeee';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#f5f5f5';
              }}>近30天</button>
            </div>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: '180px', padding: '0 16px' }}>
            {trendData.map((item, index) => (
              <div key={index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', flex: '1' }}>
                <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' }}>
                  <div
                    style={{
                      width: '24px',
                      background: 'linear-gradient(180deg, #1677ff, #4096ff)',
                      borderRadius: '4px',
                      transition: 'all 0.3s ease',
                      height: `${(item.value / maxTrendValue) * 140}px`
                    }}
                  />
                </div>
                <span style={{ fontSize: '12px', fontWeight: '500', color: '#888888' }}>{item.day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card" style={{ padding: '24px', animation: 'fadeInUp 0.4s ease 0.1s' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              background: '#e8f3ff',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Target style={{ width: '18px', height: '18px', color: '#1677ff' }} />
            </div>
            <div>
              <h2 style={{ fontSize: '16px', fontWeight: '600', color: '#111111' }}>快捷操作</h2>
              <p style={{ fontSize: '12px', color: '#888888' }}>快速访问常用功能</p>
            </div>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <button
                  key={index}
                  onClick={() => onNavigate(action.path)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '16px',
                    borderRadius: '8px',
                    border: 'none',
                    background: '#f5f9ff',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#e8f3ff';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = '#f5f9ff';
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                      width: '36px',
                      height: '36px',
                      background: '#ffffff',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
                    }}>
                      <Icon style={{ width: '16px', height: '16px', color: '#1677ff' }} />
                    </div>
                    <span style={{ fontWeight: '500', color: '#444444' }}>{action.label}</span>
                  </div>
                  <ArrowRight style={{ width: '16px', height: '16px', color: '#888888' }} />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="card" style={{
        padding: '24px',
        background: 'linear-gradient(135deg, #1677ff, #4096ff)',
        marginBottom: '24px',
        animation: 'fadeInUp 0.4s ease 0.2s'
      }}>
        <div>
          <h2 style={{ fontSize: '20px', fontWeight: '700', color: '#ffffff', marginBottom: '8px' }}>为您推荐的职位</h2>
          <p style={{ fontSize: '14px', color: '#ffffff', opacity: '0.8' }}>基于您的能力图谱和职业偏好智能匹配</p>
        </div>
      </div>

      <div className="card" style={{
        padding: '16px',
        marginBottom: '24px',
        animation: 'fadeInUp 0.4s ease 0.3s'
      }}>
        <Search style={{
          position: 'absolute',
          left: '16px',
          top: '50%',
          transform: 'translateY(-50%)',
          width: '16px',
          height: '16px',
          color: '#888888'
        }} />
        <input
          type="text"
          value={searchKeyword}
          onChange={(e) => setSearchKeyword(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          placeholder="搜索职位、公司或技能..."
          style={{
            width: '100%',
            padding: '14px 14px 14px 44px',
            border: 'none',
            fontSize: '14px',
            color: '#444444',
            background: 'transparent',
            outline: 'none'
          }}
        />
        <button
          onClick={handleSearch}
          style={{
            position: 'absolute',
            right: '8px',
            top: '50%',
            transform: 'translateY(-50%)',
            padding: '10px 24px',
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
            e.currentTarget.style.transform = 'translateY(-50%) scale(1.02)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
          }}
        >
          搜索
        </button>
      </div>

      {error && (
        <div style={{
          padding: '16px',
          background: '#fff2f0',
          border: '1px solid #ffccc7',
          borderRadius: '8px',
          marginBottom: '24px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          animation: 'fadeIn 0.3s ease'
        }}>
          <div style={{
            width: '32px',
            height: '32px',
            background: '#ffccc7',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <svg style={{ width: '14px', height: '14px', color: '#ff4d4f' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <span style={{ color: '#ff4d4f' }}>{error}</span>
          <button 
            onClick={fetchRecommendedJobs} 
            style={{
              marginLeft: 'auto',
              padding: '8px 16px',
              background: '#ff4d4f',
              color: '#ffffff',
              fontSize: '12px',
              fontWeight: '500',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            重试
          </button>
        </div>
      )}

      {loading ? (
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
      ) : matches.length === 0 ? (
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
            <Target style={{ width: '32px', height: '32px', color: '#cccccc' }} />
          </div>
          <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111111', marginBottom: '8px' }}>暂无匹配的职位</h3>
          <p style={{ fontSize: '14px', color: '#888888', marginBottom: '20px' }}>请完善您的能力图谱以获取精准推荐</p>
          <button 
            onClick={() => onNavigate('ability')}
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
            完善能力图谱
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {matches.map((match, index) => (
            <div key={match.job_id} style={{ animation: `fadeInUp 0.3s ease ${index * 0.05}s` }}>
              <MatchCard match={match} onClick={() => handleMatchClick(match)} />
            </div>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          div[style*="grid-template-columns: repeat(3, 1fr)"] {
            grid-template-columns: 1fr !important;
          }
          div[style*="grid-template-columns: 2fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};
