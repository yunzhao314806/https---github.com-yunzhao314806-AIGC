import { useState, useEffect } from 'react';
import { Plus, ChevronDown, ChevronUp, RefreshCw, Industry } from 'lucide-react';
import { abilityService } from '../services/ability';
import { useAuth } from '../hooks/useAuth';
import { AbilityNode, IndustryTemplate, SkillType } from '../types';

interface AbilityPageProps {
  onNavigate: (page: string) => void;
}

export const AbilityPage = ({ onNavigate }: AbilityPageProps) => {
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
      case 'professional': return 'text-blue-600 bg-blue-50';
      case 'general': return 'text-green-600 bg-green-50';
      case 'soft': return 'text-purple-600 bg-purple-50';
    }
  };

  const getProficiencyColor = (value: number) => {
    if (value >= 80) return 'bg-green-500';
    if (value >= 60) return 'bg-yellow-500';
    if (value >= 40) return 'bg-orange-500';
    return 'bg-red-500';
  };

  const groupedAbilities = abilities.reduce((acc, ability) => {
    if (!acc[ability.skill_type]) {
      acc[ability.skill_type] = [];
    }
    acc[ability.skill_type].push(ability);
    return acc;
  }, {} as Record<SkillType, AbilityNode[]>);

  return (
    <div className="pb-20">
      <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-800">能力图谱</h2>
          <button
            onClick={fetchAbilities}
            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <RefreshCw className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center gap-2 mb-4">
          <Industry className="w-5 h-5 text-gray-500" />
          <span className="text-sm font-medium text-gray-600">行业模板:</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {templates.map((template) => (
            <button
              key={template.name}
              onClick={() => handleIndustryChange(template.name)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedIndustry === template.name
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {template.name}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        Object.entries(groupedAbilities).map(([type, items]) => {
          const skillType = type as SkillType;
          return (
            <div key={type} className="bg-white rounded-2xl shadow-sm mb-4 overflow-hidden">
              <button
                onClick={() => setExpandedType(expandedType === skillType ? null : skillType)}
                className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getSkillTypeColor(skillType)}`}>
                    {getSkillTypeLabel(skillType)}
                  </span>
                  <span className="text-sm text-gray-500">{items.length}项技能</span>
                </div>
                {expandedType === skillType ? (
                  <ChevronUp className="w-5 h-5 text-gray-400" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                )}
              </button>

              {expandedType === skillType && (
                <div className="px-4 pb-4 space-y-4">
                  {items.map((ability) => (
                    <div key={ability.id} className="border border-gray-100 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-medium text-gray-800">{ability.skill_name}</span>
                        <span className="text-sm font-bold text-gray-700">{ability.proficiency}%</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={ability.proficiency}
                        onChange={(e) => handleProficiencyChange(ability.id, Number(e.target.value))}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                        style={{
                          background: `linear-gradient(to right, ${getProficiencyColor(ability.proficiency)} 0%, ${getProficiencyColor(ability.proficiency)} ${ability.proficiency}%, #e5e7eb ${ability.proficiency}%, #e5e7eb 100%)`,
                        }}
                      />
                      <div className="flex justify-between text-xs text-gray-400 mt-1">
                        <span>0%</span>
                        <span>50%</span>
                        <span>100%</span>
                      </div>
                      {ability.transferable && (
                        <span className="mt-2 inline-block text-xs px-2 py-1 bg-teal-50 text-teal-600 rounded">
                          可迁移能力
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })
      )}

      {abilities.length === 0 && !loading && (
        <div className="text-center py-12">
          <Plus className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">暂无能力数据</p>
          <p className="text-sm text-gray-400 mt-2">请选择一个行业模板开始</p>
        </div>
      )}
    </div>
  );
};