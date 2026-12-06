export interface ValidationIssue { path: string; code: string; message: string }
export interface ValidationResult { structurallyValid: boolean; requiresHumanReview: true; issues: ValidationIssue[] }
export function validatePlan(plan: unknown): ValidationResult;
