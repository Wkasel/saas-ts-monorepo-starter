# API Client Repositories

This directory contains repository classes that provide data access layer functionality for the SaaS API client with comprehensive Farmer Mac integration.

## Core Repositories

### LoansRepository
- **Table**: `loans` ✅
- **Purpose**: Enhanced loan management with Farmer Mac workflow support
- **Key Features**:
  - Workflow-specific validation (Compeer vs Farmer Mac)
  - Enhanced property information tracking
  - Commodity and agricultural details
  - Automated routing based on loan characteristics
  - Land value breakdown and calculations

### BorrowersRepository
- **Table**: `borrowers` ✅
- **Purpose**: Borrower management with enhanced validation
- **Key Features**:
  - Workflow-specific field requirements
  - US citizenship validation for Farmer Mac
  - Farming experience and industry tracking
  - Income ratio validation
  - Profile completion analysis

## Business Entity Management

### BusinessEntitiesRepository
- **Table**: `business_entities` ✅
- **Related Table**: `loan_business_entities` ✅
- **Purpose**: Comprehensive business entity management
- **Key Features**:
  - Support for LLCs, Corporations, Trusts, Partnerships, Sole Proprietorships
  - Principal/officer management with ownership percentages
  - Trust beneficiary and trustee management
  - Loan associations and primary borrower tracking
  - Profile completion analysis
  - TIN validation and duplicate checking

**Supported Entity Types**:
- **LLC**: Managing members with ownership percentages
- **Corporation**: Officers and shareholders
- **Trust**: Trustees and beneficiaries with percentages
- **Partnership**: Partners with ownership stakes
- **Sole Proprietorship**: Single owner operations
- **Estate**: Estate management and distributions

## Farmer Mac Specific Repositories

### LegalDisclosuresRepository
- **Table**: `legal_disclosures` ✅
- **Purpose**: Legal disclosure management and compliance tracking
- **Key Features**:
  - Create and manage legal disclosures
  - Record borrower acknowledgments with IP/user agent tracking
  - Submit questionnaire responses
  - Compliance checking and validation
  - Audit history and reporting
  - Pending disclosure tracking

### PropertyDetailsRepository
- **Table**: `property_details` ✅
- **Purpose**: Enhanced property information for comprehensive loan analysis
- **Key Features**:
  - Detailed property specifications and characteristics
  - Soil types, water rights, and environmental data
  - Improvement tracking with valuations
  - Conservation practices documentation
  - Geographic search capabilities
  - Appraisal and valuation history
  - Legal description and parcel management

## Additional Repository Classes

### DocumentManagementRepository
- **Table**: `documents` ✅
- **Purpose**: Document upload and management with Farmer Mac requirements
- **Key Features**:
  - Farmer Mac-specific document types
  - Upload time estimation
  - Document validation and requirements checking
  - Stage-based document organization

### AgentsRepository
- **Table**: `agents` ✅
- **Purpose**: Agent management and portfolio tracking
- **Key Features**:
  - Agent profile management
  - Portfolio analysis and metrics
  - Commission tracking
  - Performance analytics

### FinancialCalculationsRepository
- **Purpose**: Financial calculations and analysis
- **Key Features**:
  - Monthly payment calculations
  - Affordability analysis
  - Debt-to-income ratios
  - Cash flow projections

## Database Schema Status

All required database tables are now created and operational:

### ✅ Existing Tables
- `loans` - Enhanced with Farmer Mac fields
- `borrowers` - Enhanced with workflow validation
- `business_entities` - Complete entity management
- `loan_business_entities` - Entity-loan relationships
- `legal_disclosures` - Disclosure tracking
- `property_details` - Enhanced property information
- `documents` - Document management
- `agents` - Agent management

### Schema Enhancements Made
- Added Farmer Mac-specific fields to loans table
- Enhanced borrower table with additional validation fields
- Created comprehensive business entity support
- Added legal disclosure tracking
- Implemented detailed property information storage

## Comprehensive Usage Examples

### Complete Farmer Mac Loan Application

