import EmployeeForm from "@/components/EmployeeForm";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center bg-zinc-50 px-4 py-12 font-sans dark:bg-zinc-950">
      <div className="w-full max-w-xl text-center">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Employee Management System
        </h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Register a new employee to get started.
        </p>
      </div>
      <div className="mt-8 flex w-full justify-center">
        <EmployeeForm />
      </div>
    </main>
  );
}
