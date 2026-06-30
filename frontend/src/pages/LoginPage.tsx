import { useState } from 'react';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

interface LoginPageProps {
  onNavigate: (page: string) => void;
}

export const LoginPage = ({ onNavigate }: LoginPageProps) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login, register } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        await login(email, password);
      } else {
        await register(email, password, name);
      }
      onNavigate('home');
    } catch (err: any) {
      const errorMsg = err.response?.data?.detail || err.message || '操作失败，请重试';
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#f5f9ff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px'
    }}>
      <div style={{
        width: '420px',
        background: '#ffffff',
        borderRadius: '12px',
        boxShadow: '0 2px 16px rgba(22, 119, 255, 0.08)',
        padding: '36px',
        animation: 'fadeInUp 0.4s ease'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h1 style={{
            fontSize: '28px',
            fontWeight: '700',
            color: '#111111',
            marginBottom: '12px'
          }}>人才智能匹配</h1>
          <p style={{
            fontSize: '14px',
            color: '#888888'
          }}>AI驱动的精准岗位匹配平台</p>
        </div>

        <div style={{ display: 'flex', marginBottom: '24px' }}>
          <button
            onClick={() => { setIsLogin(true); setError(''); }}
            style={{
              flex: '1',
              height: '36px',
              fontSize: '14px',
              fontWeight: '600',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              background: isLogin ? 'linear-gradient(135deg, #1677ff, #4096ff)' : 'transparent',
              color: isLogin ? '#ffffff' : '#888888'
            }}
          >
            登录
          </button>
          <button
            onClick={() => { setIsLogin(false); setError(''); }}
            style={{
              flex: '1',
              height: '36px',
              fontSize: '14px',
              fontWeight: '500',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              background: !isLogin ? 'linear-gradient(135deg, #1677ff, #4096ff)' : 'transparent',
              color: !isLogin ? '#ffffff' : '#1677ff'
            }}
          >
            注册
          </button>
        </div>

        {error && (
          <div style={{
            padding: '12px 16px',
            background: '#fff2f0',
            border: '1px solid #ffccc7',
            borderRadius: '8px',
            marginBottom: '20px',
            color: '#ff4d4f',
            fontSize: '14px'
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div style={{ marginBottom: '20px' }}>
              <label style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '500',
                color: '#444444',
                marginBottom: '8px'
              }}>姓名</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="请输入姓名"
                required
                style={{
                  width: '100%',
                  height: '42px',
                  padding: '0 12px',
                  border: '1px solid #eeeeee',
                  borderRadius: '8px',
                  fontSize: '14px',
                  color: '#444444',
                  background: '#ffffff',
                  transition: 'all 0.2s ease'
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
            </div>
          )}

          <div style={{ marginBottom: '20px' }}>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '500',
              color: '#444444',
              marginBottom: '8px'
            }}>邮箱</label>
            <div style={{ position: 'relative' }}>
              <Mail style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '16px',
                height: '16px',
                color: '#888888'
              }} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="请输入邮箱"
                required
                style={{
                  width: '100%',
                  height: '42px',
                  padding: '0 12px 0 40px',
                  border: '1px solid #eeeeee',
                  borderRadius: '8px',
                  fontSize: '14px',
                  color: '#444444',
                  background: '#ffffff',
                  transition: 'all 0.2s ease'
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
            </div>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '500',
              color: '#444444',
              marginBottom: '8px'
            }}>密码</label>
            <div style={{ position: 'relative' }}>
              <Lock style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '16px',
                height: '16px',
                color: '#888888'
              }} />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="请输入密码"
                required
                style={{
                  width: '100%',
                  height: '42px',
                  padding: '0 40px 0 40px',
                  border: '1px solid #eeeeee',
                  borderRadius: '8px',
                  fontSize: '14px',
                  color: '#444444',
                  background: '#ffffff',
                  transition: 'all 0.2s ease'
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
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  border: 'none',
                  background: 'transparent',
                  cursor: 'pointer',
                  padding: '4px'
                }}
              >
                {showPassword ? (
                  <EyeOff style={{ width: '16px', height: '16px', color: '#888888' }} />
                ) : (
                  <Eye style={{ width: '16px', height: '16px', color: '#888888' }} />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary"
            style={{
              width: '100%',
              height: '44px',
              background: 'linear-gradient(135deg, #1677ff, #4096ff)',
              color: '#ffffff',
              fontSize: '14px',
              fontWeight: '600',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              opacity: loading ? '0.6' : '1',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            onMouseEnter={(e) => {
              if (!loading) {
                e.currentTarget.style.transform = 'scale(1.02)';
                e.currentTarget.style.background = 'linear-gradient(135deg, #0d66e6, #2d84f0)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(22, 119, 255, 0.3)';
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.background = 'linear-gradient(135deg, #1677ff, #4096ff)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            {loading ? (
              <div style={{
                width: '16px',
                height: '16px',
                border: '2px solid #ffffff',
                borderTopColor: 'transparent',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite'
              }} />
            ) : (
              isLogin ? '登录' : '注册'
            )}
          </button>
        </form>

        <p style={{
          textAlign: 'center',
          fontSize: '12px',
          color: '#888888',
          marginTop: '20px'
        }}>
          登录即表示同意我们的
          <a href="#" style={{ color: '#1677ff', margin: '0 4px' }}>服务条款</a>
          和
          <a href="#" style={{ color: '#1677ff', margin: '0 4px' }}>隐私政策</a>
        </p>
      </div>
    </div>
  );
};
