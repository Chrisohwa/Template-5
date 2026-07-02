# Final Update — Session Log & Reusable Prompts

All changes made in this session, written as prompts you can paste directly into any project agent.

**Status key:** ✅ Done | 🔧 User action required

---

## 1. Fix Turbopack cache lock / ChunkLoadError on dev server 🔧

**Problem:** Browser throws `ChunkLoadError: Failed to load chunk` and terminal logs `Persisting failed: Another write batch or compaction is already active`. Caused by multiple `next dev` processes running simultaneously and competing over the `.next` cache.

**Reusable Prompt:**
> Kill all running Node processes, delete the `.next` build cache folder, then restart the dev server with a single instance. On Windows PowerShell:
> ```
> Stop-Process -Name "node" -Force -ErrorAction SilentlyContinue
> Remove-Item -Recurse -Force ".next" -ErrorAction SilentlyContinue
> ```
> Then run `npm run dev` once. Do a hard refresh in the browser (`Ctrl+Shift+R`).

---

## 2. Fix admin dashboard crash when API returns 500 ✅

**Files:** `src/app/admin/(protected)/dashboard/page.tsx`

**Problem:** The `useQuery` fetch handler used `fetch(url).then(r => r.json())`. When the API returns HTTP 500 (e.g. DB is down), `fetch` does NOT throw — it resolves with the error JSON body. This makes `data` truthy, bypasses the `if (error || !data)` guard, and crashes when the page tries to call `.toLocaleString()` on `undefined` fields.

**Reusable Prompt:**
> In the admin dashboard page, the `useQuery` `queryFn` must throw on non-OK HTTP responses so that react-query correctly sets the `error` state. Update it from:
> ```ts
> queryFn: () => fetch("/api/admin/dashboard").then((r) => r.json()),
> ```
> To:
> ```ts
> queryFn: () => fetch("/api/admin/dashboard").then((r) => {
>   if (!r.ok) throw new Error("Failed");
>   return r.json();
> }),
> ```
> The existing `if (error || !data)` guard will then show the fallback message instead of crashing. Also remove any unused imports (e.g. `Metadata` from `next`) and unused destructured variables flagged by TypeScript hints.

---

## 3. Redesign the Contact Us page — dark theme, no form ✅

**Files:**
- `src/app/contact-us/page.tsx`
- `src/app/contact-us/_components/ContactCards.tsx`
- `src/components/Cards/ContactCard.tsx`

**What was done:**
- Removed the contact form entirely from the page
- Applied the project's cyberpunk/navy dark theme using brand tokens
- Contact cards redesigned as vertical dark cards with icon + label + value
- Page sections: hero header → 3 contact cards grid → business hours panel → response time strip

**Reusable Prompt:**
> Redesign the contact-us page at `src/app/contact-us/page.tsx` using a dark theme. Remove the contact form entirely. The page should have:
>
> 1. A hero header section (`bg-surface border-b border-gray-700`) with a small accent label in `text-primary-400`, a large uppercase `font-mono` heading, and a subtitle in `text-gray-400`
> 2. A 3-column grid of contact info cards — Email, Phone, Location — each as a vertical dark card (`bg-brand-light border border-gray-700 rounded-2xl p-6`) with an icon container, a small `text-primary-400 uppercase tracking-widest font-mono` label, and white value text. Email and phone values should be anchor tags with `href="mailto:..."` and `href="tel:..."`.
> 3. A business hours panel (`bg-panel border border-gray-700 rounded-2xl`) showing Mon–Fri, Saturday, Sunday hours in a 3-column grid
> 4. A response time strip at the bottom (`bg-surface border-t border-gray-700`)
>
> Use these color tokens from `tailwind.config.ts`: `bg-brand-navy` (page bg), `bg-surface` (header/strip), `bg-brand-light` (cards), `bg-panel` (hours), `border-gray-700` (all borders), `text-primary-400` (accent/icons), `text-gray-400` (body text), `text-white` (values/headings).

---

## 4. Category page — stay on same page when selecting a category ✅

