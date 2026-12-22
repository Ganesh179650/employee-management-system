import { promises as fs } from "fs";
import path from "path";
import { DEPARTMENTS } from "./employee-types";
import type { Employee, EmployeeInput } from "./employee-types";

export { DEPARTMENTS };
export type { Employee, EmployeeInput };

const DATA_FILE = path.join(process.cwd(), "data", "employees.json");

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d][\d\s()-]{6,19}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export async function loadEmployees(): Promise<Employee[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw err;
  }
}

async function saveEmployees(employees: Employee[]): Promise<void> {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(employees, null, 2) + "\n", "utf8");
}

export function validateEmployee(
  input: Partial<EmployeeInput>,
): { errors: Record<string, string>; value?: EmployeeInput } {
  const errors: Record<string, string> = {};

  const name = typeof input.name === "string" ? input.name.trim() : "";
  if (!name) errors.name = "Name is required.";
  else if (name.length < 2 || name.length > 100)
    errors.name = "Name must be between 2 and 100 characters.";

  const email = typeof input.email === "string" ? input.email.trim().toLowerCase() : "";
  if (!email) errors.email = "Email is required.";
  else if (!EMAIL_RE.test(email)) errors.email = "Enter a valid email address.";

  const phone = typeof input.phone === "string" ? input.phone.trim() : "";
  if (!phone) errors.phone = "Phone number is required.";
  else if (!PHONE_RE.test(phone) || phone.replace(/\D/g, "").length < 7)
    errors.phone = "Enter a valid phone number (7-15 digits).";

  const department = typeof input.department === "string" ? input.department : "";
  if (!department) errors.department = "Department is required.";
  else if (!DEPARTMENTS.includes(department as (typeof DEPARTMENTS)[number]))
    errors.department = "Select a valid department.";

  const role = typeof input.role === "string" ? input.role.trim() : "";
  if (!role) errors.role = "Role is required.";
  else if (role.length > 100) errors.role = "Role must be at most 100 characters.";

  const salary = typeof input.salary === "number" ? input.salary : NaN;
  if (!Number.isFinite(salary) || salary <= 0)
    errors.salary = "Salary must be a positive number.";
  else if (salary > 100_000_000) errors.salary = "Salary is too large.";

  const joiningDate = typeof input.joiningDate === "string" ? input.joiningDate : "";
  if (!joiningDate) errors.joiningDate = "Joining date is required.";
  else if (!DATE_RE.test(joiningDate) || Number.isNaN(Date.parse(joiningDate)))
    errors.joiningDate = "Enter a valid date (YYYY-MM-DD).";
  else if (joiningDate > new Date().toISOString().slice(0, 10))
    errors.joiningDate = "Joining date cannot be in the future.";

  if (Object.keys(errors).length > 0) return { errors };

  return {
    errors,
    value: { name, email, phone, department, role, salary, joiningDate },
  };
}

export interface EmployeeQuery {
  q?: string;
  department?: string;
}

export function filterEmployees(
  employees: Employee[],
  query: EmployeeQuery,
): Employee[] {
  const q = query.q?.trim().toLowerCase() ?? "";
  const department = query.department?.trim() ?? "";

  return employees.filter((e) => {
    if (department && e.department !== department) return false;
    if (!q) return true;
    return [e.id, e.name, e.email, e.role, e.department]
      .join(" ")
      .toLowerCase()
      .includes(q);
  });
}

function nextId(employees: Employee[]): string {
  const max = employees.reduce((acc, e) => {
    const n = parseInt(e.id.replace(/\D/g, ""), 10);
    return Number.isFinite(n) ? Math.max(acc, n) : acc;
  }, 0);
  return `EMP-${String(max + 1).padStart(4, "0")}`;
}

export async function addEmployee(
  input: EmployeeInput,
): Promise<{ employee?: Employee; error?: string; fieldErrors?: Record<string, string> }> {
  const employees = await loadEmployees();

  if (employees.some((e) => e.email.toLowerCase() === input.email.toLowerCase())) {
    return { error: "An employee with this email already exists.", fieldErrors: { email: "Email is already registered." } };
  }

  const employee: Employee = { id: nextId(employees), ...input };
  employees.push(employee);
  await saveEmployees(employees);
  return { employee };
}

export async function updateEmployee(
  id: string,
  input: EmployeeInput,
): Promise<{ employee?: Employee; error?: string; fieldErrors?: Record<string, string> }> {
  const employees = await loadEmployees();
  const index = employees.findIndex((e) => e.id === id);
  if (index === -1) return { error: "Employee not found." };

  const duplicate = employees.find(
    (e) => e.id !== id && e.email.toLowerCase() === input.email.toLowerCase(),
  );
  if (duplicate) {
    return {
      error: "An employee with this email already exists.",
      fieldErrors: { email: "Email is already registered." },
    };
  }

  const employee: Employee = { id, ...input };
  employees[index] = employee;
  await saveEmployees(employees);
  return { employee };
}

export async function deleteEmployee(id: string): Promise<boolean> {
  const employees = await loadEmployees();
  const next = employees.filter((e) => e.id !== id);
  if (next.length === employees.length) return false;
  await saveEmployees(next);
  return true;
}
