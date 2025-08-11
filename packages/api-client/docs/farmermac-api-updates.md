# Farmer Mac API Updates

This document describes the comprehensive updates made to support Farmer Mac loan applications in the National AG Finance API.

## Overview

The National AG Finance API has been fully enhanced to support Farmer Mac loan applications with:
- Enhanced borrower and business entity schemas with workflow-specific validation
- New repositories for legal disclosures and property details management
- Comprehensive Zod schema validation for all workflows
- Automated workflow routing based on loan characteristics
- Complete business entity management including trusts, LLCs, and corporations

## New Document Types

The following document types have been added to support Farmer Mac requirements:

### Environmental Documents
- **environmental_assessment** - Environmental assessment or Phase I ESA for the property
  - Stage: `property_info`
  - Workflow specific: Yes (Farmer Mac only)
  - Required validation: Professional report verification

### Agricultural Production Documents
- **commodity_production_history** - Commodity production history for the last 3-5 years
  - Stage: `financial_info`
  - Workflow specific: Yes (Farmer Mac only)
  - Required validation: Must include at least 3 years of historical data

### Water Rights Documents
- **water_rights_documentation** - Water rights documentation for irrigated properties
  - Stage: `property_info`
  - Workflow specific: Yes (Farmer Mac only)
  - Conditional: Required only if property has irrigation

### Solar/Energy Documents
- **solar_panel_agreements** - Solar panel lease or purchase agreements
  - Stage: `property_info`
  - Workflow specific: Yes (Farmer Mac only)
  - Required validation: Complete terms and signatures

### Income Documentation
- **lease_income_documentation** - Documentation for any lease income from the property
  - Stage: `financial_info`
  - Workflow specific: Yes (Farmer Mac only)
  - Required validation: Clear income source verification

## New Repositories and Schema Updates

### Enhanced Core Schemas

#### Borrower Schema Enhancements

The borrower schema now includes workflow-specific validation:

```typescript
// Farmer Mac specific borrower requirements
export const FarmerMacBorrowerSchema = BorrowerValidationBaseSchema.extend({
  us_citizen: z.literal(true), // Farmer Mac requires US citizenship
  gender: GenderEnum, // Required for Farmer Mac
  marital_status: MaritalStatusEnum, // Required for Farmer Mac
  year_began_farming: z.number().min(1900).max(new Date().getFullYear()),
  primary_industry: IndustryEnum,
  farm_involve_type: FarmInvolveEnum,
}).refine(
  (data: any) => {
    // Farmer Mac requires majority farm income
    if (data.non_farm_income && data.gross_farm_income) {
      const farmIncomeRatio = 1 - data.non_farm_income / data.gross_farm_income;
      return farmIncomeRatio >= 0.5;
    }
    return true;
  },
  {
    message: 'FarmerMac requires at least 50% of income from farming operations',
    path: ['non_farm_income'],
  }
);
```

#### Business Entity Schema

New comprehensive business entity schema supporting multiple entity types:

```typescript
export const BusinessEntityValidationSchema = BusinessEntityValidationBaseSchema.superRefine((data, ctx) => {
  // Ownership percentages must total 100%
  if (data.principals && data.principals.length > 0) {
    const totalOwnership = data.principals.reduce(
      (sum, principal) => sum + (principal.ownership_percentage || 0),
      0,
    );
    
    if (data.organization_type !== 'Sole_Proprietorship' && Math.abs(totalOwnership - 100) > 0.01) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `Ownership percentages must total 100% (currently ${totalOwnership}%)`,
        path: ['principals'],
      });
    }
  }
  
  // Trust-specific validations
  if (data.organization_type === 'Trust') {
    if (!data.trust_date || !data.trustees || !data.beneficiaries) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Trusts require trust date, trustees, and beneficiaries',
        path: ['trust_date'],
      });
    }
  }
});
```

#### Loan Schema Enhancements

Enhanced loan schema with Farmer Mac-specific validation:

```typescript
export const FarmerMacLoanSchema = LoanValidationBaseSchema.superRefine((data, ctx) => {
  // Farmer Mac 55% LTV requirement
  if (data.loan_amount && data.purchase_price) {
    const ltv = (data.loan_amount / data.purchase_price) * 100;
    if (ltv > FARMERMAC_MAX_LTV) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `Farmer Mac loans cannot exceed ${FARMERMAC_MAX_LTV}% loan-to-value ratio`,
        path: ['loan_amount'],
      });
    }
  }

  // Farmer Mac minimum loan amount ($2.5M)
  if (data.loan_amount && data.loan_amount < FARMERMAC_THRESHOLD) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: `Farmer Mac loans must be at least $${FARMERMAC_THRESHOLD.toLocaleString()}`,
      path: ['loan_amount'],
    });
  }

  // Farmer Mac dwelling value limit ($750K)
  if (data.dwellings_value && data.dwellings_value > FARMERMAC_MAX_DWELLING_VALUE) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: `Farmer Mac dwelling value cannot exceed $${FARMERMAC_MAX_DWELLING_VALUE.toLocaleString()}`,
      path: ['dwellings_value'],
    });
  }
});
```

