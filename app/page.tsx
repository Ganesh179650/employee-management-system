import { Suspense } from "react";
import EmployeeForm from "@/components/EmployeeForm";
import EmployeeDirectory from "@/components/EmployeeDirectory";
import { loadEmployees } from "@/lib/employees";
import { connection } from "next/server";
import type { Employee } from "@/lib/employee-types";

async function EmployeeList() {
  await connection();
  const employees: Employee[] = await loadEmployees();
  return <EmployeeDirectory employees={employees} />;
}

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center bg-zinc-50 px-4 py-12 font-sans dark:bg-zinc-950">
      <div className="w-full max-w-5xl">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Employee Management System
          </h1>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            Register new employees and manage your team directory.
          </p>
        </div>

        <div className="mt-10 flex justify-center">
          <EmployeeForm />
        </div>

        <div className="mt-12">
          <Suspense
            fallback={
              <div className="h-64 animate-pulse rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950" />
            }
          >
            <EmployeeList />
          </Suspense>
        </div>
      </div>
    </main>
  );
}
