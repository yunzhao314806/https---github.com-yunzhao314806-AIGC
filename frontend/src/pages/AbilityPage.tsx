import { useState, useEffect } from 'react';
import { ChevronDown, RefreshCw, Building2, Zap } from 'lucide-react';
import { abilityService } from '../services/ability';
import { useAuth } from '../hooks/useAuth';
import { AbilityNode, IndustryTemplate, SkillType } from '../types';

interface AbilityPageProps {
  onNavigate?: (page: string) => void;
}

export const AbilityPage = ({ }: AbilityPageProps) => {
  const { user } = useAuth();
  const [abilities, setAbilities] = useState<AbilityNode[]>([]);
  const [templates, setTemplates] = useState<IndustryTemplate[]>([]);
  const [selectedIndustry, setSelectedIndustry] = useState('');
  const [loading, setLoading] = useState(true);
  const [expandedType, setExpandedType] = useState<SkillType | null>('professional');

  useEffect(() => {
    if (user) {
      fetchAbilities();
      fetchTemplates();
    }
  }, [user]);

  const fetchAbilities = async () => {
    try {
      setLoading(true);
      const data = await abilityService.getAbilityGraph(user!.id);
      setAbilities(data);
    } catch (err) {
      console.error('Failed to fetch abilities:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchTemplates = async () => {
    try {
      const data = await abilityService.getIndustryTemplates();
      setTemplates(data);
    } catch (err) {
      console.error('Failed to fetch templates:', err);
    }
  };

  const handleProficiencyChange = async (nodeId: string, value: number) => {
    try {
      await abilityService.updateAbilityNode(user!.id, nodeId, { proficiency: value });
      await fetchAbilities();
    } catch (err) {
      console.error('Failed to update proficiency:', err);
    }
  };

  const handleIndustryChange = async (industry: string) => {
    try {
      setSelectedIndustry(industry);
      await abilityService.switchIndustryTemplate(user!.id, industry);
      await fetchAbilities();
    } catch (err) {
      console.error('Failed to switch industry:', err);
    }
  };

  const getSkillTypeLabel = (type: SkillType) => {
    switch (type) {
      case 'professional': return '专业技能';
      case 'general': return '通用能力';
      case 'soft': return '软性素质';
    }
  };

  const getSkillTypeColor = (type: SkillType) => {
    switch (type) {
      case 'professional': return '#1677ff';
      case 'general': return '#52c41a';
      case 'soft': return '#722ed1';
    }
  };

  const getProficiencyLabel = (value: number) => {
    if (value >= 80) return '精通';
    if (value >= 60) return '熟练';
    if (value >= 40) return '掌握';
    return '入门';
  };

  const groupedAbilities = abilities.reduce((acc, ability) => {
    if (!acc[ability.skill_type]) {
      acc[ability.skill_type] = [];
    }
    acc[ability.skill_type].push(ability);
    return acc;
  }, {} as Record<SkillType, AbilityNode[]>);

  const totalSkills = abilities.length;
  const avgProficiency = abilities.length > 0 
    ? Math.round(abilities.reduce((sum, a) => sum + a.proficiency, 0) / abilities.length)
    : 0;

  return (
    <div className="page-transition" style={{ paddingBottom: '80px' }}>
      <div style={{ marginBottom: '24px', animation: 'fadeIn 0.3s ease' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '700', color: '#111111', marginBottom: '8px' }}>能力图谱</h1>
        <p style={{ fontSize: '14px', color: '#888888' }}>管理和展示您的专业技能与能力</p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '16px',
        marginBottom: '24px'
      }}>
        <div className="card" style={{
          padding: '20px',
          animation: 'fadeInUp 0.4s ease'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              background: 'linear-gradient(135deg, #1677ff, #4096ff)',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Zap style={{ width: '18px', height: '18px', color: '#ffffff' }} />
            </div>
            <div>
              <p style={{ fontSize: '12px', color: '#888888' }}>能力项数</p>
              <p style={{ fontSize: '24px', fontWeight: '700', color: '#111111' }}>{totalSkills}</p>
            </div>
          </div>
        </div>
        
        <div className="card" style={{
          padding: '20px',
          animation: 'fadeInUp 0.4s ease 0.1s'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              background: 'linear-gradient(135deg, #52c41a, #73d13d)',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Building2 style={{ width: '18px', height: '18px', color: '#ffffff' }} />
            </div>
            <div>
              <p style={{ fontSize: '12px', color: '#888888' }}>当前行业</p>
              <p style={{ fontSize: '24px', fontWeight: '700', color: '#111111' }}>{selectedIndustry || '-'}</p>
            </div>
          </div>
        </div>
        
        <div className="card" style={{
          padding: '20px',
          animation: 'fadeInUp 0.4s ease 0.2s'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              background: 'linear-gradient(135deg, #722ed1, #9254de)',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Zap style={{ width: '18px', height: '18px', color: '#ffffff' }} />
            </div>
            <div>
              <p style={{ fontSize: '12px', color: '#888888' }}>平均熟练度</p>
              <p style={{ fontSize: '24px', fontWeight: '700', color: '#111111' }}>{avgProficiency}%</p>
            </div>
          </div>
          <div style={{ width: '100%', height: '6px', background: '#f5f5f5', borderRadius: '3px', overflow: 'hidden' }}>
            <div 
              style={{
                height: '100%',
                background: 'linear-gradient(90deg, #1677ff, #722ed1)',
                borderRadius: '3px',
                transition: 'width 0.5s ease',
                width: `${avgProficiency}%`
              }}
            />
          </div>
        </div>
      </div>

      <div className="card" style={{ padding: '24px', marginBottom: '24px', animation: 'fadeInUp 0.4s ease 0.3s' }}>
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
              <Building2 style={{ width: '18px', height: '18px', color: '#1677ff' }} />
            </div>
            <div>
              <h2 style={{ fontSize: '16px', fontWeight: '600', color: '#111111' }}>行业模板</h2>
              <p style={{ fontSize: '12px', color: '#888888' }}>选择适合您的行业领域</p>
            </div>
          </div>
          <button
            onClick={fetchTemplates}
            style={{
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
            }}
          >
            <RefreshCw style={{ width: '18px', height: '18px' }} />
          </button>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
          {templates.map((template) => (
            <button
              key={template.name}
              onClick={() => handleIndustryChange(template.name)}
              style={{
                padding: '10px 20px',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '500',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                background: selectedIndustry === template.name 
                  ? 'linear-gradient(135deg, #1677ff, #4096ff)' 
                  : '#f5f5f5',
                color: selectedIndustry === template.name ? '#ffffff' : '#888888'
              }}
              onMouseEnter={(e) => {
                if (selectedIndustry !== template.name) {
                  e.currentTarget.style.background = '#e8f3ff';
                  e.currentTarget.style.color = '#1677ff';
                }
              }}
              onMouseLeave={(e) => {
                if (selectedIndustry !== template.name) {
                  e.currentTarget.style.background = '#f5f5f5';
                  e.currentTarget.style.color = '#888888';
                }
              }}
            >
              {template.name}
            </button>
          ))}
        </div>
      </div>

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
      ) : (
        Object.entries(groupedAbilities).map(([type, items], groupIndex) => {
          const skillType = type as SkillType;
          const color = getSkillTypeColor(skillType);
          return (
            <div 
              key={type} 
              className="card"
              style={{
                padding: '0',
                marginBottom: '16px',
                animation: `fadeInUp 0.4s ease ${groupIndex * 0.1 + 0.4}s`
              }}
            >
              <button
                onClick={() => setExpandedType(expandedType === skillType ? null : skillType)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '20px 24px',
                  border: 'none',
                  background: 'transparent',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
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
                    width: '36px',
                    height: '36px',
                    background: `${color}15`,
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Zap style={{ width: '16px', height: '16px', color }} />
                  </div>
                  <div>
                    <span style={{
                      padding: '4px 12px',
                      borderRadius: '20px',
                      fontSize: '14px',
                      fontWeight: '600',
                      background: `${color}15`,
                      color
                    }}>
                      {getSkillTypeLabel(skillType)}
                    </span>
                    <span style={{ marginLeft: '12px', fontSize: '14px', color: '#888888' }}>{items.length}项技能</span>
                  </div>
                </div>
                <div style={{
                  width: '28px',
                  height: '28px',
                  background: '#f5f5f5',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'transform 0.3s ease',
                  transform: expandedType === skillType ? 'rotate(180deg)' : 'rotate(0deg)'
                }}>
                  <ChevronDown style={{ width: '14px', height: '14px', color: '#888888' }} />
                </div>
              </button>

              {expandedType === skillType && (
                <div style={{ padding: '0 24px 24px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {items.map((ability, abilityIndex) => (
                      <div 
                        key={ability.id} 
                        style={{
                          padding: '16px',
                          background: '#fafafa',
                          borderRadius: '8px',
                          animation: `fadeIn 0.3s ease ${abilityIndex * 0.05}s`
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ fontSize: '14px', fontWeight: '600', color: '#111111' }}>{ability.skill_name}</span>
                            {ability.transferable && (
                              <span style={{
                                padding: '2px 8px',
                                background: '#f6ffed',
                                color: '#52c41a',
                                fontSize: '12px',
                                fontWeight: '500',
                                borderRadius: '4px'
                              }}>
                                可迁移
                              </span>
                            )}
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ fontSize: '14px', color: '#888888' }}>{getProficiencyLabel(ability.proficiency)}</span>
                            <span style={{ fontSize: '18px', fontWeight: '700', color }}>{ability.proficiency}%</span>
                          </div>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={ability.proficiency}
                          onChange={(e) => handleProficiencyChange(ability.id, Number(e.target.value))}
                          style={{
                            width: '100%',
                            height: '6px',
                            appearance: 'none',
                            background: '#e8e8e8',
                            borderRadius: '3px',
                            cursor: 'pointer'
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })
      )}

      {abilities.length === 0 && !loading && (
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
            <Zap style={{ width: '32px', height: '32px', color: '#cccccc' }} />
          </div>
          <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111111', marginBottom: '8px' }}>暂无能力数据</h3>
          <p style={{ fontSize: '14px', color: '#888888' }}>请选择一个行业模板开始构建您的能力图谱</p>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          div[style*="grid-template-columns: repeat(3, 1fr)"] {
            grid-template-columns: 1fr !important;
          }
        }
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: linear-gradient(135deg, #1677ff, #4096ff);
          cursor: pointer;
          border: 3px solid white;
          box-shadow: 0 2px 8px rgba(22, 119, 255, 0.3);
        }
        input[type="range"]::-moz-range-thumb {
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: linear-gradient(135deg, #1677ff, #4096ff);
          cursor: pointer;
          border: 3px solid white;
          box-shadow: 0 2px 8px rgba(22, 119, 255, 0.3);
        }
      `}</style>
    </div>
  );
};