### New Repository Classes

#### BusinessEntitiesRepository

Manages business entities with comprehensive CRUD operations:

```typescript
// Create business entity with principals
const entity = await api.businessEntities.create({
  business_name: 'Smith Family Farms LLC',
  organization_type: 'LLC',
  tin: '12-3456789',
  principals: [
    { name: 'John Smith', title: 'Managing Member', ownership_percentage: 100 }
  ]
});

// Update principals
await api.businessEntities.updatePrincipals(entity.id, [
  { name: 'John Smith', title: 'President', ownership_percentage: 60 },
  { name: 'Jane Smith', title: 'Secretary', ownership_percentage: 40 }
]);

// Associate with loan
await api.businessEntities.associateWithLoan(entity.id, loan.id, { is_primary_borrower: true });
```

#### LegalDisclosuresRepository

Manages legal disclosures and compliance tracking:

```typescript
// Create legal disclosure
const disclosure = await api.legalDisclosures.create({
  loan_id: 'loan-123',
  borrower_id: 'borrower-123',
  disclosure_type: 'truth_in_lending',
  content: 'Disclosure content...',
  requires_acknowledgment: true
});

// Record acknowledgment
await api.legalDisclosures.acknowledge(disclosure.id, {
  acknowledged: true,
  ip_address: '192.168.1.1',
  user_agent: 'Mozilla/5.0...'
});

// Check compliance
const isCompliant = await api.legalDisclosures.checkCompliance('loan-123');
```

#### PropertyDetailsRepository

Enhanced property information management:

```typescript
// Save comprehensive property information
const property = await api.propertyDetails.saveEnhancedInfo({
  property_id: 'property-123',
  loan_id: 'loan-123',
  property_type: 'crop_land',
  total_acres: 800,
  tillable_acres: 780,
  soil_types: ['Clarion', 'Webster'],
  water_rights: true,
  conservation_practices: ['no_till', 'cover_crops'],
  improvements: [
    { type: 'barn', description: 'Main storage barn', year_built: 2010, value: 150000 }
  ]
});

// Record valuation
await api.propertyDetails.recordValuation({
  property_id: property.id,
  valuation_date: new Date().toISOString(),
  valuation_type: 'appraisal',
  value: 2750000,
  appraiser: 'Professional Appraisals Inc'
});
```

## New Database Tables

### legal_disclosures Table

Tracks legal disclosures and agreements for loan applications:

```sql
CREATE TABLE legal_disclosures (
  id uuid PRIMARY KEY,
  loan_id uuid REFERENCES loans(id),
  borrower_id uuid REFERENCES borrowers(id),
  disclosure_type legal_disclosure_type_enum NOT NULL,
  disclosure_version text NOT NULL,
  status acceptance_status_enum NOT NULL DEFAULT 'pending',
  accepted_at timestamp with time zone,
  signature_data jsonb,
  -- Additional fields for tracking and audit
);
```

Disclosure types include:
- Privacy policies
- Terms of service
- Credit authorizations
- Electronic consent
- Fair lending notices
- Patriot Act notices
- IRS Form 4506-T
- Farmer Mac specific disclosures

### property_details Table

Stores comprehensive property information for Farmer Mac loans:

```sql
CREATE TABLE property_details (
  id uuid PRIMARY KEY,
  loan_id uuid NOT NULL REFERENCES loans(id),
  -- Property identification
  parcel_number text,
  legal_description text,
  -- Physical characteristics
  total_acres numeric(10,2),
  tillable_acres numeric(10,2),
  pasture_acres numeric(10,2),
  -- Soil information
  soil_types jsonb,
  average_csr numeric(5,2),
  -- Improvements and features
  improvements jsonb,
  grain_storage_capacity integer,
  -- Environmental features
  conservation_practices jsonb,
  wetlands_acres numeric(10,2),
  -- Water resources
  wells jsonb,
  drainage_tiles boolean,
  -- Additional comprehensive fields...
);
```

## API Integration

### Document Requirements

The document requirements configuration has been updated to include all Farmer Mac specific documents. Use the following functions to retrieve requirements:

```typescript
import { getDocumentRequirements } from '@app/api-client';

// Get all Farmer Mac document requirements
const farmerMacDocs = getDocumentRequirements('farmermac');

// Get requirements for a specific stage
const propertyDocs = getDocumentRequirements('farmermac', 'property_info');
```

### Document Upload Time Estimates

Time estimates have been configured for all new document types:
- Environmental assessment: 5 minutes
- Commodity production history: 15 minutes
- Water rights documentation: 5 minutes
- Solar panel agreements: 5 minutes
- Lease income documentation: 8 minutes

### TypeScript Types

All new document types are included in the `DocumentType` enum:

