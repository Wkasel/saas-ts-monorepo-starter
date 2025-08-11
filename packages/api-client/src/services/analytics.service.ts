/**
 * Analytics Service
 *
 * Provides analytics and reporting functionality.
 */

import type { SupabaseClient } from '@supabase/supabase-js';
import { OrganizationsRepository } from '../repositories/organizations.repository.js';
import { ProjectsRepository } from '../repositories/projects.repository.js';
import type { OrganizationMetrics } from '../schemas/core/organization.schema.js';
import type { ProjectMetrics } from '../schemas/core/project.schema.js';

export interface DashboardMetrics {
  organization: OrganizationMetrics;
  projects: ProjectMetrics;
  recentActivity: Array<{
    date: string;
    count: number;
  }>;
  growth: {
    users: number;
    projects: number;
    period: 'day' | 'week' | 'month';
  };
}

export class AnalyticsService {
  private projectsRepo: ProjectsRepository;
  private orgsRepo: OrganizationsRepository;

  constructor(private client: SupabaseClient) {
    this.projectsRepo = new ProjectsRepository(client);
    this.orgsRepo = new OrganizationsRepository(client);
  }

  /**
   * Get dashboard metrics for an organization
   */
  async getDashboardMetrics(organizationId: string): Promise<DashboardMetrics> {
    // Get organization metrics
    const orgMetrics = await this.orgsRepo.getMetrics(organizationId);

    // Get project metrics
    const projectMetrics = await this.projectsRepo.getMetrics(organizationId);

    // Get recent activity (last 7 days)
    const recentActivity = await this.getRecentActivity(organizationId, 7);

    // Calculate growth
    const growth = await this.calculateGrowth(organizationId, 'week');

    return {
      organization: orgMetrics,
      projects: projectMetrics,
      recentActivity,
      growth,
    };
  }

  /**
   * Get recent activity data
   */
  private async getRecentActivity(
    organizationId: string,
    days: number,
  ): Promise<Array<{ date: string; count: number }>> {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const { data, error } = await this.client
      .from('activities')
      .select('created_at')
      .eq('organization_id', organizationId)
      .gte('created_at', startDate.toISOString())
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Failed to get recent activity:', error);
      return [];
    }

    // Group by date
    const activityByDate = (data || []).reduce(
      (acc, activity) => {
        if (!activity.created_at) return acc;
        const date = new Date(activity.created_at).toISOString().split('T')[0];
        if (!date) return acc;
        acc[date] = (acc[date] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>,
    );

    // Fill in missing dates
    const result: Array<{ date: string; count: number }> = [];
    for (let i = 0; i < days; i++) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      if (dateStr) {
        result.unshift({
          date: dateStr,
          count: activityByDate[dateStr] || 0,
        });
      }
    }

    return result;
  }

  /**
   * Calculate growth metrics
   */
  private async calculateGrowth(
    organizationId: string,
    period: 'day' | 'week' | 'month',
  ): Promise<DashboardMetrics['growth']> {
    const periodDays = {
      day: 1,
      week: 7,
      month: 30,
    };

    const daysAgo = periodDays[period];
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - daysAgo);

    // Get new users count
    const { count: newUsers, error: userError } = await this.client
      .from('users')
      .select('*', { count: 'exact', head: true })
      .eq('organization_id', organizationId)
      .gte('created_at', startDate.toISOString());

    if (userError) {
      console.error('Failed to get new users count:', userError);
    }

    // Get new projects count
    const { count: newProjects, error: projectError } = await this.client
      .from('projects')
      .select('*', { count: 'exact', head: true })
      .eq('organization_id', organizationId)
      .gte('created_at', startDate.toISOString());

    if (projectError) {
      console.error('Failed to get new projects count:', projectError);
    }

    return {
      users: newUsers || 0,
      projects: newProjects || 0,
      period,
    };
  }

  /**
   * Get project completion trends
   */
  async getProjectCompletionTrends(
    organizationId: string,
    days = 30,
  ): Promise<Array<{ date: string; completed: number; started: number }>> {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    // Get completed projects
    const { data: completed, error: completedError } = await this.client
      .from('projects')
      .select('completed_at')
      .eq('organization_id', organizationId)
      .not('completed_at', 'is', null)
      .gte('completed_at', startDate.toISOString());

    if (completedError) {
      console.error('Failed to get completed projects:', completedError);
    }

    // Get started projects
    const { data: started, error: startedError } = await this.client
      .from('projects')
      .select('started_at')
      .eq('organization_id', organizationId)
      .not('started_at', 'is', null)
      .gte('started_at', startDate.toISOString());

    if (startedError) {
      console.error('Failed to get started projects:', startedError);
    }

    // Group by date
    const result: Record<string, { completed: number; started: number }> = {};

    for (const project of completed || []) {
      if (!project.completed_at) continue;
      const date = new Date(project.completed_at).toISOString().split('T')[0];
      if (!date) continue;
      if (!result[date]) result[date] = { completed: 0, started: 0 };
      result[date].completed++;
    }

    for (const project of started || []) {
      if (!project.started_at) continue;
      const date = new Date(project.started_at).toISOString().split('T')[0];
      if (!date) continue;
      if (!result[date]) result[date] = { completed: 0, started: 0 };
      result[date].started++;
    }

    // Convert to array and fill missing dates
    const trends: Array<{ date: string; completed: number; started: number }> =
      [];
    for (let i = 0; i < days; i++) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      if (!dateStr) continue;
      trends.unshift({
        date: dateStr,
        completed: result[dateStr]?.completed || 0,
        started: result[dateStr]?.started || 0,
      });
    }

    return trends;
  }

  /**
   * Export analytics data
   */
  async exportAnalytics(
    organizationId: string,
    format: 'json' | 'csv' = 'json',
  ): Promise<string | object> {
    const metrics = await this.getDashboardMetrics(organizationId);

    if (format === 'json') {
      return metrics;
    }

    // Convert to CSV
    const rows: string[] = ['Metric,Value'];

    // Organization metrics
    rows.push(`Total Users,${metrics.organization.user_count}`);
    rows.push(`Total Projects,${metrics.organization.project_count}`);
    rows.push(`Storage Used (GB),${metrics.organization.storage_used_gb}`);
    rows.push(
      `API Calls This Month,${metrics.organization.api_calls_this_month}`,
    );

    // Project metrics
    rows.push(`Active Projects,${metrics.projects.active_projects}`);
    rows.push(`Completed Projects,${metrics.projects.completed_projects}`);

    // Growth
    rows.push(`New Users (${metrics.growth.period}),${metrics.growth.users}`);
    rows.push(
      `New Projects (${metrics.growth.period}),${metrics.growth.projects}`,
    );

    return rows.join('\n');
  }
}
