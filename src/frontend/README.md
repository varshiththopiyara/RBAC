# Exit Management — Frontend

React + Vite + shadcn/ui frontend for the Express backend in `../` (src/).

## Run

```bash
cd src/frontend
npm install
npm run dev     # http://localhost:5173
```

## Structure

```
src/
  containers/   logic: state, validation, API calls, navigation. Each renders one page.
  pages/        UI only: receive everything via props, no API calls or business state.
  components/
    ui/         shadcn components (generated: `npx shadcn@latest add <name>`)
    common/     shared presentational pieces (PageHeader, StatusBadge, FormField...)
    layout/     AppLayout (sidebar + top bar)
  services/api.js   the single seam to the backend (currently mocked)
  mocks/db.js       in-memory mock data used during the UI phase
  context/          AuthContext (token, user, mustChangePassword in localStorage)
  routes/           AppRoutes + role/password guards
  constants/        roles, sidebar navigation, exit questionnaire questions
```

## Routes

| Path | Role | Backend endpoint |
| --- | --- | --- |
| /login, /register | public | POST /api/auth/login, /register |
| /change-password | any signed-in | PATCH /api/auth/change-password |
| /employee | employee | GET /api/resignations/my |
| /employee/resign | employee | POST /api/resignations |
| /employee/exit-questionnaire | employee | POST /api/user/responses |
| /hr | hr | GET /api/hr/dashboard/stats |
| /hr/resignations, /admin/resignations | hr, admin | GET /api/resignations, PATCH /:id/review |
| /hr/exit-responses | hr | GET /api/admin/exit_responses |
| /admin/hr/create | admin | POST /api/admin/hr/create |

## UI phase: mock accounts

The login page lists mock accounts (any password works):
`employee@test.com`, `hr@test.com`, `admin@test.com`, and `newhr@test.com` (forced password change).

## Integration (next step)

Replace the bodies in `src/services/api.js` with axios calls against `http://localhost:5000/api`,
attaching `Authorization: Bearer <token>` from the stored session. Containers and pages shouldn't need changes.
Then remove `src/mocks/` and the `DEMO_ACCOUNTS` list in `LoginContainer.jsx`.
