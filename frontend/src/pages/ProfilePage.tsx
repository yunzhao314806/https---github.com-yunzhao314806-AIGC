import { useState } from 'react';
import { User, Mail, Briefcase, Calendar, Settings, HelpCircle, Edit2, Save, LogOut, Shield, Bell, CreditCard, ChevronRight, Target, TrendingUp, Heart } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { userService } from '../services/user';

interface ProfilePageProps {
  onNavigate: (page: string) => void;
}

export const ProfilePage = ({ onNavigate }: ProfilePageProps) => {
  const { user, logout } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [industry, setIndustry] = useState(user?.industry || '');

  const handleSave = async () => {
    try {
      await userService.updateCurrentUser({ name, industry });
      setIsEditing(false);
    } catch (err) {
      console.error('Failed to update profile:', err);
    }
  };

  const menuItems = [
    { icon: Bell, label: '通知设置', color: '#1677ff' },
    { icon: Shield, label: '账户安全', color: '#52c41a' },
    { icon: CreditCard, label: '我的简历', color: '#722ed1' },
    { icon: Settings, label: '系统设置', color: '#888888' },
    { icon: HelpCircle, label: '帮助与反馈', color: '#faad14' },
  ];

  const stats = [
    { label: '已申请职位', value: '0', icon: Target, color: '#888888' },
    { label: '面试邀请', value: '0', icon: TrendingUp, color: '#1677ff' },
    { label: '收藏职位', value: '0', icon: Heart, color: '#ff4d4f' },
  ];

  return (
    <div className="page-transition" style={{ paddingBottom: '80px' }}>
      <div className="card" style={{
        padding: '24px',
        marginBottom: '24px',
        background: 'linear-gradient(135deg, #1677ff, #4096ff)',
        animation: 'fadeInUp 0.4s ease'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ position: 'relative' }}>
            <div style={{
              width: '64px',
              height: '64px',
              background: 'rgba(255,255,255,0.2)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <User style={{ width: '32px', height: '32px', color: '#ffffff' }} />
            </div>
            <span style={{
              position: 'absolute',
              bottom: '4px',
              right: '4px',
              width: '16px',
              height: '16px',
              background: '#52c41a',
              borderRadius: '50%',
              border: '3px solid #1677ff'
            }} />
          </div>
          <div style={{ flex: '1' }}>
            <h1 style={{ fontSize: '24px', fontWeight: '700', color: '#ffffff' }}>{user?.name}</h1>
            <p style={{ fontSize: '14px', color: '#ffffff', opacity: '0.8', marginTop: '4px' }}>{user?.email}</p>
            <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
              <span style={{
                padding: '4px 12px',
                background: 'rgba(255,255,255,0.2)',
                color: '#ffffff',
                fontSize: '12px',
                fontWeight: '500',
                borderRadius: '20px'
              }}>求职者</span>
              <span style={{
                padding: '4px 12px',
                background: 'rgba(255,255,255,0.2)',
                color: '#ffffff',
                fontSize: '12px',
                fontWeight: '500',
                borderRadius: '20px'
              }}>{user?.industry || '未选择行业'}</span>
            </div>
          </div>
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 20px',
                background: 'rgba(255,255,255,0.2)',
                color: '#ffffff',
                fontSize: '14px',
                fontWeight: '500',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.2)';
              }}
            >
              <Edit2 style={{ width: '16px', height: '16px' }} />
              编辑
            </button>
          ) : (
            <button
              onClick={handleSave}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 20px',
                background: '#ffffff',
                color: '#1677ff',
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
              <Save style={{ width: '16px', height: '16px' }} />
              保存
            </button>
          )}
        </div>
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
                textAlign: 'center',
                animation: `fadeInUp 0.4s ease ${index * 0.1}s`
              }}
            >
              <div style={{
                width: '40px',
                height: '40px',
                background: `${stat.color}15`,
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 12px'
              }}>
                <Icon style={{ width: '18px', height: '18px', color: stat.color }} />
              </div>
              <p style={{ fontSize: '28px', fontWeight: '700', color: '#111111', marginBottom: '4px' }}>{stat.value}</p>
              <p style={{ fontSize: '14px', fontWeight: '500', color: '#888888' }}>{stat.label}</p>
            </div>
          );
        })}
      </div>

      <div className="card" style={{ padding: '24px', marginBottom: '24px', animation: 'fadeInUp 0.4s ease 0.3s' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
          <div style={{
            width: '40px',
            height: '40px',
            background: 'linear-gradient(135deg, #1677ff, #4096ff)',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <User style={{ width: '18px', height: '18px', color: '#ffffff' }} />
          </div>
          <div>
            <h2 style={{ fontSize: '16px', fontWeight: '600', color: '#111111' }}>个人信息</h2>
            <p style={{ fontSize: '12px', color: '#888888' }}>管理您的基本资料</p>
          </div>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px', background: '#fafafa', borderRadius: '8px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              background: '#e8f3ff',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <User style={{ width: '18px', height: '18px', color: '#1677ff' }} />
            </div>
            <div style={{ flex: '1' }}>
              <p style={{ fontSize: '12px', color: '#888888' }}>姓名</p>
              {isEditing ? (
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    marginTop: '4px',
                    background: '#ffffff',
                    border: '1px solid #eeeeee',
                    borderRadius: '8px',
                    fontSize: '14px',
                    color: '#111111',
                    outline: 'none'
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#1677ff';
                    e.currentTarget.style.boxShadow = '0 0 0 3px #e8f3ff';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = '#eeeeee';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                />
              ) : (
                <p style={{ fontSize: '16px', fontWeight: '600', color: '#111111', marginTop: '4px' }}>{name}</p>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px', background: '#fafafa', borderRadius: '8px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              background: '#f6ffed',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Mail style={{ width: '18px', height: '18px', color: '#52c41a' }} />
            </div>
            <div style={{ flex: '1' }}>
              <p style={{ fontSize: '12px', color: '#888888' }}>邮箱</p>
              <p style={{ fontSize: '16px', fontWeight: '600', color: '#111111', marginTop: '4px' }}>{user?.email}</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px', background: '#fafafa', borderRadius: '8px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              background: '#f5f0ff',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Briefcase style={{ width: '18px', height: '18px', color: '#722ed1' }} />
            </div>
            <div style={{ flex: '1' }}>
              <p style={{ fontSize: '12px', color: '#888888' }}>目标行业</p>
              {isEditing ? (
                <select
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    marginTop: '4px',
                    background: '#ffffff',
                    border: '1px solid #eeeeee',
                    borderRadius: '8px',
                    fontSize: '14px',
                    color: '#111111',
                    outline: 'none',
                    cursor: 'pointer'
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#1677ff';
                    e.currentTarget.style.boxShadow = '0 0 0 3px #e8f3ff';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = '#eeeeee';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <option value="">请选择</option>
                  <option value="互联网/科技">互联网/科技</option>
                  <option value="金融/投资">金融/投资</option>
                  <option value="制造/工业">制造/工业</option>
                  <option value="医疗/健康">医疗/健康</option>
                  <option value="教育/培训">教育/培训</option>
                  <option value="零售/消费">零售/消费</option>
                </select>
              ) : (
                <p style={{ fontSize: '16px', fontWeight: '600', color: '#111111', marginTop: '4px' }}>{industry || '未设置'}</p>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px', background: '#fafafa', borderRadius: '8px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              background: '#fffbe6',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Calendar style={{ width: '18px', height: '18px', color: '#faad14' }} />
            </div>
            <div style={{ flex: '1' }}>
              <p style={{ fontSize: '12px', color: '#888888' }}>注册时间</p>
              <p style={{ fontSize: '16px', fontWeight: '600', color: '#111111', marginTop: '4px' }}>
                {user?.created_at ? new Date(user.created_at).toLocaleDateString() : '-'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="card" style={{
        padding: '0',
        overflow: 'hidden',
        animation: 'fadeInUp 0.4s ease 0.4s'
      }}>
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <button
              key={index}
              onClick={() => onNavigate('profile')}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '16px 24px',
                border: 'none',
                background: 'transparent',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                borderBottom: index < menuItems.length - 1 ? '1px solid #f5f5f5' : 'none'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#fafafa';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  background: `${item.color}15`,
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Icon style={{ width: '18px', height: '18px', color: item.color }} />
                </div>
                <span style={{ fontSize: '14px', fontWeight: '500', color: '#444444' }}>{item.label}</span>
              </div>
              <div style={{
                width: '28px',
                height: '28px',
                background: '#f5f5f5',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <ChevronRight style={{ width: '14px', height: '14px', color: '#888888' }} />
              </div>
            </button>
          );
        })}
        
        <button
          onClick={logout}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px 24px',
            border: 'none',
            background: 'transparent',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            borderTop: '1px solid #f5f5f5'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#fff2f0';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent';
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              background: '#fff2f0',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <LogOut style={{ width: '18px', height: '18px', color: '#ff4d4f' }} />
            </div>
            <span style={{ fontSize: '14px', fontWeight: '500', color: '#ff4d4f' }}>退出登录</span>
          </div>
          <div style={{
            width: '28px',
            height: '28px',
            background: '#fff2f0',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <ChevronRight style={{ width: '14px', height: '14px', color: '#ff4d4f' }} />
          </div>
        </button>
      </div>

      <style>{`
        @media (max-width: 768px) {
          div[style*="grid-template-columns: repeat(3, 1fr)"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};
