# Employee Management System

A full-stack web application for registering, viewing, updating, and deleting
employees. Built with **Next.js (App Router)**, **TypeScript**, and
**Tailwind CSS**, with employees persisted to a JSON file — no database
required.

## Features

- **Register employees** — auto-generated ID (`EMP-0001`, ...), name, email,
  phone, department, role, salary, and joining date
- **Employee directory** — searchable table with a department filter
- **Update employees** — edit any field via a modal dialog
- **Delete employees** — confirmation dialog before removal
- **Validation** — client-side HTML5 checks plus server-side validation on
  every API call (required fields, email/phone/date formats, positive salary,
  non-future joining date, unique email)
- **Error & empty states** — per-field error messages, form-level alerts,
  "no employees" and "no matches" states
- **Responsive UI** — works on mobile and desktop, with dark-mode aware styling

## Tech Stack

| Layer    | Technology                              |
| -------- | --------------------------------------- |
| Framework| Next.js 16 (App Router, Turbopack)      |
| Language | TypeScript                              |
| Styling  | Tailwind CSS v4                         |
| Storage  | JSON file (`data/employees.json`)       |
| API      | Next.js Route Handlers (`app/api/...`)  |

## Getting Started

### Prerequisites

- Node.js 20+ and npm

### Setup

```bash
git clone https://github.com/Ganesh179650/employee-management-system.git
cd employee-management-system
npm install
```

The app creates `data/employees.json` automatically on first write. To start
with sample data, create the file manually:

```bash
mkdir -p data
echo '[]' > data/employees.json
```

Note: `data/employees.json` is intentionally **git-ignored** (runtime data is
not committed).

### Run

```bash
npm run dev      # development server → http://localhost:3000
npm run build    # production build
npm start        # serve the production build
npm run lint     # ESLint
```

## API

| Method | Endpoint                  | Description                                  |
| ------ | ------------------------- | -------------------------------------------- |
| GET    | `/api/employees`          | List employees (`?q=` search, `?department=`)|
| POST   | `/api/employees`          | Register a new employee                      |
| PUT    | `/api/employees/:id`      | Update an employee                           |
| DELETE | `/api/employees/:id`      | Delete an employee                           |

Validation errors return `400` with a `fieldErrors` map; duplicate emails
return `409`; unknown IDs return `404`.

## Folder Structure

```
├── app/
│   ├── api/employees/
│   │   ├── route.ts            # GET (list/filter), POST (register)
│   │   └── [id]/route.ts       # PUT (update), DELETE (delete)
│   ├── layout.tsx              # Root layout + metadata
│   └── page.tsx                # Home: form + employee directory
├── components/
│   ├── EmployeeForm.tsx        # Registration form (client)
│   ├── EmployeeFields.tsx      # Shared form fields (register + edit)
│   ├── EmployeeDirectory.tsx   # Searchable/filterable table
│   ├── EditEmployeeDialog.tsx  # Edit modal
│   └── DeleteEmployeeDialog.tsx# Delete confirmation modal
├── lib/
│   ├── employees.ts            # Storage, validation, CRUD (server-only)
│   └── employee-types.ts       # Types + departments (client-safe)
├── data/
│   └── employees.json          # Runtime storage (git-ignored)
└── docs/
    └── SCREENSHOTS.md          # Screenshot checklist for submission
```

## Branching Strategy

Git Flow-inspired feature-branch workflow. All work happens on short-lived
branches cut from an up-to-date `main`; each feature ships through a Pull
Request merged with a **merge commit** (no squash, no force-push).

| Branch                        | Contents                                   |
| ----------------------------- | ------------------------------------------ |
| `main`                        | Production-ready code                      |
| `feature/register-employee`   | Registration form, validation, JSON store  |
| `feature/list-employees`      | Directory table, search, dept. filter      |
| `feature/update-employee`     | Edit dialog, PUT endpoint                  |
| `feature/delete-employee`     | Delete dialog, DELETE endpoint             |
| `docs/project-documentation`  | README, summary, screenshot checklist      |

Commits follow [Conventional Commits](https://www.conventionalcommits.org/)
(`feat:`, `fix:`, `docs:`, `chore:`).

## Screenshots

See [`docs/SCREENSHOTS.md`](docs/SCREENSHOTS.md) for the full checklist of
screenshots to capture (git commands, GitHub pages, and the running app), and
[`docs/screenshots/`](docs/screenshots/) for the committed image files.
