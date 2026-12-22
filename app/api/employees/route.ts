import { NextResponse } from "next/server";
import {
  addEmployee,
  filterEmployees,
  loadEmployees,
  validateEmployee,
  type EmployeeInput,
} from "@/lib/employees";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const employees = await loadEmployees();
  const filtered = filterEmployees(employees, {
    q: searchParams.get("q") ?? undefined,
    department: searchParams.get("department") ?? undefined,
  });
  return NextResponse.json({ employees: filtered, total: filtered.length });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const { errors, value } = validateEmployee(body as Partial<EmployeeInput>);
  if (!value) {
    return NextResponse.json(
      { error: "Validation failed.", fieldErrors: errors },
      { status: 400 },
    );
  }

  const result = await addEmployee(value);
  if (result.error) {
    return NextResponse.json(
      { error: result.error, fieldErrors: result.fieldErrors },
      { status: 409 },
    );
  }

  return NextResponse.json({ employee: result.employee }, { status: 201 });
}