```typescript
type DocumentType = 
  | 'drivers_license'
  | 'social_security_card'
  // ... existing types
  | 'environmental_assessment'
  | 'commodity_production_history'
  | 'water_rights_documentation'
  | 'solar_panel_agreements'
  | 'lease_income_documentation'
  | 'other';
```

## Migration Notes

1. **Document Type Enum**: The database `document_type_enum` has been expanded to support all new document types.

2. **Row Level Security**: All new tables include appropriate RLS policies:
   - Borrowers can view/manage their own data
   - Agents can view all data and manage as appropriate
   - Email-based authentication is used for borrower identification

3. **Data Validation**: The property_details table includes triggers to validate:
   - Acre breakdown doesn't exceed total acres
   - Automatic timestamp updates

## Usage Examples

### Checking Document Requirements

```typescript
// Check if environmental assessment is required
const requirements = getDocumentRequirements('farmermac', 'property_info');
const needsEnvironmentalAssessment = requirements.some(
  req => req.document_type === 'environmental_assessment' && req.required
);
```

### Uploading Farmer Mac Documents

```typescript
// Upload commodity production history
const uploadRequest: DocumentUploadRequest = {
  loan_id: 'loan-uuid',
  document_type: 'commodity_production_history',
  file_name: 'production_history_2020-2024.xlsx',
  file_buffer: fileBuffer,
  mime_type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  description: 'Corn and soybean production history for the last 5 years',
  tags: ['production', 'historical', 'corn', 'soybean']
};
```

### Working with Property Details

Property details are stored separately from the main loan record and can be accessed via the loan_id relationship. This allows for comprehensive property information tracking without cluttering the main loans table.

## Best Practices

1. **Conditional Documents**: Check property characteristics before requiring certain documents:
   - Water rights only if `irrigated = true`
   - Solar agreements only if `solar_panels = true`

2. **Document Validation**: Use the built-in validation rules to ensure document quality:
   - Environmental assessments must be from qualified professionals
   - Production history must cover at least 3 years
   - Legal agreements must include all signatures

3. **Progressive Disclosure**: Collect property details progressively:
   - Basic property info in the loans table
   - Detailed characteristics in property_details table
   - Supporting documents as needed

## Workflow Routing and Validation

The API client now includes intelligent workflow routing based on loan characteristics:

### Automatic Workflow Determination

```typescript
import { determineLoanWorkflow, validateLoanAmount } from '@app/api-client';

// Determine workflow based on loan amount and borrower characteristics
const workflow = determineLoanWorkflow(loanAmount, borrowerCitizenship);
// Returns 'farmermac' for loans >= $2.5M with US citizens, otherwise 'compeer'

// Validate loan amount and get recommended workflow
const { isValid, workflow: recommendedWorkflow } = validateLoanAmount(3000000);
// Returns { isValid: true, workflow: 'farmermac' }
```

### Validation Helpers

```typescript
// Validate borrower for specific workflow
const borrowerValidation = validateBorrowerForWorkflow(borrowerData, 'farmermac');
if (!borrowerValidation.success) {
  console.error('Farmer Mac borrower validation failed:', borrowerValidation.error.errors);
}

// Validate business entity for workflow
const entityValidation = validateBusinessEntityForWorkflow(entityData, 'farmermac');

// Validate loan for workflow
const loanValidation = validateLoanForWorkflow(loanData, 'farmermac');
```

### Field Requirements by Workflow

#### Farmer Mac Requirements
- **Borrower**: US citizenship, gender, marital status, farming experience, primary industry
- **Loan**: Minimum $2.5M, maximum 55% LTV, dwelling value limit $750K
- **Property**: Full address, property type, commodities grown
- **Business Entity**: Complete principal information, ownership percentages

#### Compeer Requirements
- **Borrower**: Flexible requirements, gradual data collection
- **Loan**: Lower minimums, more flexible criteria
- **Property**: Basic information required
- **Business Entity**: Partial information acceptable

## Constants and Thresholds

```typescript
export const FARMERMAC_THRESHOLD = 2500000; // $2.5M minimum loan amount
export const FARMERMAC_MAX_LTV = 55; // 55% maximum loan-to-value
export const FARMERMAC_MAX_DWELLING_VALUE = 750000; // $750K maximum for dwellings
```

## Migration and Compatibility

### Backward Compatibility

All existing API endpoints remain functional. New features are additive and don't break existing implementations.

### Migration Path

1. Update to latest API client version
2. Add new repository imports as needed
3. Implement enhanced schemas gradually
4. Test workflow validation
5. Deploy with confidence

### Version Support

- **v0.x**: Legacy function exports (deprecated but functional)
- **v1.x**: New repository pattern with basic features
- **v2.x**: Full Farmer Mac integration with enhanced schemas

## Security Considerations

- All new tables have Row Level Security enabled
- Sensitive data should be encrypted at rest (configure in Supabase)
- IP addresses and user agents are tracked for legal disclosure acceptance
- Signature data is stored in JSONB format for flexibility
- Principal and borrower PII is handled according to privacy regulations
- All validation includes input sanitization and SQL injection protection