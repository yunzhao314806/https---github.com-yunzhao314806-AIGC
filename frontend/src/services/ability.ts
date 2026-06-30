import api from './api';
import { AbilityNode, IndustryTemplate } from '../types';

export interface CreateAbilityNodeData {
  skill_name: string;
  skill_type: 'professional' | 'general' | 'soft';
  proficiency: number;
  weight: number;
  transferable: boolean;
  parent_id?: string;
}

export interface UpdateAbilityNodeData {
  proficiency?: number;
  weight?: number;
  transferable?: boolean;
}

export const abilityService = {
  getAbilityGraph: async (userId: string): Promise<AbilityNode[]> => {
    const response = await api.get<AbilityNode[]>(`/ability-graph/${userId}`);
    return response.data;
  },

  createAbilityNode: async (userId: string, data: CreateAbilityNodeData): Promise<AbilityNode> => {
    const response = await api.post<AbilityNode>(`/ability-graph/${userId}`, data);
    return response.data;
  },

  updateAbilityNode: async (userId: string, nodeId: string, data: UpdateAbilityNodeData): Promise<AbilityNode> => {
    const response = await api.patch<AbilityNode>(`/ability-graph/${userId}/${nodeId}`, data);
    return response.data;
  },

  deleteAbilityNode: async (userId: string, nodeId: string): Promise<void> => {
    await api.delete(`/ability-graph/${userId}/${nodeId}`);
  },

  getIndustryTemplates: async (): Promise<IndustryTemplate[]> => {
    const response = await api.get<IndustryTemplate[]>('/ability-graph/industry-templates');
    return response.data;
  },

  switchIndustryTemplate: async (userId: string, industry: string): Promise<void> => {
    await api.put(`/ability-graph/${userId}/industry?industry=${encodeURIComponent(industry)}`);
  },
};