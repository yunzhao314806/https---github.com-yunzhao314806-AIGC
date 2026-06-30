import { ReactNode } from 'react';
import { Home, Users, BarChart3, User, LogOut, MessageSquare, ChevronDown } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

interface LayoutProps {
  children: ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const Layout = ({ children, activeTab, onTabChange }: LayoutProps) => {
  const { user, logout } = useAuth();

  const navItems = [
    { id: 'home', label: '首页', icon: Home },
    { id: 'ability', label: '能力图谱', icon: BarChart3 },
    { id: 'profile', label: '个人中心', icon: User },
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: '#f5f9ff',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <header style={{
        background: '#ffffff',
        borderBottom: '1px solid #eeeeee',
        position: 'sticky',
        top: '0',
        zIndex: '50'
      }}>
        <div style={{
          maxWidth: '1000px',
          margin: '0 auto',
          padding: '16px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '36px',
              height: '36px',
              background: 'linear-gradient(135deg, #1677ff, #4096ff)',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Users style={{ width: '18px', height: '18px', color: '#ffffff' }} />
            </div>
            <div>
              <span style={{ fontSize: '16px', fontWeight: '700', color: '#111111' }}>人才智能匹配</span>
            </div>
          </div>
          
          <nav style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '10px 20px',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: '500',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    background: isActive ? 'linear-gradient(135deg, #1677ff, #4096ff)' : 'transparent',
                    color: isActive ? '#ffffff' : '#444444'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = '#f0f5ff';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'transparent';
                    }
                  }}
                >
                  <Icon style={{ width: '16px', height: '16px' }} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button style={{
              position: 'relative',
              padding: '10px',
              color: '#888888',
              border: 'none',
              background: 'transparent',
              cursor: 'pointer',
              borderRadius: '8px',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#f5f5f5';
              e.currentTarget.style.color = '#444444';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = '#888888';
            }}>
              <MessageSquare style={{ width: '18px', height: '18px' }} />
              <span style={{
                position: 'absolute',
                top: '4px',
                right: '4px',
                width: '8px',
                height: '8px',
                background: '#ff4d4f',
                borderRadius: '50%'
              }} />
            </button>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', paddingLeft: '16px', borderLeft: '1px solid #eeeeee' }}>
              <div style={{
                width: '32px',
                height: '32px',
                background: '#e8f3ff',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <User style={{ width: '16px', height: '16px', color: '#1677ff' }} />
              </div>
              <div>
                <p style={{ fontSize: '14px', fontWeight: '600', color: '#111111' }}>{user?.name}</p>
                <p style={{ fontSize: '12px', color: '#888888' }}>{user?.email?.split('@')[0]}</p>
              </div>
              <ChevronDown style={{ width: '14px', height: '14px', color: '#888888' }} />
            </div>
            
            <button
              onClick={logout}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 16px',
                fontSize: '14px',
                fontWeight: '500',
                color: '#ff4d4f',
                border: 'none',
                background: 'transparent',
                cursor: 'pointer',
                borderRadius: '8px',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#fff2f0';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
              }}
            >
              <LogOut style={{ width: '16px', height: '16px' }} />
              退出
            </button>
          </div>
        </div>
      </header>

      <main style={{
        flex: '1',
        maxWidth: '1000px',
        margin: '0 auto',
        width: '100%',
        padding: '24px'
      }}>
        {children}
      </main>

      <nav style={{
        display: 'none',
        background: '#ffffff',
        borderTop: '1px solid #eeeeee',
        position: 'fixed',
        bottom: '0',
        left: '0',
        right: '0'
      }}>
        <div style={{ display: 'flex', justifyContent: 'around', padding: '16px 0' }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '4px',
                  padding: '8px 24px',
                  borderRadius: '8px',
                  border: 'none',
                  background: 'transparent',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  color: isActive ? '#1677ff' : '#888888'
                }}
              >
                <Icon style={{ width: '20px', height: '20px' }} />
                <span style={{ fontSize: '12px', fontWeight: '500' }}>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <style>{`
        @media (max-width: 768px) {
          header nav {
            display: none;
          }
          header > div > div:last-child {
            display: none;
          }
          nav[style*="display: none"] {
            display: block !important;
          }
          main {
            padding-bottom: 80px !important;
          }
        }
      `}</style>
    </div>
  );
};
