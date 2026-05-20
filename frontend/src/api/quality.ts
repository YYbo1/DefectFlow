import client from './client';

export interface QualityMetrics {
  totalTickets: number;
  resolvedTickets: number;
  avgResolveTime: number;
  recurrenceRate: number;
  slaAchievementRate: number;
  defectDensity: number;
  trendData: {
    date: string;
    newTickets: number;
    resolvedTickets: number;
  }[];
  departmentRanking: {
    departmentName: string;
    score: number;
    resolveRate: number;
  }[];
  degradationAlerts: {
    metric: string;
    current: number;
    threshold: number;
    trend: string;
  }[];
}

export function getQualityDashboard(params?: { startDate?: string; endDate?: string; departmentId?: number }) {
  return client.get<any, QualityMetrics>('/quality/dashboard', { params });
}

export function getQualityTrend(params?: { period?: string; departmentId?: number }) {
  return client.get('/quality/trend', { params });
}

export function getDegradationAlerts() {
  return client.get('/quality/degradation-alerts');
}
