export type UserRole = 'job_seeker' | 'company' | 'admin';

export type SkillType = 'professional' | 'general' | 'soft';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  industry?: string;
  created_at: string;
}

export interface Token {
  access_token: string;
  token_type: string;
}

export interface AbilityNode {
  id: string;
  user_id: string;
  skill_name: string;
  skill_type: SkillType;
  proficiency: number;
  weight: number;
  transferable: boolean;
  parent_id?: string;
  created_at: string;
  updated_at: string;
}

export interface IndustryTemplate {
  name: string;
  professional_skills: string[];
  general_skills: string[];
  soft_skills: string[];
}

export interface Job {
  id: string;
  company_id: string;
  title: string;
  description: string;
  requirements: {
    skills?: string[];
    [key: string]: unknown;
  };
  location: string;
  salary_min: number;
  salary_max: number;
  education_requirement: string;
  experience_requirement: number;
  industry: string;
  status: 'active' | 'paused' | 'closed';
  created_at: string;
  updated_at: string;
}

export interface JobMatch {
  job_id: string;
  title: string;
  company_name: string;
  location: string;
  salary_min: number;
  salary_max: number;
  industry: string;
  match_score: number;
  highlights: string[];
  gaps: string[];
}

export interface MatchReport {
  job_id: string;
  job_title: string;
  company_name: string;
  match_score: number;
  structured_score: number;
  rule_score: number;
  education_penalty: number;
  highlights: string[];
  gaps: string[];
  suggestions: string[];
  location?: string;
  experience_requirement?: string;
  education_requirement?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  code: number;
  message: string;
  data: T;
  pagination?: {
    page: number;
    page_size: number;
    total: number;
    pages: number;
  };
}