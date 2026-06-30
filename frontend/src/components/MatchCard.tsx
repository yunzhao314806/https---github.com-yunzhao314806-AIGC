import { MapPin, Briefcase, Star, ArrowRight } from 'lucide-react';
import { JobMatch } from '../types';

interface MatchCardProps {
  match: JobMatch;
  onClick: () => void;
}

export const MatchCard = ({ match, onClick }: MatchCardProps) => {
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

  return (
    <div
      onClick={onClick}
      className="card"
      style={{
        padding: '20px',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        position: 'relative',
        overflow: 'hidden',
        marginBottom: '16px'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 4px 24px rgba(22, 119, 255, 0.15)';
        e.currentTarget.style.transform = 'translateY(-4px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0 2px 16px rgba(22, 119, 255, 0.08)';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      <div style={{
        position: 'absolute',
        inset: '0',
        background: 'linear-gradient(135deg, rgba(22, 119, 255, 0.05), transparent)',
        opacity: '0',
        transition: 'opacity 0.3s ease'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.opacity = '1';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.opacity = '0';
      }} />

      <div style={{ position: 'relative' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div style={{ flex: '1' }}>
            <h3 style={{
              fontSize: '16px',
              fontWeight: '600',
              color: '#111111',
              marginBottom: '4px',
              transition: 'color 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#1677ff';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#111111';
            }}>
              {match.title}
            </h3>
            <p style={{ fontSize: '14px', color: '#888888' }}>{match.company_name || '未知公司'}</p>
          </div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '6px 14px',
            borderRadius: '20px',
            background: getScoreBgColor(match.match_score),
            transition: 'transform 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.05)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
          }}>
            <Star style={{ width: '14px', height: '14px', color: getScoreColor(match.match_score), fill: getScoreColor(match.match_score) }} />
            <span style={{ fontSize: '14px', fontWeight: '600', color: getScoreColor(match.match_score) }}>{match.match_score}%</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              background: '#f5f5f5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <MapPin style={{ width: '12px', height: '12px', color: '#888888' }} />
            </div>
            <span style={{ fontSize: '14px', color: '#444444' }}>{match.location}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              background: '#f5f5f5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Briefcase style={{ width: '12px', height: '12px', color: '#888888' }} />
            </div>
            <span style={{ fontSize: '14px', color: '#444444' }}>{match.industry}</span>
          </div>
          <span style={{ fontSize: '14px', fontWeight: '600', color: '#111111' }}>
            {match.salary_min}k-{match.salary_max}k
          </span>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
          {match.highlights.slice(0, 3).map((highlight, index) => (
            <span
              key={index}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '4px 10px',
                background: '#f6ffed',
                color: '#52c41a',
                fontSize: '12px',
                fontWeight: '500',
                borderRadius: '20px',
                border: '1px solid #b7eb8f'
              }}
            >
              <svg style={{ width: '12px', height: '12px', marginRight: '4px' }} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              {highlight}
            </span>
          ))}
        </div>

        {match.gaps.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {match.gaps.slice(0, 2).map((gap, index) => (
              <span
                key={index}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '4px 10px',
                  background: '#fffbe6',
                  color: '#faad14',
                  fontSize: '12px',
                  fontWeight: '500',
                  borderRadius: '20px',
                  border: '1px solid #ffe58f'
                }}
              >
                <svg style={{ width: '12px', height: '12px', marginRight: '4px' }} fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                {gap}
              </span>
            ))}
          </div>
        )}

        <div style={{
          marginTop: '16px',
          paddingTop: '16px',
          borderTop: '1px solid #f5f5f5',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <span style={{ fontSize: '12px', color: '#888888' }}>点击查看详情</span>
          <ArrowRight style={{
            width: '16px',
            height: '16px',
            color: '#888888',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = '#1677ff';
            e.currentTarget.style.transform = 'translateX(4px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = '#888888';
            e.currentTarget.style.transform = 'translateX(0)';
          }} />
        </div>
      </div>
    </div>
  );
};