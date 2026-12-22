export interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  role: string;
  salary: number;
  joiningDate: string; // ISO date (YYYY-MM-DD)
}

export interface EmployeeInput {
  name: string;
  email: string;
  phone: string;
  department: string;
  role: string;
  salary: number;
  joiningDate: string;
}

export const DEPARTMENTS = [
  "Engineering",
  "HR",
  "Sales",
  "Marketing",
  "Finance",
  "Operations",
] as const;
