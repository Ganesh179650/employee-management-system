import { NextResponse } from "next/server";
import {
  deleteEmployee,
  updateEmployee,
  validateEmployee,
  type EmployeeInput,
} from "@/lib/employees";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PUT(request: Request, context: RouteContext) {
  const { id } = await context.params;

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

  const result = await updateEmployee(id, value);
  if (result.error) {
    const status = result.error === "Employee not found." ? 404 : 409;
    return NextResponse.json(
      { error: result.error, fieldErrors: result.fieldErrors },
      { status },
    );
  }

  return NextResponse.json({ employee: result.employee });
}

export async function DELETE(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  const deleted = await deleteEmployee(id);
  if (!deleted) {
    return NextResponse.json({ error: "Employee not found." }, { status: 404 });
  }
  return NextResponse.json({ deleted: true });
}
