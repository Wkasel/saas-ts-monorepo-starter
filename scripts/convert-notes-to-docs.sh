#!/bin/bash

# Script to convert notes to documentation format
# This preserves the content while adapting it for Nextra

echo "Converting notes to documentation..."

# Create the integration docs directory if it doesn't exist
mkdir -p apps/docs/content/integration

# Convert Compeer Integration Guide
echo "Converting Compeer Integration Guide..."
cp notes/003-compeer-integration-guide.md apps/docs/content/integration/compeer-integration.mdx
# Add Nextra imports at the top
sed -i '' '1i\
import { Callout, Cards, Card, Tabs, Tab } from "nextra/components"\
' apps/docs/content/integration/compeer-integration.mdx

# Convert Gap Analysis
echo "Converting Gap Analysis..."
cp notes/002-compeer-gap-analysis.md apps/docs/content/integration/gap-analysis.mdx

# Convert Data Model Overview
echo "Converting Data Model Overview..."
cp notes/data-model-overview.md apps/docs/content/integration/data-model.mdx
# Update the date placeholder
sed -i '' 's/{{DATE}}/2025-01-18/g' apps/docs/content/integration/data-model.mdx

# Convert Compliance Checklist to Guide
echo "Converting Compliance Guide..."
cp notes/004-compliance-checklist.md apps/docs/content/integration/compliance.mdx

# Extract Security & SOC 2 content from integration guide
echo "Creating Security & SOC 2 guide..."
cat > apps/docs/content/integration/security.mdx << 'EOF'
# Security Implementation & SOC 2 Preparation

import { Callout, Tabs, Tab } from 'nextra/components'

<Callout type="info">
  This guide covers security implementation details and SOC 2 preparation steps for National Ag Finance.
</Callout>

## Security Architecture

### Encryption Strategy

<Tabs items={['At Rest', 'In Transit', 'Key Management']}>
  <Tab>
    ```typescript
    // Supabase column encryption using pgcrypto
    const encryptSSN = async (ssn: string): Promise<string> => {
      const { data, error } = await supabase.rpc('encrypt_ssn', {
        plaintext: ssn,
        key_id: process.env.ENCRYPTION_KEY_ID
      });
      return data;
    };
    ```
  </Tab>
  <Tab>
    - TLS 1.3 minimum for all connections
    - Certificate pinning for mobile apps
    - HSTS headers with preloading
  </Tab>
  <Tab>
    ```typescript
    interface KeyManagement {
      provider: 'AWS_KMS';
      masterKeyId: string;
      keyRotation: {
        enabled: true;
        frequency: 'annual';
      };
    }
    ```
  </Tab>
</Tabs>

## SOC 2 Trust Criteria

### 1. Security
- Logical access controls
- Multi-factor authentication
- Role-based permissions
- Session management

### 2. Availability
- 99.9% uptime SLA
- Health monitoring
- Automated failover
- Backup procedures

### 3. Processing Integrity
- Data validation
- Constraint enforcement
- Error handling
- Transaction logging

### 4. Confidentiality
- Data classification
- Encryption requirements
- Access restrictions
- Secure disposal

### 5. Privacy
- Data minimization
- Purpose limitation
- Consent management
- Subject rights

## Implementation Checklist

<Callout type="warning">
  Complete these items before going live:
</Callout>

- [ ] Enable Supabase RLS on all tables
- [ ] Implement field-level encryption for PII
- [ ] Set up audit logging triggers
- [ ] Configure session timeouts
- [ ] Enable MFA for all users
- [ ] Document security procedures
- [ ] Schedule penetration testing
- [ ] Create incident response plan

## Monitoring & Alerting

```yaml
alerts:
  - name: High Failed Login Rate
    condition: failed_logins > 10 per minute
    severity: high
    
  - name: Encryption Failure
    condition: encryption_error == true
    severity: critical
    
  - name: API Degradation
    condition: p95_latency > 2000ms
    severity: medium
```
EOF

echo "Documentation conversion complete!"
echo ""
echo "To view the docs locally:"
echo "  cd apps/docs"
echo "  pnpm dev"
echo ""
echo "Then visit: http://localhost:4001/integration"