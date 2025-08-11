-- Generic SaaS Boilerplate Seed Data
-- Creates sample organizations, users, projects, and activities

-- Clear existing data (in reverse order of dependencies)
TRUNCATE TABLE api_keys CASCADE;
TRUNCATE TABLE audit_logs CASCADE;
TRUNCATE TABLE notifications CASCADE;
TRUNCATE TABLE activities CASCADE;
TRUNCATE TABLE projects CASCADE;
TRUNCATE TABLE users CASCADE;
TRUNCATE TABLE organizations CASCADE;

-- Create sample users first (without organization)
INSERT INTO users (id, email, full_name, status, email_verified) VALUES
  ('u1000001-0000-0000-0000-000000000001', 'john.doe@example.com', 'John Doe', 'active', true),
  ('u1000002-0000-0000-0000-000000000002', 'jane.smith@example.com', 'Jane Smith', 'active', true),
  ('u1000003-0000-0000-0000-000000000003', 'bob.wilson@example.com', 'Bob Wilson', 'active', true),
  ('u1000004-0000-0000-0000-000000000004', 'alice.johnson@example.com', 'Alice Johnson', 'active', true),
  ('u1000005-0000-0000-0000-000000000005', 'charlie.brown@example.com', 'Charlie Brown', 'active', true),
  ('u1000006-0000-0000-0000-000000000006', 'emma.davis@example.com', 'Emma Davis', 'active', true),
  ('u1000007-0000-0000-0000-000000000007', 'michael.jones@example.com', 'Michael Jones', 'invited', false),
  ('u1000008-0000-0000-0000-000000000008', 'sarah.miller@example.com', 'Sarah Miller', 'active', true);

-- Create sample organizations
INSERT INTO organizations (id, name, slug, owner_id, plan, status, max_users, max_projects) VALUES
  ('o1000001-0000-0000-0000-000000000001', 'Acme Corporation', 'acme-corp', 'u1000001-0000-0000-0000-000000000001', 
   'professional', 'active', 100, 200),
  ('o1000002-0000-0000-0000-000000000002', 'TechStart Inc', 'techstart', 'u1000003-0000-0000-0000-000000000003', 
   'starter', 'active', 25, 50),
  ('o1000003-0000-0000-0000-000000000003', 'Innovation Labs', 'innovation-labs', 'u1000005-0000-0000-0000-000000000005', 
   'enterprise', 'active', -1, -1),
  ('o1000004-0000-0000-0000-000000000004', 'Freelancer Pro', 'freelancer-pro', 'u1000008-0000-0000-0000-000000000008', 
   'free', 'trial', 5, 10);

-- Update users with organization assignments and roles
UPDATE users SET organization_id = 'o1000001-0000-0000-0000-000000000001', role = 'owner' 
  WHERE id = 'u1000001-0000-0000-0000-000000000001';
UPDATE users SET organization_id = 'o1000001-0000-0000-0000-000000000001', role = 'admin' 
  WHERE id = 'u1000002-0000-0000-0000-000000000002';
UPDATE users SET organization_id = 'o1000002-0000-0000-0000-000000000002', role = 'owner' 
  WHERE id = 'u1000003-0000-0000-0000-000000000003';
UPDATE users SET organization_id = 'o1000002-0000-0000-0000-000000000002', role = 'member' 
  WHERE id = 'u1000004-0000-0000-0000-000000000004';
UPDATE users SET organization_id = 'o1000003-0000-0000-0000-000000000003', role = 'owner' 
  WHERE id = 'u1000005-0000-0000-0000-000000000005';
UPDATE users SET organization_id = 'o1000003-0000-0000-0000-000000000003', role = 'member' 
  WHERE id = 'u1000006-0000-0000-0000-000000000006';
UPDATE users SET organization_id = 'o1000003-0000-0000-0000-000000000003', role = 'viewer' 
  WHERE id = 'u1000007-0000-0000-0000-000000000007';
UPDATE users SET organization_id = 'o1000004-0000-0000-0000-000000000004', role = 'owner' 
  WHERE id = 'u1000008-0000-0000-0000-000000000008';

