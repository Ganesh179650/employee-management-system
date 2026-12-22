"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { DEPARTMENTS } from "@/lib/employee-types";

interface FieldErrors {
  [key: string]: string;
}

const inputClass =
  "w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100";

const labelClass = "mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300";

const errorClass = "mt-1 text-xs text-red-600 dark:text-red-400";

export default function EmployeeForm() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrors({});
    setFormError("");
    setSuccess("");
    setSubmitting(true);

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      department: (form.elements.namedItem("department") as HTMLSelectElement).value,
      role: (form.elements.namedItem("role") as HTMLInputElement).value,
      salary: Number((form.elements.namedItem("salary") as HTMLInputElement).value),
      joiningDate: (form.elements.namedItem("joiningDate") as HTMLInputElement).value,
    };

    try {
      const res = await fetch("/api/employees", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();

      if (!res.ok) {
        setErrors(json.fieldErrors ?? {});
        setFormError(json.error ?? "Something went wrong. Please try again.");
        return;
      }

      setSuccess(`Employee ${json.employee.id} registered successfully.`);
      form.reset();
      router.refresh();
    } catch {
      setFormError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="w-full max-w-xl rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
    >
      <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
        Register Employee
      </h2>

      {formError && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300">
          {formError}
        </div>
      )}
      {success && (
        <div className="mb-4 rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-700 dark:border-green-900 dark:bg-green-950 dark:text-green-300">
          {success}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>Full Name *</label>
          <input id="name" name="name" type="text" required className={inputClass} placeholder="Jane Doe" />
          {errors.name && <p className={errorClass}>{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>Email *</label>
          <input id="email" name="email" type="email" required className={inputClass} placeholder="jane@example.com" />
          {errors.email && <p className={errorClass}>{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="phone" className={labelClass}>Phone *</label>
          <input id="phone" name="phone" type="tel" required className={inputClass} placeholder="+1 555 123 4567" />
          {errors.phone && <p className={errorClass}>{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="department" className={labelClass}>Department *</label>
          <select id="department" name="department" required className={inputClass} defaultValue="">
            <option value="" disabled>Select department</option>
            {DEPARTMENTS.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
          {errors.department && <p className={errorClass}>{errors.department}</p>}
        </div>

        <div>
          <label htmlFor="role" className={labelClass}>Role *</label>
          <input id="role" name="role" type="text" required className={inputClass} placeholder="Software Engineer" />
          {errors.role && <p className={errorClass}>{errors.role}</p>}
        </div>

        <div>
          <label htmlFor="salary" className={labelClass}>Salary (USD) *</label>
          <input id="salary" name="salary" type="number" min="0" step="0.01" required className={inputClass} placeholder="75000" />
          {errors.salary && <p className={errorClass}>{errors.salary}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="joiningDate" className={labelClass}>Joining Date *</label>
          <input id="joiningDate" name="joiningDate" type="date" required className={inputClass} />
          {errors.joiningDate && <p className={errorClass}>{errors.joiningDate}</p>}
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? "Registering..." : "Register Employee"}
      </button>
    </form>
  );
}
