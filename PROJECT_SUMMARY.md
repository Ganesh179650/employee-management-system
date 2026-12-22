# Project Summary — How Git and GitHub Were Used

## Overview

This project was developed using a disciplined Git workflow on GitHub. Every
feature was built on its own branch, reviewed through a Pull Request, and
merged back into `main` — producing a clean, auditable history.

## Repository Setup

- `git init` created the repository with `main` as the default branch.
- `.gitignore` excludes `node_modules`, `.next`, `.env*`, log files, OS files,
  and `data/employees.json` (runtime data is never committed).
- The repository lives at
  <https://github.com/Ganesh179650/employee-management-system> (public).

## Branching & Feature Workflow

Each feature followed the same cycle:

1. `git checkout main && git pull` — start from an up-to-date `main`
2. `git checkout -b feature/<name>` — create a dedicated branch
3. Make **2–4 small commits** per branch using **Conventional Commits**
   (`feat:`, `fix:`, `docs:`, `chore:`), testing (lint + build + live API
   calls) before each commit
4. `git push -u origin feature/<name>` — publish the branch
5. Open a **Pull Request** on GitHub with a summary and test plan
6. **Merge with a merge commit** (`gh pr merge --merge`) — preserving the
   feature branch topology in history
7. `git checkout main && git pull` — sync local `main`

Branches used:

| Branch                        | PR | Commits |
| ----------------------------- | -- | ------- |
| `feature/register-employee`   | #1 | 3       |
| `feature/list-employees`      | #2 | 2       |
| `feature/update-employee`     | #3 | 3       |
| `feature/delete-employee`     | #4 | 3       |
| `docs/project-documentation`  | #5 | docs    |

## Good Practices Followed

- **Small, focused commits** — each commit does one thing and passes lint/build
- **No history rewriting** — no rebasing, squashing, force-pushing, or
  backdating; every commit reflects real work in real time
- **Merge commits over squash** — the graph shows exactly how features landed
- **Branches retained** — feature branches were kept on GitHub (not deleted)
  so reviewers can inspect them
- **Server-side validation** — the API is the source of truth; the UI mirrors
  it for UX but never trusts the client
- **Secrets hygiene** — no credentials or runtime data committed to git

## Outcome

The result is a linear-looking `main` history with four merge commits, each
pointing to a fully reviewed feature branch — easy for a reviewer to follow
from `git log --oneline --graph --all`.
