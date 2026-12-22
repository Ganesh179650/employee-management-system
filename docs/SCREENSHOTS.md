# Screenshot Checklist

Capture each screenshot below and save it into `docs/screenshots/` with the
filename shown. Commit them on the `docs/project-documentation` branch.

> Tip: run `npm run dev` in a second terminal for the app screenshots.

## Git commands (terminal)

| # | Screenshot | Exact command / page | Save as |
| - | ---------- | -------------------- | ------- |
| 1 | Working tree status | `git status` | `01-git-status.png` |
| 2 | All branches | `git branch -a` | `02-git-branch-a.png` |
| 3 | Commit graph | `git log --oneline --graph --all` | `03-git-log-graph.png` |
| 4 | A single commit | `git show ea2e6e8` (or any feature commit) | `04-git-show-commit.png` |
| 5 | Push output | `git push` (shows "Everything up-to-date") or re-run `git push -u origin docs/project-documentation` | `05-git-push.png` |

## GitHub (browser)

| # | Screenshot | Exact page | Save as |
| - | ---------- | ---------- | ------- |
| 6 | Repository home | https://github.com/Ganesh179650/employee-management-system | `06-repo-home.png` |
| 7 | Branches list | https://github.com/Ganesh179650/employee-management-system/branches | `07-repo-branches.png` |
| 8 | Pull Requests list | https://github.com/Ganesh179650/employee-management-system/pulls | `08-pull-requests.png` |
| 9 | A merged PR | https://github.com/Ganesh179650/employee-management-system/pull/4 | `09-merged-pr.png` |

## Running app (browser, `npm run dev`)

| # | Screenshot | How to get it | Save as |
| - | ---------- | ------------- | ------- |
| 10 | Register form | Home page, empty form visible | `10-app-register-form.png` |
| 11 | Employee list | After registering 2+ employees | `11-app-employee-list.png` |
| 12 | Search/filter | Type in search box or pick a department | `12-app-search-filter.png` |
| 13 | Edit dialog | Click **Edit** on a row | `13-app-edit-dialog.png` |
| 14 | Delete dialog | Click **Delete** on a row | `14-app-delete-dialog.png` |

> Take screenshot **14 last** if possible — and re-take `03-git-log-graph.png`
> **after the final docs merge** so the graph includes the documentation PR.