**Files:**
- `src/components/PageFragments/MainCategoryContent.tsx`
- `src/components/PageFragments/MainCategorySection.tsx`

**Problem:** Clicking a category card navigated to `/category/[id]` (a separate page). The user wanted the `/category` page to re-render with the selected category's products inline, without any navigation.

**What was done:**
- `MainCategorySection.tsx` — added three optional props: `categoryId?: string`, `onBack?: () => void`, `onCategorySelect?: (id: string) => void`. When props are provided (embedded mode), the component uses the passed `categoryId` instead of parsing from `usePathname()`, shows a "← All Categories" button instead of `<Back />`, and sidebar categories call `onCategorySelect` instead of `<Link>` navigation. Backward compatible — still works standalone on `/category/[id]` with no props.
- `MainCategoryContent.tsx` — fully rewritten: holds `selectedCategoryId` state. Category cards changed from `<Link>` to `<button onClick>`. When a category is selected, renders `<MainCategorySection categoryId={...} onBack={...} onCategorySelect={...} />` inline instead of navigating.

**Reusable Prompt:**
> The category listing page currently navigates to a new URL when a category is clicked. Refactor it so the page stays at `/category` and only the product list re-renders.
>
> Step 1 — In the product listing component, add optional props:
> ```ts
> interface Props { categoryId?: string; onBack?: () => void; onCategorySelect?: (id: string) => void; }
> ```
> Resolve the active category ID as: `const categoryId = propCategoryId ?? (extract from usePathname())`. In the sidebar, if `onCategorySelect` is provided, render category items as `<button onClick={() => onCategorySelect(id)}>` instead of `<Link>`. For the back button, render `<button onClick={onBack}>← All Categories</button>` if `onBack` is provided, else the existing `<Back />` component. This keeps the component backward compatible with the `/category/[id]` standalone route.
>
> Step 2 — In the category grid component, add state:
> ```ts
> const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
> ```
> Change category cards from `<Link href="...">` to `<button onClick={() => setSelectedCategoryId(id)}>`. When `selectedCategoryId !== null`, render the product listing component with `categoryId`, `onBack`, and `onCategorySelect` props. When `selectedCategoryId === null`, render the category grid.

---

## 5. Category page — permanent sidebar that never changes ✅

**Files:** `src/components/PageFragments/MainCategoryContent.tsx`

**Problem:** The sidebar was switching between a "category list" view and a "filter panel" view when toggling between the category grid and product listing — two different sidebars using the same visual style, which felt inconsistent and confusing.

**What was done:**
- Extracted a permanent `CategorySidebar` component that always shows the category list and never changes regardless of which view is active
- Moved all product filters (sort, price range) to a **horizontal toolbar above the product grid**
- Sidebar has: "All" button + list of categories, each as a button. Active category gets `bg-white text-black` styling, inactive gets `text-neutral-500 hover:text-white hover:bg-neutral-900`
- Filter toolbar has: sort pill buttons + a "Price Filter" toggle that expands an inline price range row above the grid
- Mobile: hamburger icon opens the category sidebar as a fixed overlay drawer

**Reusable Prompt:**
> The category page has two sidebars that switch between each other — one shows categories, the other shows product filters. Refactor so:
>
> 1. Extract a `CategorySidebar` component that only shows the category list. Categories are `<button>` elements — active gets `bg-white text-black`, inactive gets `text-neutral-500 hover:text-white hover:bg-neutral-900`. Include an "All" option at the top that resets to the full category grid. Mount this sidebar permanently inside the layout so it never unmounts or changes.
> 2. When a category is selected and products are shown, put all filter controls in a **horizontal toolbar above the product grid** — not the sidebar. Sort options are small pill buttons with `text-[9px] font-black uppercase tracking-widest font-mono border` styling. Price range goes behind a "Price Filter" toggle button that expands an inline filter row when clicked.
> 3. Make the sidebar `sticky top-24 self-start` with `max-h-[calc(100vh-7rem)] overflow-y-auto` so it stays in view and scrolls independently when there are many categories.
> 4. On mobile, hide the sidebar and open it via a hamburger icon (`HiMenuAlt2`) as a fixed overlay drawer (`fixed inset-0 z-50 bg-black/80` backdrop, inner panel `w-64 bg-[#0d0e12] border-r border-neutral-800`).

