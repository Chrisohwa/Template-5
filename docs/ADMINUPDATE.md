# Admin Dashboard Fix — Session Log

## What Was Fixed

### 1. Dashboard crash on DB connection timeout

**File:** `src/app/admin/(protected)/dashboard/page.tsx`

**Problem:**
The admin dashboard API (`/api/admin/dashboard`) returns HTTP 500 when the database is unreachable (connection timeout). The `useQuery` fetch handler was using:

```ts
queryFn: () => fetch("/api/admin/dashboard").then((r) => r.json()),
```

`fetch` does not throw on non-2xx responses — it resolves with the error JSON body (`{ message: "Server error" }`). So `data` became `{ message: "Server error" }` (truthy), bypassed the `if (error || !data)` guard, and crashed at:

```ts
data.totalOrders.toLocaleString() // totalOrders is undefined → TypeError
```

**Fix:**
Throw inside the `queryFn` when the response is not OK so `react-query` correctly sets `error`:

```ts
queryFn: () =>
  fetch("/api/admin/dashboard").then((r) => {
    if (!r.ok) throw new Error("Failed");
    return r.json();
  }),
```

Now when the DB is down, the `if (error || !data)` check catches it and renders:
```
Failed to load dashboard data.
```
instead of crashing.

---

### 2. Unused import / variable cleanup

**File:** `src/app/admin/(protected)/dashboard/page.tsx`

- Removed unused `import type { Metadata } from "next"`
- Removed unused `label` destructuring in `statusOrder.map(({ key, label }) => ...)` → changed to `({ key })`

---

## Reusable Prompt

Use the following prompt when applying these same fixes to another project folder:

---

> In this Next.js project, the admin dashboard page at `src/app/admin/(protected)/dashboard/page.tsx` uses `useQuery` from `@tanstack/react-query` to fetch from `/api/admin/dashboard`.
>
> The current `queryFn` is:
> ```ts
> queryFn: () => fetch("/api/admin/dashboard").then((r) => r.json()),
> ```
>
> This does not throw on HTTP error responses (e.g. 500), so when the database is unreachable, `data` receives the error JSON object and the page crashes trying to call `.toLocaleString()` on undefined fields.
>
> Please:
> 1. Update the `queryFn` to throw when `!r.ok` so react-query properly sets the `error` state.
> 2. Remove any unused imports (e.g. `Metadata` from `next`) and unused destructured variables (e.g. `label` in `statusOrder.map`) to clear TypeScript hints.
> 3. The existing `if (error || !data)` guard should display a fallback message — do not remove it.

---

## Related Files

| File | Change |
|------|--------|
| `src/app/admin/(protected)/dashboard/page.tsx` | Fixed `queryFn` to throw on non-OK, removed unused `Metadata` import and `label` destructuring |
| `src/app/api/admin/dashboard/route.ts` | No change — already has try/catch returning 500 on DB error |
| `src/lib/db.ts` | Pool config tightened in previous session (`connectionTimeoutMillis: 3000`, `max: 10`, `idleTimeoutMillis: 10000`) |
