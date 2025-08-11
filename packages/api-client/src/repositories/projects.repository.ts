/**
 * Projects Repository
 *
 * Handles all project-related database operations with validation.
 */

import type { SupabaseClient } from '@supabase/supabase-js';
import {
  type Project,
  type ProjectCreate,
  ProjectCreateSchema,
  type ProjectFilters,
  ProjectFiltersSchema,
  type ProjectMetrics,
  type ProjectUpdate,
  ProjectUpdateSchema,
} from '../schemas/core/project.schema.js';
import { BaseRepository } from './base.repository.js';

export class ProjectsRepository extends BaseRepository<Project> {
  constructor(client: SupabaseClient) {
    super(client, 'projects');
  }

  /**
   * Create a new project
   */
  async create(data: ProjectCreate, ownerId: string): Promise<Project> {
    const validated = ProjectCreateSchema.parse(data);

    const { data: project, error } = await this.client
      .from(this.tableName)
      .insert({
        ...validated,
        owner_id: ownerId,
      })
      .select()
      .single();

    if (error) {
      this.handleError(error, 'Failed to create project');
    }

    if (!project) {
      throw new Error('Failed to create project - no data returned');
    }

    return project as unknown as Project;
  }

  /**
   * Update a project
   */
  async update(id: string, data: Partial<ProjectUpdate>): Promise<Project> {
    const validated = ProjectUpdateSchema.parse({ ...data, id });

    const { data: project, error } = await this.client
      .from(this.tableName)
      .update(validated)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      this.handleError(error, 'Failed to update project');
    }

    if (!project) {
      throw new Error('Failed to update project - no data returned');
    }

    return project as unknown as Project;
  }

  /**
   * List projects with filters and pagination
   */
  async listWithFilters(
    filters: ProjectFilters,
  ): Promise<{ data: Project[]; total: number }> {
    const validated = ProjectFiltersSchema.parse(filters);

    let query = this.client
      .from(this.tableName)
      .select('*', { count: 'exact' });

    // Apply filters
    if (validated.organization_id) {
      query = query.eq('organization_id', validated.organization_id);
    }
    if (validated.owner_id) {
      query = query.eq('owner_id', validated.owner_id);
    }
    if (validated.status) {
      query = query.eq('status', validated.status);
    }
    if (validated.visibility) {
      query = query.eq('visibility', validated.visibility);
    }
    if (validated.search) {
      query = query.or(
        `name.ilike.%${validated.search}%,description.ilike.%${validated.search}%`,
      );
    }
    if (validated.tags && validated.tags.length > 0) {
      query = query.contains('tags', validated.tags);
    }

    // Date filters
    if (validated.created_after) {
      query = query.gte('created_at', validated.created_after);
    }
    if (validated.created_before) {
      query = query.lte('created_at', validated.created_before);
    }

    // Sorting
    query = query.order(validated.sort_by, {
      ascending: validated.sort_order === 'asc',
    });

    // Pagination
    query = query.range(
      validated.offset,
      validated.offset + validated.limit - 1,
    );

    const { data, error, count } = await query;

    if (error) {
      this.handleError(error, 'Failed to list projects');
    }

    return {
      data: (data || []) as unknown as Project[],
      total: count || 0,
    };
  }

  /**
   * Get project metrics
   */
  async getMetrics(organizationId: string): Promise<ProjectMetrics> {
    // Use direct query approach since RPC doesn't exist
    const { data: projects, error } = await this.client
      .from(this.tableName)
      .select('status, completion_percentage')
      .eq('organization_id', organizationId);

    if (error) {
      this.handleError(error, 'Failed to get project metrics');
    }

    const projectList = (projects || []) as unknown as Array<{status: string, completion_percentage: number}>;
    
    const byStatus = projectList.reduce(
      (acc, project) => {
        acc[project.status] = (acc[project.status] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>,
    );

    // Calculate average completion percentage
    const totalCompletion = projectList.reduce((sum, project) => sum + (project.completion_percentage || 0), 0);
    const averageCompletion = projectList.length > 0 ? Math.round(totalCompletion / projectList.length) : 0;

    return {
      total_projects: projectList.length,
      active_projects: byStatus.active || 0,
      completed_projects: byStatus.completed || 0,
      average_completion_time_days: null,
      by_status: byStatus,
      by_visibility: {},
    };
  }

  /**
   * Update project progress
   */
  async updateProgress(
    projectId: string,
    percentage: number,
  ): Promise<Project> {
    const updates: Partial<ProjectUpdate> = {
      completion_percentage: percentage,
    };

    // Mark as started if not already
    if (percentage > 0) {
      const project = await this.findById(projectId);
      if (project && !project.started_at) {
        updates.started_at = new Date().toISOString();
      }
    }

    // Mark as completed if 100%
    if (percentage === 100) {
      updates.completed_at = new Date().toISOString();
      updates.status = 'completed';
    }

    return this.update(projectId, updates);
  }

  /**
   * Add tags to project
   */
  async addTags(projectId: string, tags: string[]): Promise<Project> {
    const project = await this.findById(projectId);
    if (!project) {
      throw new Error('Project not found');
    }

    const uniqueTags = Array.from(new Set([...project.tags, ...tags]));

    return this.update(projectId, { tags: uniqueTags });
  }

  /**
   * Remove tags from project
   */
  async removeTags(projectId: string, tags: string[]): Promise<Project> {
    const project = await this.findById(projectId);
    if (!project) {
      throw new Error('Project not found');
    }

    const remainingTags = project.tags.filter((tag: string) => !tags.includes(tag));

    return this.update(projectId, { tags: remainingTags });
  }
}