-- Create sample projects
INSERT INTO projects (
  id, name, description, organization_id, owner_id, status, visibility, 
  tags, completion_percentage, started_at
) VALUES
  -- Acme Corporation projects
  ('p1000001-0000-0000-0000-000000000001', 'Website Redesign', 'Complete overhaul of corporate website', 
   'o1000001-0000-0000-0000-000000000001', 'u1000001-0000-0000-0000-000000000001', 
   'active', 'team', ARRAY['design', 'frontend', 'urgent'], 75, NOW() - INTERVAL '30 days'),
   
  ('p1000002-0000-0000-0000-000000000002', 'Mobile App Development', 'Native iOS and Android apps', 
   'o1000001-0000-0000-0000-000000000001', 'u1000002-0000-0000-0000-000000000002', 
   'active', 'team', ARRAY['mobile', 'development'], 40, NOW() - INTERVAL '60 days'),
   
  ('p1000003-0000-0000-0000-000000000003', 'Q4 Marketing Campaign', 'End of year marketing push', 
   'o1000001-0000-0000-0000-000000000001', 'u1000001-0000-0000-0000-000000000001', 
   'completed', 'team', ARRAY['marketing'], 100, NOW() - INTERVAL '90 days'),
   
  -- TechStart projects
  ('p1000004-0000-0000-0000-000000000004', 'MVP Development', 'Minimum viable product for launch', 
   'o1000002-0000-0000-0000-000000000002', 'u1000003-0000-0000-0000-000000000003', 
   'active', 'private', ARRAY['mvp', 'development'], 60, NOW() - INTERVAL '45 days'),
   
  ('p1000005-0000-0000-0000-000000000005', 'Customer Research', 'User interviews and surveys', 
   'o1000002-0000-0000-0000-000000000002', 'u1000004-0000-0000-0000-000000000004', 
   'draft', 'team', ARRAY['research'], 0, NULL),
   
  -- Innovation Labs projects
  ('p1000006-0000-0000-0000-000000000006', 'AI Integration POC', 'Proof of concept for AI features', 
   'o1000003-0000-0000-0000-000000000003', 'u1000005-0000-0000-0000-000000000005', 
   'active', 'public', ARRAY['ai', 'innovation', 'poc'], 30, NOW() - INTERVAL '15 days'),
   
  ('p1000007-0000-0000-0000-000000000007', 'Blockchain Research', 'Exploring blockchain use cases', 
   'o1000003-0000-0000-0000-000000000003', 'u1000006-0000-0000-0000-000000000006', 
   'archived', 'team', ARRAY['blockchain', 'research'], 100, NOW() - INTERVAL '180 days'),
   
  -- Freelancer Pro projects
  ('p1000008-0000-0000-0000-000000000008', 'Client Portfolio Site', 'Portfolio website for client', 
   'o1000004-0000-0000-0000-000000000004', 'u1000008-0000-0000-0000-000000000008', 
   'active', 'private', ARRAY['web', 'client-work'], 20, NOW() - INTERVAL '7 days');

-- Update completed project dates
UPDATE projects SET completed_at = NOW() - INTERVAL '10 days' 
  WHERE id = 'p1000003-0000-0000-0000-000000000003';
UPDATE projects SET completed_at = NOW() - INTERVAL '30 days' 
  WHERE id = 'p1000007-0000-0000-0000-000000000007';

-- Create sample activities
INSERT INTO activities (
  user_id, organization_id, project_id, type, title, description
) VALUES
  -- Website Redesign activities
  ('u1000001-0000-0000-0000-000000000001', 'o1000001-0000-0000-0000-000000000001', 
   'p1000001-0000-0000-0000-000000000001', 'comment', 'Initial design review', 
   'The new design looks great! Just a few tweaks needed on the navigation.'),
   
  ('u1000002-0000-0000-0000-000000000002', 'o1000001-0000-0000-0000-000000000001', 
   'p1000001-0000-0000-0000-000000000001', 'status_change', 'Status updated', 
   'Changed status from draft to active'),
   
  -- Mobile App activities
  ('u1000002-0000-0000-0000-000000000002', 'o1000001-0000-0000-0000-000000000001', 
   'p1000002-0000-0000-0000-000000000002', 'milestone', 'iOS app submitted', 
   'Successfully submitted iOS app to App Store for review'),
   
  -- AI Integration activities
  ('u1000005-0000-0000-0000-000000000005', 'o1000003-0000-0000-0000-000000000003', 
   'p1000006-0000-0000-0000-000000000006', 'comment', 'Model selection', 
   'Decided to go with GPT-4 for the initial implementation'),
   
  ('u1000006-0000-0000-0000-000000000006', 'o1000003-0000-0000-0000-000000000003', 
   'p1000006-0000-0000-0000-000000000006', 'attachment', 'Added architecture diagram', 
   'Uploaded system architecture diagram for review');

-- Create sample notifications
INSERT INTO notifications (
  user_id, organization_id, type, title, message, related_entity_type, related_entity_id
) VALUES
  -- Unread notifications
  ('u1000001-0000-0000-0000-000000000001', 'o1000001-0000-0000-0000-000000000001', 
   'mention', 'You were mentioned', 'Jane mentioned you in Website Redesign', 
   'project', 'p1000001-0000-0000-0000-000000000001'),
   
  ('u1000003-0000-0000-0000-000000000003', 'o1000002-0000-0000-0000-000000000002', 
   'assignment', 'New assignment', 'You have been assigned to Customer Research', 
   'project', 'p1000005-0000-0000-0000-000000000005'),
   
  ('u1000005-0000-0000-0000-000000000005', 'o1000003-0000-0000-0000-000000000003', 
   'system', 'Upgrade available', 'New features are available in your plan', 
   NULL, NULL),
   
  -- Read notifications
  ('u1000001-0000-0000-0000-000000000001', 'o1000001-0000-0000-0000-000000000001', 
   'success', 'Project completed', 'Q4 Marketing Campaign has been marked as complete', 
   'project', 'p1000003-0000-0000-0000-000000000003'),
   
  ('u1000002-0000-0000-0000-000000000002', 'o1000001-0000-0000-0000-000000000001', 
   'info', 'Weekly summary', 'Your team completed 5 tasks this week', 
   NULL, NULL);

