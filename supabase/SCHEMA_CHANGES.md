# SaaS Boilerplate Database Schema

## Overview

This document describes the database schema for a generic multi-tenant SaaS platform. The schema supports:
- Multi-tenant organizations with role-based access control
- User management with authentication and preferences
- Project/resource management with tags and metadata
- Activity tracking and audit logs
- In-app notifications
- API key management

## Migration Files

The schema is implemented through:
- `00000000000000_initial_saas_schema.sql` - Complete schema setup with all tables, indexes, and RLS policies

## Core Tables

### 1. **organizations**
Root entity for multi-tenancy. All data is scoped to organizations.

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| name | varchar(100) | Organization name |
| slug | varchar(50) | Unique URL-friendly identifier |
| logo_url | text | Organization logo |
| plan | organization_plan | Subscription plan (free/starter/professional/enterprise) |
| status | organization_status | Current status (active/inactive/suspended/trial) |
| settings | jsonb | Organization-wide settings |
| features | text[] | Enabled features |
| max_users | integer | User limit based on plan |
| max_projects | integer | Project limit based on plan |
| owner_id | uuid | Organization owner reference |

### 2. **users**
User accounts with organization membership and roles.

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| email | varchar(254) | Unique email address |
| full_name | varchar(200) | Display name |
| organization_id | uuid | Current organization |
| role | user_role | Role in organization (admin/owner/member/viewer) |
| status | user_status | Account status |
| preferences | jsonb | User preferences (theme, language, etc.) |
| last_login_at | timestamptz | Last login timestamp |

### 3. **projects**
Main resource entity - can represent any type of project/resource.

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| name | varchar(200) | Project name |
| description | text | Project description |
| organization_id | uuid | Owning organization |
| owner_id | uuid | Project owner |
| status | project_status | Current status (draft/active/archived/completed) |
| visibility | project_visibility | Access level (private/team/public) |
| tags | text[] | Categorization tags |
| metadata | jsonb | Flexible additional data |
| completion_percentage | integer | Progress tracking (0-100) |

### 4. **activities**
Track all activities within projects for collaboration.

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| user_id | uuid | User who performed activity |
| project_id | uuid | Related project (optional) |
| type | varchar(50) | Activity type (comment/status_change/etc.) |
| title | varchar(200) | Activity title |
| description | text | Detailed description |
| metadata | jsonb | Additional activity data |

### 5. **notifications**
In-app notification system for user engagement.

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| user_id | uuid | Recipient user |
| type | notification_type | Notification type |
| title | varchar(100) | Notification title |
| message | text | Notification body |
| read | boolean | Read status |
| related_entity_type | varchar(50) | Related entity type |
| related_entity_id | uuid | Related entity ID |
| action_url | text | Optional action link |

### 6. **audit_logs**
Comprehensive audit trail for compliance and debugging.

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| user_id | uuid | User who performed action |
| action | audit_action | Action type |
| entity_type | varchar(50) | Affected entity type |
| entity_id | uuid | Affected entity ID |
| description | text | Human-readable description |
| ip_address | inet | Client IP address |
| user_agent | text | Client user agent |

### 7. **api_keys**
Programmatic access management.

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| organization_id | uuid | Owning organization |
| name | varchar(100) | Key description |
| key_hash | varchar(64) | SHA-256 hash of actual key |
| key_prefix | varchar(8) | Key prefix for identification |
| scopes | text[] | Permission scopes |
| last_used_at | timestamptz | Last usage timestamp |

## Enums

- `user_role`: 'admin', 'owner', 'member', 'viewer'
- `user_status`: 'active', 'inactive', 'invited', 'suspended'
- `organization_plan`: 'free', 'starter', 'professional', 'enterprise'
- `organization_status`: 'active', 'inactive', 'suspended', 'trial'
- `project_status`: 'draft', 'active', 'archived', 'completed'
- `project_visibility`: 'private', 'team', 'public'
- `notification_type`: 'info', 'success', 'warning', 'error', 'mention', 'assignment', 'deadline', 'system'
- `audit_action`: 'create', 'update', 'delete', 'view', 'export', 'import', 'login', 'logout', 'invite', 'permission_change'

## Key Features

### 1. Multi-Tenancy
All data is scoped to organizations with proper isolation through RLS policies.

### 2. Role-Based Access Control
Four-tier permission system: viewer → member → admin → owner

### 3. Flexible Metadata
JSONB columns on key tables allow storing custom data without schema changes.

### 4. Audit Trail
Complete audit logging for security and compliance requirements.

### 5. Resource Limits
Plan-based limits on users and projects with automatic enforcement.

## Indexes

Performance indexes for:
- Foreign key relationships
- Email lookups
- Status filtering
- Full-text search on projects and organizations
- Audit log queries

## Row Level Security (RLS)

RLS policies ensure:
- Users can only access data within their organization
- Proper permission checks for create/update/delete operations
- Organization owners have full control
- Users can only modify their own profiles

## Triggers

- `update_updated_at_column()` - Automatically updates `updated_at` timestamps
- `check_organization_limits()` - Enforces plan-based resource limits

## Usage Notes

### For API Development
- Check user `role` for permission validation
- Use `organization_id` for data scoping
- Reference `metadata` fields for flexible data storage

### For UI Development
- Display `notifications` with read/unread states
- Show `activities` as a timeline/feed
- Use `tags` for filtering and categorization
- Track `completion_percentage` for progress indicators

### For Testing
- Seed data includes multiple organizations with different plans
- Various user roles demonstrate permission scenarios
- Projects at different stages show lifecycle management
- Sample notifications and activities show engagement features

## Migration Management

To apply this schema:
```sql
-- Run the migration
\i 00000000000000_initial_saas_schema.sql

-- Load sample data
\i seed.sql
```

To rollback:
```sql
-- Drop all tables in reverse dependency order
DROP TABLE IF EXISTS api_keys CASCADE;
DROP TABLE IF EXISTS audit_logs CASCADE;
DROP TABLE IF EXISTS notifications CASCADE;
DROP TABLE IF EXISTS activities CASCADE;
DROP TABLE IF EXISTS projects CASCADE;
DROP TABLE IF EXISTS users CASCADE;
DROP TABLE IF EXISTS organizations CASCADE;

-- Drop types
DROP TYPE IF EXISTS audit_action;
DROP TYPE IF EXISTS notification_type;
DROP TYPE IF EXISTS project_visibility;
DROP TYPE IF EXISTS project_status;
DROP TYPE IF EXISTS organization_status;
DROP TYPE IF EXISTS organization_plan;
DROP TYPE IF EXISTS user_status;
DROP TYPE IF EXISTS user_role;
```