---

## 6. Wider sidebar + thin scrollbar site-wide ✅

**Files:**
- `src/components/PageFragments/MainCategoryContent.tsx`
- `styles/index.css`

**What was done:**
- Sidebar width increased from `w-52` (208px) to `w-64` (256px)
- Global thin scrollbar added to `styles/index.css`: 4px wide, transparent track, `#2B2F40` thumb, rounded corners, brightens slightly on hover. `scrollbar-width: thin` added for Firefox support.

**Reusable Prompt:**
> Add a thin, barely-visible custom scrollbar site-wide. In the global CSS file add to the `*` selector:
> ```css
> scrollbar-width: thin;
> scrollbar-color: #2B2F40 transparent;
> ```
> And add these rules globally:
> ```css
> ::-webkit-scrollbar { width: 4px; height: 4px; }
> ::-webkit-scrollbar-track { background: transparent; }
> ::-webkit-scrollbar-thumb { background: #2B2F40; border-radius: 99px; }
> ::-webkit-scrollbar-thumb:hover { background: #414659; }
> ```
> For a specific scrollable element you can scope it with Tailwind arbitrary variants instead of touching the CSS file:
> ```
> [&::-webkit-scrollbar]:w-[3px] [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-neutral-800 [&::-webkit-scrollbar-thumb]:rounded-full
> ```

---

## 7. Fix currency switch error ✅

**Files:**
- `utils/endpoints.ts`
- `src/components/Navbars/Header.tsx`

**Problem:** Switching currency threw an error and nothing happened. `fetchExchangeRate` called `res.json()` without checking `res.ok` first — if the exchange rate endpoint returned a non-200 response (HTML 404, network error, etc.), `JSON.parse` threw a SyntaxError. This propagated through `APICall` and `handleCurrencyChange` showed "Currency switch failed" toast. The currency never switched.

**What was done:**
- `fetchExchangeRate` now checks `res.ok` before calling `.json()` and validates the returned rate
- Added a fallback to the free public API `api.exchangerate-api.com/v4/latest/{from}` when the primary endpoint fails — no API key required
- `handleCurrencyChange` in Header rewritten: NGN switches immediately with rate 1 (no fetch needed); other currencies try to fetch the rate but always dispatch `setBaseCurrency` and show success toast regardless of whether the rate fetch succeeded