-- Mark some notifications as read
UPDATE notifications SET read = true, read_at = NOW() - INTERVAL '2 days' 
  WHERE title IN ('Project completed', 'Weekly summary');

-- Create sample audit logs
INSERT INTO audit_logs (
  user_id, organization_id, action, entity_type, entity_id, description, ip_address
) VALUES
  ('u1000001-0000-0000-0000-000000000001', 'o1000001-0000-0000-0000-000000000001', 
   'create', 'project', 'p1000001-0000-0000-0000-000000000001', 
   'Created project: Website Redesign', '192.168.1.100'::inet),
   
  ('u1000001-0000-0000-0000-000000000001', 'o1000001-0000-0000-0000-000000000001', 
   'login', 'user', 'u1000001-0000-0000-0000-000000000001', 
   'User logged in', '192.168.1.100'::inet),
   
  ('u1000002-0000-0000-0000-000000000002', 'o1000001-0000-0000-0000-000000000001', 
   'update', 'project', 'p1000002-0000-0000-0000-000000000002', 
   'Updated project: Mobile App Development', '192.168.1.101'::inet),
   
  ('u1000003-0000-0000-0000-000000000003', 'o1000002-0000-0000-0000-000000000002', 
   'invite', 'user', 'u1000004-0000-0000-0000-000000000004', 
   'Invited alice.johnson@example.com to organization', '10.0.0.50'::inet),
   
  ('u1000005-0000-0000-0000-000000000005', 'o1000003-0000-0000-0000-000000000003', 
   'permission_change', 'user', 'u1000007-0000-0000-0000-000000000007', 
   'Changed user role from member to viewer', '172.16.0.10'::inet);

-- Create sample API keys
INSERT INTO api_keys (
  organization_id, created_by, name, key_hash, key_prefix, scopes
) VALUES
  ('o1000001-0000-0000-0000-000000000001', 'u1000001-0000-0000-0000-000000000001', 
   'Production API', 'a1b2c3d4e5f6789012345678901234567890123456789012345678901234567890', 
   'sk_prod_', ARRAY['read:projects', 'write:projects']),
   
  ('o1000003-0000-0000-0000-000000000003', 'u1000005-0000-0000-0000-000000000005', 
   'CI/CD Pipeline', 'b2c3d4e5f67890123456789012345678901234567890123456789012345678901', 
   'sk_ci_00', ARRAY['read:all', 'write:all']);

-- Update organization settings with sample data
UPDATE organizations SET 
  settings = '{
    "theme": "light",
    "notifications": {
      "email": true,
      "push": false
    },
    "features": {
      "analytics": true,
      "api_access": true
    }
  }'::jsonb,
  features = ARRAY['analytics', 'api_access', 'custom_branding']
WHERE id = 'o1000001-0000-0000-0000-000000000001';

UPDATE organizations SET 
  trial_ends_at = NOW() + INTERVAL '14 days'
WHERE id = 'o1000004-0000-0000-0000-000000000004';

-- Add some user preferences
UPDATE users SET 
  preferences = '{
    "theme": "dark",
    "language": "en",
    "notifications": {
      "email": true,
      "desktop": true
    }
  }'::jsonb
WHERE id IN ('u1000001-0000-0000-0000-000000000001', 'u1000005-0000-0000-0000-000000000005');

-- Update last login times
UPDATE users SET last_login_at = NOW() - INTERVAL '1 hour' 
  WHERE id = 'u1000001-0000-0000-0000-000000000001';
UPDATE users SET last_login_at = NOW() - INTERVAL '2 days' 
  WHERE id = 'u1000002-0000-0000-0000-000000000002';
UPDATE users SET last_login_at = NOW() - INTERVAL '1 week' 
  WHERE id = 'u1000003-0000-0000-0000-000000000003';

-- Add some project metadata
UPDATE projects SET 
  metadata = '{
    "priority": "high",
    "budget": 50000,
    "client": "internal"
  }'::jsonb
WHERE id = 'p1000001-0000-0000-0000-000000000001';

UPDATE projects SET 
  metadata = '{
    "platform": ["ios", "android"],
    "target_launch": "2025-03-01"
  }'::jsonb
WHERE id = 'p1000002-0000-0000-0000-000000000002';