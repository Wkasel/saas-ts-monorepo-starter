/**
 * Shared types used across the API client
 */

/**
 * Workflow type for loan routing
 */
export type WorkflowType = 'compeer' | 'farmermac';

/**
 * Application stages
 */
export type ApplicationStage =
  | 'draft'
  | 'borrower_info'
  | 'address_info'
  | 'financial_info'
  | 'property_info'
  | 'review'
  | 'submitted';

/**
 * JSON types for database columns
 */
export type JsonValue =
  | string
  | number
  | boolean
  | null
  | JsonObject
  | JsonArray;
export type JsonObject = { [key: string]: JsonValue };
export type JsonArray = JsonValue[];

/**
 * Session data types
 */
export type SessionData = JsonObject;
export type SessionMetadata = JsonObject;
