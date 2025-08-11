/**
 * Organizations Repository
 *
 * Handles all organization-related database operations with validation.
 */

import type { SupabaseClient } from '@supabase/supabase-js';
import {
  type Organization,
  type OrganizationCreate,
  OrganizationCreateSchema,
  type OrganizationMetrics,
  type OrganizationUpdate,
  OrganizationUpdateSchema,
} from '../schemas/core/organization.schema.js';
import { BaseRepository } from './base.repository.js';

export class OrganizationsRepository extends BaseRepository<Organization> {
  constructor(client: SupabaseClient) {
    super(client, 'organizations');
  }

  /**
   * Create a new organization
   */
  async create(
    data: OrganizationCreate,
    ownerId: string,
  ): Promise<Organization> {
    const validated = OrganizationCreateSchema.parse(data);

    const { data: org, error } = await this.client
      .from('organizations' as any)
      .insert({
        ...validated,
        owner_id: ownerId,
      })
      .select()
      .single();

    if (error) {
      this.handleError(error, 'Failed to create organization');
    }

    if (!org) {
      throw new Error('Failed to create organization - no data returned');
    }

    return org as unknown as Organization;
  }

  /**
   * Update an organization
   */
  async update(
    id: string,
    data: Partial<OrganizationUpdate>,
  ): Promise<Organization> {
    const validated = OrganizationUpdateSchema.parse({ ...data, id });

    const { data: org, error } = await this.client
      .from(this.tableName)
      .update(validated)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      this.handleError(error, 'Failed to update organization');
    }

    if (!org) {
      throw new Error('Failed to update organization - no data returned');
    }

    return org as unknown as Organization;
  }

  /**
   * Get organization by slug
   */
  async getBySlug(slug: string): Promise<Organization | null> {
    const { data, error } = await this.client
      .from(this.tableName)
      .select()
      .eq('slug', slug.toLowerCase())
      .single();

    if (error && error.code !== 'PGRST116') {
      this.handleError(error, 'Failed to get organization by slug');
    }

    return data as unknown as Organization | null;
  }

  /**
   * Check if slug is available
   */
  async isSlugAvailable(slug: string): Promise<boolean> {
    const existing = await this.getBySlug(slug);
    return !existing;
  }

  /**
   * Get organizations by owner
   */
  async getByOwner(ownerId: string): Promise<Organization[]> {
    const { data, error } = await this.client
      .from(this.tableName)
      .select()
      .eq('owner_id', ownerId)
      .order('created_at', { ascending: false });

    if (error) {
      this.handleError(error, 'Failed to get organizations by owner');
    }

    return (data || []) as unknown as Organization[];
  }

  /**
   * Get organization metrics
   */
  async getMetrics(organizationId: string): Promise<OrganizationMetrics> {
    // Get user count
    const { count: userCount, error: userError } = await this.client
      .from('users')
      .select('*', { count: 'exact', head: true })
      .eq('organization_id', organizationId);

    if (userError) {
      this.handleError(userError, 'Failed to get user count');
    }

    // Get project count
    const { count: projectCount, error: projectError } = await this.client
      .from('projects')
      .select('*', { count: 'exact', head: true })
      .eq('organization_id', organizationId);

    if (projectError) {
      this.handleError(projectError, 'Failed to get project count');
    }

    // Get last activity
    const { data: lastActivity, error: activityError } = await this.client
      .from('activities')
      .select('created_at')
      .eq('organization_id', organizationId)
      .order('created_at', { ascending: false })
      .limit(1)
      .single();

    if (activityError && activityError.code !== 'PGRST116') {
      this.handleError(activityError, 'Failed to get last activity');
    }

    return {
      user_count: userCount || 0,
      project_count: projectCount || 0,
      storage_used_gb: 0, // Would be calculated from actual storage usage
      api_calls_this_month: 0, // Would be calculated from API logs
      last_activity_at: lastActivity?.created_at || null,
    };
  }

  /**
   * Update organization settings
   */
  async updateSettings(
    organizationId: string,
    settings: Record<string, unknown>,
  ): Promise<Organization> {
    const { data, error } = await this.client
      .from(this.tableName)
      .update({ settings })
      .eq('id', organizationId)
      .select()
      .single();

    if (error) {
      this.handleError(error, 'Failed to update settings');
    }

    if (!data) {
      throw new Error('Failed to update settings - no data returned');
    }

    return data as unknown as Organization;
  }

  /**
   * Update organization features
   */
  async updateFeatures(
    organizationId: string,
    features: string[],
  ): Promise<Organization> {
    const { data, error } = await this.client
      .from(this.tableName)
      .update({ features })
      .eq('id', organizationId)
      .select()
      .single();

    if (error) {
      this.handleError(error, 'Failed to update features');
    }

    if (!data) {
      throw new Error('Failed to update features - no data returned');
    }

    return data as unknown as Organization;
  }
}
