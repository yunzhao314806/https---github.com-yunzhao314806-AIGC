import api from './api';
import { Job, JobMatch, MatchReport } from '../types';

export interface JobSearchParams {
  keyword?: string;
  location?: string;
  industry?: string;
}

export interface CreateJobData {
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
}

export const jobService = {
  getJobs: async (params?: JobSearchParams): Promise<Job[]> => {
    const response = await api.get<Job[]>('/jobs', { params });
    return response.data;
  },

  getJob: async (jobId: string): Promise<Job> => {
    const response = await api.get<Job>(`/jobs/${jobId}`);
    return response.data;
  },

  createJob: async (data: CreateJobData): Promise<Job> => {
    const response = await api.post<Job>('/jobs', data);
    return response.data;
  },

  getRecommendedJobs: async (): Promise<JobMatch[]> => {
    const response = await api.get<JobMatch[]>('/job-matches/recommend');
    return response.data;
  },

  searchJobs: async (params?: JobSearchParams): Promise<JobMatch[]> => {
    const response = await api.get<JobMatch[]>('/job-matches/search', { params });
    return response.data;
  },

  getMatchReport: async (jobId: string): Promise<MatchReport> => {
    const response = await api.get<MatchReport>(`/job-matches/${jobId}/report`);
    return response.data;
  },
};