export interface ValidationIssue { path: string; code: string; message: string }
export interface ValidationResult { structurallyValid: boolean; requiresHumanReview: true; issues: ValidationIssue[] }
export function validatePlan(plan: unknown): ValidationResult;

export function summarizePlanStructure(plan:unknown):ValidationResult & {summary:null|{trainingDays:number;availableDays:number;sessionCount:number;exerciseEntries:number;plannedSets:number;byDay:{day:number;sessions:number;exerciseEntries:number;plannedSets:number}[];scope:string}};