**Reusable Prompt:**
> The currency switch in `Header.tsx` errors out when the exchange rate API is unavailable. Fix it in two steps:
>
> Step 1 — In `utils/endpoints.ts`, update `fetchExchangeRate` to check `res.ok` before parsing, validate the returned rate, and fall back to a free public API when the primary fails:
> ```ts
> export async function fetchExchangeRate(from: string, to: string): Promise<number> {
>   try {
>     const res = await fetch(`${primaryUrl}?baseCurrencyCode=${from}&destinationCurrencyCode=${to}`);
>     if (res.ok) {
>       const data = await res.json();
>       if (data.rate && !isNaN(data.rate)) return data.rate;
>     }
>   } catch {}
>   // Fallback: free public API
>   const res = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`, { cache: "no-store" });
>   if (!res.ok) throw new Error("Exchange rate unavailable");
>   const data = await res.json();
>   const rate = data?.rates?.[to];
>   if (!rate || isNaN(rate)) throw new Error(`No rate for ${to}`);
>   return rate;
> }
> ```
>
> Step 2 — In `handleCurrencyChange`, never let a failed rate fetch block the currency switch:
> ```ts
> if (code === "NGN") {
>   dispatch(setExchangeRate(1));
>   dispatch(setBaseCurrency(selectedObj));
>   return;
> }
> try {
>   const rate = await fetchExchangeRate("NGN", code);
>   dispatch(setExchangeRate(rate));
> } catch {
>   dispatch(setExchangeRate(1)); // fallback: switch symbol only
> }
> dispatch(setBaseCurrency(selectedObj));
> FormToast({ message: `Switched to ${code}`, success: true });
> ```

---

## 8. Fix home page product prices not updating on currency switch ✅

**Files:** `src/components/new-components/Collections.tsx`

**Problem:** Product prices on the home page did not change when the currency was switched. The `drops` array built each price as a static string `NGN${parseFloat(product.price).toFixed(2)}` — this was computed once at render with a hardcoded "NGN" prefix and never read from Redux, so the exchange rate and currency symbol updates had no effect.

**What was done:**
- Imported `useAppSelector` from `../hooks`
- Pulled `exchangeRate` and `baseCurrency` from the Redux currency slice inside the component
- Changed the price string from `NGN${price.toFixed(2)}` to `` `${baseCurrency.symbol}${(parseFloat(product.price) * exchangeRate).toFixed(2)}` ``
- Now whenever the currency slice updates (on switch), React re-renders the component and all prices recalculate automatically

**Reusable Prompt:**
> A product card component shows prices as a hardcoded string like `` `NGN${price.toFixed(2)}` `` and prices don't update when the currency is switched. Fix it by reading from the Redux currency slice instead:
> ```ts
> const { exchangeRate, baseCurrency } = useAppSelector((state) => state.currency);
> // Then when building the price display:
> price: `${baseCurrency.symbol}${(parseFloat(product.price) * exchangeRate).toFixed(2)}`
> ```
> This ensures the component re-renders whenever the currency slice changes and the price reflects both the correct symbol and the converted amount.

---

## 9. Redesign cart page ✅

**Files:**
- `src/app/cart/page.tsx`
- `src/components/PageFragments/ShoopingCartReview.tsx`
- `src/components/PageFragments/CheckoutSummarySection.tsx`

**Problem:** The cart page had a minimal layout — `ShoopingCartReview` showed only a heading with `<ProductTable />` commented out, and `CheckoutSummarySection` had a light theme with white backgrounds, light text, and a blue button that didn't match the rest of the site.

**What was done:**
- `ShoopingCartReview.tsx` — full rewrite: dark `bg-[#0d0e12]` cart items list with product image, name, inline qty stepper (−/+), line price, trash remove button. Empty state with "Browse Products" CTA. "Clear All" button in header row.
- `CheckoutSummarySection.tsx` — full rewrite: dark sticky panel showing each line item by name × qty, subtotal, shipping note, total, white "Proceed to Checkout" button with arrow, secure badge at bottom.
- `cart/page.tsx` — updated layout: dark `CART` heading, `flex-col xl:flex-row` layout, `xl:w-80` fixed-width summary sidebar, `AppMenu` added.

**Reusable Prompt:**
> Redesign the cart page to match a dark cyberpunk theme. The layout should be `flex-col xl:flex-row` with the item list taking `flex-1` and the summary in a fixed `xl:w-80` sidebar. Cart items should show product image (`bg-[#050608]` container), name, a square qty stepper using `−`/`+` buttons with `border border-neutral-800 bg-[#050608]`, line price with `FormatMoney2`, and a trash icon to remove. The summary sidebar uses `bg-[#0d0e12] border border-neutral-800 p-6 sticky top-28`, lists each item name × qty with price, shows subtotal and total using `FormatMoney2`, and has a `bg-white text-black` CTA button. Empty state should show a bag icon, a message, and a "Browse Products" link.

---

## 10. Redesign checkout page ✅

**Files:** `src/app/checkout/component/CheckoutInfoForm.tsx`

**Problem:** Several elements in the checkout form still had light/white styles from the original design: payment method radio buttons used `bg-white border-gray-100`, the Total Payable amount was `text-gray-900` (invisible on dark bg), the divider was `bg-gray-100`, the `react-select` dropdowns had a white background with light-colored options.

**What was done:**
- Payment method radio buttons: unchecked → `bg-[#050608] border-neutral-800`, checked → `bg-neutral-800 border-white`. Labels changed to `font-mono text-white/text-neutral-500`.
- Total Payable text: `text-gray-900` → `text-white`
- Divider: `bg-gray-100` → `bg-neutral-800`
- Shipping text: `text-gray-500` → `text-neutral-500`, shipping note → `text-blue-400`
- `customSelectStyles`: full dark overhaul — dark control background (`#0d0d10`), dark menu dropdown, white selected text, dark option hover

**Reusable Prompt:**
> The checkout form has light-theme remnants. Apply these dark fixes: (1) Payment radio options: replace `bg-white border-gray-100 hover:border-gray-200` with `bg-[#050608] border-neutral-800 hover:border-neutral-700` unchecked, `bg-neutral-800 border-white` checked. (2) Replace `text-gray-900` total with `text-white`. (3) Replace `bg-gray-100` divider with `bg-neutral-800`. (4) For `react-select` dark styles use: `control` → `background: "#0d0d10", border: "1px solid #404040"`, `menu` → `background: "#0d0d10", border: "1px solid #404040"`, `option` → `background: isSelected ? "#fff" : isFocused ? "#1a1a1f" : "transparent"`, `color: isSelected ? "#000" : "#d4d4d4"`, `singleValue` → `color: "#fff"`.

---

## 11. Replace cart sidebar drawer with centered modal ✅

**Files:**
- `src/components/Tables/ProductTable.tsx`
- `src/components/Navbars/Header.tsx`

**Problem:** The cart opened as a `rc-drawer` sliding in from the right side. The design was light-themed (white backgrounds, gray text) and inconsistent with the rest of the dark site.

**What was done:**
- `ProductTable.tsx` — full dark redesign: `bg-[#0d0e12]` panel, `font-mono` uppercase tracking throughout, compact square qty stepper, `FiX` close button, white "Proceed to Checkout" button with arrow, `bg-[#080a0d]` footer for contrast, secure badge.
- `Header.tsx` — replaced `<Drawer placement="right">` with a centered modal: `fixed inset-0 z-[200]` overlay, `bg-black/75 backdrop-blur-sm` backdrop (click to close), `max-w-lg` centered panel. Removed the `rc-drawer` import.

**Reusable Prompt:**
> Replace a `rc-drawer` sliding cart with a centered modal overlay. In the header, swap `<Drawer open={isCartOpen} placement="right">` for:
> ```tsx
> {isCartOpen && (
>   <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6">
>     <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={onCloseCart} />
>     <div className="relative z-10 w-full max-w-lg border border-neutral-800 shadow-2xl">
>       <ProductTable onClose={onCloseCart} />
>     </div>
>   </div>
> )}
> ```
> Redesign `ProductTable` to use `bg-[#0d0e12]` with `max-h-[85vh] flex flex-col` so it scrolls internally. Header with `FiX` close button, `flex-1 overflow-y-auto` items section, sticky `bg-[#080a0d]` footer with totals and a `bg-white text-black` checkout CTA.

---

## Color Token Reference (AlphaBridge Cyberpunk Dark Theme)

| Token | Hex | Use |
|---|---|---|
| `bg-brand-navy` | `#0D0E15` | Main page background |
| `bg-surface` | `#12131A` | Hero sections, strips |
| `bg-brand-light` | `#1F2335` | Cards, panels |
| `bg-panel` | `#161925` | Secondary panels |
| `border-gray-700` | `#2B2F40` | All borders |
| `text-primary-400` | `#00B8FF` | Accent labels, icons |
| `text-primary-100` | `#E000FF` | Neon pink highlight |
| `text-gray-400` | `#8F95B2` | Body / muted text |
| `text-white` | `#FFFFFF` | Headings, values |
| `bg-[#0d0e12]` | `#0D0E12` | Dark product cards |
| `bg-[#050608]` | `#050608` | Darkest inputs / image backgrounds |
