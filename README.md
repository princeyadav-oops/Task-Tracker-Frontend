# Multi-Tenant SaaS Task Tracker — React Frontend

A modern React + TypeScript + Tailwind CSS frontend application consuming the Multi-Tenant Task Tracker Express API.

---

## 🌟 Key Features

1. **Auth & JWT Session Persistence**:
   - Token & User session stored in `localStorage` and rehydrated on load.
   - Axios interceptor attaches `Authorization: Bearer <token>` to all request headers.
   - Automatic 401 response handling redirects expired sessions to `/login`.

2. **Role-Based UI & Route Guards**:
   - `<ProtectedRoute allowedRoles={[...]}>` gates page access by decoded JWT role.
   - **ADMIN**: User Management page (`/users`) for role changes, full task CRUD, assignment controls.
   - **MANAGER**: Full task CRUD, team task view, comment threads.
   - **MEMBER**: View assigned tasks only (`/tasks`), status update dropdown only, comment posting.

3. **Multi-Tenant Experience**:
   - Data is strictly isolated by the backend; tenant context and ID are shown in the header.

---

## 🚀 Quick Start & Running Locally

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Environment Variables
Ensure `.env` contains the backend API base URL:
```env
VITE_API_BASE_URL=http://localhost:4000/api
```

### 3. Start Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🔑 Pre-seeded Demo Accounts

Use these accounts to test role-based UI behavior against the backend:

| Tenant | Role | Email | Password |
| :--- | :--- | :--- | :--- |
| **Company A** | Admin | `admin@companya.com` | `password123` |
| **Company A** | Manager | `manager@companya.com` | `password123` |
| **Company A** | Member | `member@companya.com` | `password123` |
| **Company B** | Admin | `admin@companyb.com` | `password123` |
| **Company B** | Manager | `manager@companyb.com` | `password123` |
| **Company B** | Member | `member@companyb.com` | `password123` |
