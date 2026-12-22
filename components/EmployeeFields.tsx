"use client";

import { DEPARTMENTS } from "@/lib/employee-types";
import type { Employee } from "@/lib/employee-types";

const inputClass =
  "w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100";

const labelClass = "mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300";

const errorClass = "mt-1 text-xs text-red-600 dark:text-red-400";

export interface FieldErrors {
  [key: string]: string;
}

interface EmployeeFieldsProps {
  errors: FieldErrors;
  defaultValues?: Partial<Employee>;
}

export default function EmployeeFields({ errors, defaultValues }: EmployeeFieldsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div>
        <label htmlFor="name" className={labelClass}>Full Name *</label>
        <input id="name" name="name" type="text" required className={inputClass} placeholder="Jane Doe" defaultValue={defaultValues?.name} />
        {errors.name && <p className={errorClass}>{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>Email *</label>
        <input id="email" name="email" type="email" required className={inputClass} placeholder="jane@example.com" defaultValue={defaultValues?.email} />
        {errors.email && <p className={errorClass}>{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="phone" className={labelClass}>Phone *</label>
        <input id="phone" name="phone" type="tel" required className={inputClass} placeholder="+1 555 123 4567" defaultValue={defaultValues?.phone} />
        {errors.phone && <p className={errorClass}>{errors.phone}</p>}
      </div>

      <div>
        <label htmlFor="department" className={labelClass}>Department *</label>
        <select id="department" name="department" required className={inputClass} defaultValue={defaultValues?.department ?? ""}>
          <option value="" disabled>Select department</option>
          {DEPARTMENTS.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
        {errors.department && <p className={errorClass}>{errors.department}</p>}
      </div>

      <div>
        <label htmlFor="role" className={labelClass}>Role *</label>
        <input id="role" name="role" type="text" required className={inputClass} placeholder="Software Engineer" defaultValue={defaultValues?.role} />
        {errors.role && <p className={errorClass}>{errors.role}</p>}
      </div>

      <div>
        <label htmlFor="salary" className={labelClass}>Salary (USD) *</label>
        <input id="salary" name="salary" type="number" min="0" step="0.01" required className={inputClass} placeholder="75000" defaultValue={defaultValues?.salary} />
        {errors.salary && <p className={errorClass}>{errors.salary}</p>}
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="joiningDate" className={labelClass}>Joining Date *</label>
        <input id="joiningDate" name="joiningDate" type="date" required className={inputClass} defaultValue={defaultValues?.joiningDate} />
        {errors.joiningDate && <p className={errorClass}>{errors.joiningDate}</p>}
      </div>
    </div>
  );
}