```typescript
import { createSaaSClient } from '@app/api-client';

const api = createSaaSClient({
  environment: 'production'
});

// 1. Create enhanced borrower profile
const borrower = await api.borrowers.create({
  first_name: 'John',
  last_name: 'Smith',
  email: 'john@smithfarms.com',
  us_citizen: true, // Required for Farmer Mac
  gender: 'Male',
  marital_status: 'Married',
  year_began_farming: 2005,
  primary_industry: 'Corn-Soybean Rotation',
  farm_involve_type: 'Full Time Farmer',
  gross_farm_income: 800000,
  non_farm_income: 150000
});

// 2. Create business entity with principals
const entity = await api.businessEntities.create({
  business_name: 'Smith Family Farms LLC',
  organization_type: 'LLC',
  tin: '12-3456789',
  business_street: '123 Farm Road',
  business_city: 'Des Moines',
  business_state: 'IA',
  business_zip: '50309',
  business_email: 'info@smithfarms.com',
  business_phone: '5155551234',
  primary_industry: 'Corn-Soybean Rotation',
  principals: [
    {
      name: 'John Smith',
      title: 'Managing Member',
      ownership_percentage: 60,
      is_authorized_signer: true
    },
    {
      name: 'Jane Smith',
      title: 'Member',
      ownership_percentage: 40,
      is_authorized_signer: true
    }
  ]
});

// 3. Create Farmer Mac loan (>$2.5M automatically routes to Farmer Mac)
const loan = await api.loans.create({
  borrower_id: borrower.id,
  loan_amount: 3500000,
  purchase_price: 7000000,
  downpayment_amount: 3500000,
  property_type: 'farmland',
  property_full_address: '456 Agricultural Lane, Ames, IA 50010',
  commodities_grown: ['corn', 'soybeans'],
  total_acres: 1200,
  bare_land_acres: 1180,
  bare_land_value_per_acre: 5500,
  bare_land_total_value: 6490000,
  buildings_value: 350000,
  dwellings_value: 160000, // Under $750K Farmer Mac limit
  irrigated: true,
  irrigation_details: 'Center pivot and drip irrigation systems',
  residence_on_property: true,
  lease_agreements: false,
  solar_panels: false
});

// 4. Associate business entity with loan
await api.businessEntities.associateWithLoan(
  entity.id,
  loan.id,
  { is_primary_borrower: true }
);

// 5. Add detailed property information
const property = await api.propertyDetails.saveEnhancedInfo({
  property_id: undefined, // Will create new
  loan_id: loan.id,
  property_type: 'crop_land',
  address: '456 Agricultural Lane',
  city: 'Ames',
  state: 'IA',
  zip_code: '50010',
  county: 'Story',
  total_acres: 1200,
  tillable_acres: 1180,
  pasture_acres: 20,
  estimated_value: 7000000,
  legal_description: 'Section 15, Township 83N, Range 24W, Story County, Iowa',
  parcel_numbers: ['83-24-15-100-001', '83-24-15-100-002'],
  soil_types: ['Clarion', 'Webster', 'Nicollet'],
  water_rights: true,
  water_sources: ['wells', 'surface_water'],
  conservation_practices: ['no_till', 'cover_crops', 'buffer_strips'],
  improvements: [
    {
      type: 'grain_bin',
      description: 'Steel grain storage bins (3 units)',
      year_built: 2018,
      square_feet: 0,
      condition: 'excellent',
      value: 180000
    },
    {
      type: 'machine_shed',
      description: 'Equipment storage building',
      year_built: 2015,
      square_feet: 4800,
      condition: 'good',
      value: 120000
    }
  ],
  primary_crops: ['corn', 'soybeans'],
  annual_production: {
    corn_bushels_per_acre: 185,
    soybean_bushels_per_acre: 52
  }
});

// 6. Create required legal disclosures
const disclosures = await Promise.all([
  api.legalDisclosures.create({
    loan_id: loan.id,
    borrower_id: borrower.id,
    disclosure_type: 'truth_in_lending',
    content: 'Truth in Lending disclosure content...',
    requires_acknowledgment: true
  }),
  api.legalDisclosures.create({
    loan_id: loan.id,
    borrower_id: borrower.id,
    disclosure_type: 'farmermac_disclosure',
    content: 'Farmer Mac specific disclosure content...',
    requires_acknowledgment: true
  })
]);

// 7. Check profile completion
const borrowerCompletion = await api.borrowers.updateProfileCompletion?.(borrower.id);
const entityCompletion = await api.businessEntities.updateProfileCompletion(entity.id);

console.log('Loan application created:', {
  loan_id: loan.id,
  workflow_type: 'farmermac', // Automatically determined
  borrower_completion: borrowerCompletion?.completion_percentage,
  entity_completion: entityCompletion.completion_percentage,
  pending_disclosures: disclosures.length
});
```

### Working with Trusts

```typescript
// Create a trust entity
const trust = await api.businessEntities.create({
  business_name: 'Smith Family Revocable Trust',
  organization_type: 'Trust',
  tin: '12-7654321',
  trust_date: '2020-01-15T00:00:00Z',
  business_street: '789 Trust Lane',
  business_city: 'Cedar Rapids',
  business_state: 'IA',
  business_zip: '52402'
});

// Update trustees
await api.businessEntities.updateTrustees(trust.id, [
  'trustee-uuid-1',
  'trustee-uuid-2'
]);

// Update beneficiaries
await api.businessEntities.updateBeneficiaries(trust.id, [
  'beneficiary-uuid-1',
  'beneficiary-uuid-2'
]);
```

### Legal Disclosure Management

```typescript
// Submit questionnaire responses
const questionnaire = await api.legalDisclosures.submitQuestionnaire({
  loan_id: 'loan-123',
  borrower_id: 'borrower-123',
  responses: [
    { question_id: 'citizenship', answer: true },
    { question_id: 'prior_bankruptcy', answer: false },
    { question_id: 'litigation', answer: 'None' }
  ],
  submitted_at: new Date().toISOString()
});

// Record acknowledgment with tracking
await api.legalDisclosures.acknowledge('disclosure-123', {
  acknowledged: true,
  acknowledged_at: new Date().toISOString(),
  ip_address: '192.168.1.100',
  user_agent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)...',
  additional_info: {
    signature_method: 'electronic',
    device_type: 'desktop'
  }
});

// Check compliance before loan submission
const isCompliant = await api.legalDisclosures.checkCompliance('loan-123');
if (!isCompliant) {
  const pending = await api.legalDisclosures.getPending('loan-123');
  console.log('Pending disclosures:', pending);
}
```

### Property Valuation Tracking

```typescript
// Record professional appraisal
await api.propertyDetails.recordValuation({
  property_id: 'property-123',
  valuation_date: new Date().toISOString(),
  valuation_type: 'appraisal',
  value: 7250000,
  methodology: 'Sales comparison approach',
  appraiser: 'Midwest Agricultural Appraisals LLC',
  notes: 'Based on recent comparable sales in Story County'
});

// Calculate total property value including improvements
const totalValue = await api.propertyDetails.calculateTotalValue('property-123');
console.log('Total property value:', totalValue);

// Validate property information completeness
const validation = await api.propertyDetails.validateCompleteness('property-123');
if (!validation.isComplete) {
  console.log('Missing fields:', validation.missingFields);
  console.log('Warnings:', validation.warnings);
}
```