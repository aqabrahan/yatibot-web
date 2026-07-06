export interface Requirement {
  item: string;
  detail?: string;
  required: boolean;
}

export interface Step {
  order: number;
  title: string;
  description: string;
}

export interface ProcedureVariant {
  level: "MUNICIPAL" | "DEPARTAMENTAL";
  municipality?: string | null;
  department: string;
  extraRequirements?: Requirement[] | null;
  requirementsOverride?: Requirement[] | null;
  stepsOverride?: Step[] | null;
  estimatedCost?: number | null;
  estimatedTime?: string | null;
  officialUrl?: string | null;
  tips?: string[];
  notes?: string | null;
  lastVerifiedAt?: string | null;
}

export interface Procedure {
  name: string;
  slug: string;
  institution: string;
  category: string;
  scope: "NACIONAL" | "DEPARTAMENTAL" | "MUNICIPAL";
  description: string;
  requirements: Requirement[];
  steps: Step[];
  estimatedCost?: number | null;
  currency?: string;
  estimatedTime?: string | null;
  officialUrl?: string | null;
  tips?: string[];
  lastVerifiedAt?: string | null;
  variants?: ProcedureVariant[];
}
