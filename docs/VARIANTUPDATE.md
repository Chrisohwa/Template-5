# UI Variant Update — Dark Mono Theme
### Replication Guide for Other Sites

This document captures every change made to the alphastack storefront during the dark mono theme overhaul.
Follow each section in order when applying the same changes to a new site.

---

## Design System Reference

All pages use a consistent dark mono design language. These are the core tokens — use them everywhere.

| Token | Value | Usage |
|-------|-------|-------|
| Page background | `#0d0e12` | All page `<main>` backgrounds |
| Card/image background | `#050608` | Product image frames, input fields |
| Border | `border-neutral-800/60` | All card and section borders |
| Border hover | `border-neutral-700/60` | Hover state on cards |
| Body text | `text-neutral-300` | Default readable text |
| Muted text | `text-neutral-500` | Labels, counts, secondary info |
| Dimmed text | `text-neutral-600` | Placeholder, disabled states |
| Active/highlight | `text-white` | Selected items, headings |
| Font family | `font-mono` | All labels, titles, prices |
| Label style | `text-[9px] font-black tracking-[0.3em] uppercase font-mono` | Section labels |
| Title style | `text-sm font-black tracking-[0.25em] uppercase font-mono` | Page/section headings |
| Button (primary) | `bg-white text-black text-[9px] font-black uppercase tracking-widest px-4 py-1.5` | CTA buttons |
| Button hover | `hover:bg-neutral-200` | Primary button hover |

---

## 1. Collections / NEW_DROPS Section

**File:** `src/components/new-components/Collections.tsx`

**What changed:** Replaced the light `#FAF9F6` product grid with a dark `NEW_DROPS` layout.

### Pattern

```tsx
// Section header
<div className="flex justify-between items-end mb-4 px-1 border-b border-neutral-800/80 pb-4">
  <h2 className="text-sm font-black tracking-[0.25em] text-white uppercase font-mono">
    NEW_DROPS
  </h2>
  <Link href="#" className="text-[10px] font-bold tracking-widest text-neutral-400 hover:text-white uppercase transition-colors">
    See All
  </Link>
</div>

// Product card
<div className="flex flex-col bg-transparent group">
  <div className="bg-[#050608] rounded-none aspect-[1.18/1] w-full relative overflow-hidden mb-3 border border-neutral-900/60 flex items-center justify-center p-4">
    <div className="relative w-full h-full transform group-hover:scale-[1.03] transition-transform duration-500 ease-out">
      <Image src={item.image} alt={item.title} fill className="object-contain" />
    </div>
  </div>
  <div className="flex justify-between items-start mb-3 px-0.5">
    <div>
      <h3 className="text-[11px] font-black tracking-widest text-neutral-200 uppercase font-mono">{item.title}</h3>
      <p className="text-[9px] text-neutral-500 tracking-wider uppercase font-semibold mt-0.5">{item.category}</p>
    </div>
    <span className="text-[11px] font-bold text-neutral-300 font-mono pt-0.5">{item.price}</span>
  </div>
  <div className="flex justify-end w-full">
    <button className="bg-white hover:bg-neutral-200 text-black text-[9px] font-black uppercase tracking-widest px-4 py-1.5 rounded-none transition-colors duration-200">
      Buy Now
    </button>
  </div>
</div>
```

### Key logic to preserve
- Map `getSlideProducts()` into a `drops` array before the return statement
- Wire "Buy Now" to `handleAddToCart(item.product)`
- Keep loading skeletons, notification toast, and all existing state logic

---

## 2. Category Listing Page (`/category`)

**File:** `src/components/PageFragments/MainCategoryContent.tsx`

**What changed:** Added a sticky sidebar + dark category grid replacing the old white card layout.

### Layout structure

```tsx
<section className="w-full text-white font-sans select-none">
  {/* Top bar */}
  <div className="flex justify-between items-center mb-5 pb-4 border-b border-neutral-800/60">
    <h1 className="text-sm font-black tracking-[0.25em] text-white uppercase font-mono">ALL_CATEGORIES</h1>
    <div className="flex items-center gap-3">
      <span className="text-[10px] font-bold tracking-widest text-neutral-500 uppercase font-mono">{count} categories</span>
      {/* Mobile browse button */}
    </div>
  </div>

  <div className="flex flex-col lg:flex-row gap-6">
    {/* Mobile sidebar overlay */}
    {/* Desktop sidebar — hidden lg:block w-[25%] */}
    {/* Main grid — flex-1 min-w-0 */}
  </div>
</section>
```

### Sidebar (reusable pattern)

```tsx
<aside className="w-full bg-[#0d0e12] border border-neutral-800/60 p-5 lg:sticky lg:top-24 lg:self-start">
  <p className="text-[9px] font-black tracking-[0.3em] text-neutral-600 uppercase font-mono mb-4">BROWSE</p>
  {/* Accordion with category Links */}
</aside>
```

### Category card

```tsx
<Link href={`/category/${convertToSlug(cat.name)}-${cat.id}`}
  className="group flex flex-col bg-[#0d0e12] border border-neutral-900/60 overflow-hidden hover:border-neutral-700/60 transition-colors duration-300">
  <div className="relative aspect-square w-full bg-[#050608] flex items-center justify-center p-4 overflow-hidden">
    {/* Image with group-hover:scale-[1.05] */}
    {/* Count badge: absolute top-2 left-2 bg-white text-black text-[8px] */}
  </div>
  <div className="px-3 py-2.5 border-t border-neutral-900/60">
    <h4 className="text-[10px] font-black tracking-widest uppercase text-neutral-400 group-hover:text-white transition-colors font-mono line-clamp-1" />
  </div>
</Link>
```

### Mobile sidebar overlay pattern (reuse on every page)

```tsx
{/* Trigger button */}
<button onClick={() => setMobileSidebarOpen(true)}
  className="flex items-center gap-1.5 lg:hidden text-[10px] font-black tracking-widest uppercase text-neutral-400 hover:text-white border border-neutral-800 px-3 py-1.5 transition-colors">
  <HiAdjustments size={14} /> Browse
</button>

{/* Overlay */}
<div className={`lg:hidden fixed inset-0 z-50 bg-black/70 transition-opacity ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
  <div className={`absolute left-0 top-0 bottom-0 w-72 overflow-y-auto transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"}`}>
    <div className="flex justify-between items-center px-5 pt-5 pb-2">
      <span className="text-[10px] font-black tracking-[0.3em] text-neutral-400 uppercase font-mono">LABEL</span>
      <button onClick={() => setOpen(false)} className="text-neutral-500 hover:text-white text-lg">✕</button>
    </div>
    {/* Sidebar content */}
  </div>
</div>
```

---

## 3. Category Detail Page (`/category/[slug]-[id]`)

**File:** `src/components/PageFragments/MainCategorySection.tsx`

**What changed:** Full two-column split layout with sticky filter sidebar and dark product grid.

### Accordion component (reusable)

```tsx
function Accordion({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-neutral-800/60 py-4">
      <button onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between text-left text-xs font-black tracking-[0.2em] text-neutral-300 uppercase font-mono">
        {title}
        {open ? <HiChevronUp className="text-neutral-500" /> : <HiChevronDown className="text-neutral-500" />}
      </button>
      {open && <div className="mt-3">{children}</div>}
    </div>
  );
}
```

### Sidebar filters

The sidebar contains 4 accordions:
1. **Categories** — `<Link>` to `/category/${convertToSlug(name)}-${id}`, active state from `categoryId` in pathname
2. **Price Range** — two number inputs (min/max), filters client-side
3. **Brand** — checkboxes, brands extracted as `product.name.split(" ")[0]`
4. **Customer Rating** — star buttons (4★, 3★, 2★, 1★ & up)

### Active category detection

```tsx
const pathname = usePathname();
const parts = pathname.split("-");
const categoryId = parts[parts.length - 1]; // last segment after final dash
```

### Category links in sidebar (navigate, don't filter client-side)

```tsx
<Link
  href={`/category/${convertToSlug(c.name)}-${c.id}`}
  className={activeCategoryId === c.id.toString() ? "text-white" : "text-neutral-500 hover:text-neutral-300"}
>
  {c.name}
</Link>
```

### Product card

```tsx
<div className="group relative flex flex-col bg-[#0d0e12] border border-neutral-900/60 overflow-hidden">
  <Link href={href} className="relative aspect-square w-full bg-[#050608] flex items-center justify-center p-4 overflow-hidden">
    {/* Image — group-hover:scale-[1.04] */}
    {/* Discount badge — absolute top-2 left-2 bg-white text-black text-[9px] */}
    {/* Wishlist — absolute top-2 right-2, AiOutlineHeart / AiFillHeart */}
    {/* Desktop hover CTA — translate-y-full group-hover:translate-y-0 hidden sm:block */}
  </Link>
  <div className="p-3 flex flex-col gap-2">
    {/* Title — line-clamp-2 text-[11px] font-mono uppercase */}
    {/* Price row — bold price + struck-through original + mobile CTA */}
  </div>
</div>
```

### Toolbar

```tsx
<div className="flex items-center justify-between mb-5 border-b border-neutral-800/60 pb-4">
  <div>
    <h1 className="text-sm font-black tracking-[0.2em] text-white uppercase font-mono">{categoryName}</h1>
    <p className="text-[10px] text-neutral-500 tracking-widest font-mono mt-0.5">{filtered.length} items found</p>
  </div>
  <select className="bg-[#0d0e12] border border-neutral-800 text-neutral-300 text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 outline-none focus:border-neutral-600 font-mono cursor-pointer">
    <option value="default">Sort By</option>
    <option value="popularity">Popularity</option>
    <option value="rating">Top Rated</option>
    <option value="price_asc">Lowest Price</option>
    <option value="price_desc">Highest Price</option>
  </select>
</div>
```

### Grid breakpoints

```
grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4
```

---

## 4. Contact Us Page (`/contact-us`)

**Files:**
- `src/app/contact-us/page.tsx`
- `src/app/contact-us/_components/ContactCards.tsx`

**What changed:** Replaced centered white card layout with a two-column dark split (info left, form right). The `ContactForm.tsx` component is no longer used separately — form logic was merged into `ContactCards.tsx`.

### Page layout

```tsx
<main className='bg-[#0d0e12] mx-auto w-full mt-32 md:mt-36 min-h-screen px-4 sm:px-6 lg:px-10 max-w-screen-xl pb-16'>
  <div className='flex justify-between items-end mb-10 pb-4 border-b border-neutral-800/60'>
    <h1 className='text-sm font-black tracking-[0.25em] text-white uppercase font-mono'>CONTACT_US</h1>
  </div>
  <ContactCards />
</main>
```

### ContactCards layout

> The contact form has been removed. `ContactCards` now renders only the info cards — no form, no Formik, no EmailJS.

```tsx
<div className="flex flex-col gap-6 w-full text-white font-sans max-w-2xl">
  {/* Hero card */}
  <div className="border border-neutral-800/60 bg-[#050608] p-6">
    <p className="text-[10px] font-black tracking-[0.3em] text-neutral-500 uppercase font-mono mb-3">GET IN TOUCH</p>
    <h2 className="text-lg font-black tracking-[0.15em] text-white uppercase font-mono leading-snug">WE'D LOVE TO<br/>HEAR FROM YOU</h2>
    <p className="text-[11px] text-neutral-500 tracking-wider mt-3 leading-relaxed font-mono">...</p>
  </div>

  {/* Contact info items */}
  {contactInfo.map(item => (
    <div key={item.id} className="flex items-start gap-4 border border-neutral-800/60 bg-[#0d0e12] p-5">
      <div className="text-neutral-400 mt-0.5 shrink-0">{item.icon}</div>
      <div>
        <p className="text-[9px] font-black tracking-[0.3em] text-neutral-600 uppercase font-mono mb-1">{item.label}</p>
        {/* Render as <a href="mailto:"> or <a href="tel:"> or plain <p> based on item.type */}
      </div>
    </div>
  ))}
</div>
```

### contactInfo data shape

```ts
const contactInfo = [
  { id: 1, label: "EMAIL",   value: "info@example.com",          type: "email", icon: <RxEnvelopeClosed size={16} /> },
  { id: 2, label: "PHONE",   value: "07030652603",               type: "tel",   icon: <FiPhoneCall size={16} /> },
  { id: 3, label: "ADDRESS", value: "2, Ademola Hammed street",  type: "text",  icon: <IoLocationOutline size={16} /> },
];
```

### Removed
- `ContactForm.tsx` is no longer rendered on this page
- All Formik, EmailJS, ClipLoader imports removed from `ContactCards.tsx`



---

## 5. FAQ Page (`/faq`)

**Files:**
- `src/app/faq/page.tsx`
- `src/components/Reusables/Accordion/FaqAccordion.tsx`

**What changed:** Replaced centered black page with a two-column layout — category filter sidebar left, accordion list right.

### Page layou

```tsx
<main className='bg-[#0d0e12] mx-auto w-full mt-32 md:mt-36 min-h-screen px-4 sm:px-6 lg:px-10 max-w-screen-xl pb-16'>
  <div className='flex justify-between items-end mb-10 pb-4 border-b border-neutral-800/60'>
    <h1 className='text-sm font-black tracking-[0.25em] text-white uppercase font-mono'>FAQ</h1>
    <span className='text-[10px] font-bold tracking-widest text-neutral-500 uppercase font-mono'>9 questions</span>
  </div>
  <FaqAccordion />
</main>
```

### FaqAccordion layout

```tsx
<div className="flex flex-col lg:flex-row gap-8 w-full text-white font-sans">
  {/* Left sidebar — lg:w-[25%] lg:sticky lg:top-24 lg:self-start */}
  {/* Right accordion list — flex-1 min-w-0 */}
</div>
```

### Sidebar — category filter

```tsx
<div className="border border-neutral-800/60 bg-[#0d0e12] p-5">
  <p className="text-[9px] font-black tracking-[0.3em] text-neutral-600 uppercase font-mono mb-4">CATEGORIES</p>
  <ul className="space-y-1.5">
    {categories.map(cat => (
      <button onClick={() => setActiveCategory(cat)}
        className={activeCategory === cat ? "text-white" : "text-neutral-600 hover:text-neutral-300"}>
        {activeCategory === cat && <span className="mr-2 text-neutral-500">▸</span>}
        {cat}
      </button>
    ))}
  </ul>
</div>

{/* CTA card below sidebar */}
<div className="border border-neutral-800/60 bg-[#050608] p-5 mt-4">
  <p className="text-[9px] font-black tracking-[0.3em] text-neutral-600 uppercase font-mono mb-2">STILL NEED HELP?</p>
  <a href="/contact-us" className="inline-block bg-white text-black text-[9px] font-black uppercase tracking-widest px-5 py-2 hover:bg-neutral-200 transition-colors">
    Contact Us
  </a>
</div>
```

### FAQ accordion item

```tsx
<div className={`border border-neutral-800/60 ${open ? "bg-[#050608]" : "bg-[#0d0e12]"} transition-colors duration-200`}>
  <button onClick={() => setOpen(!open)} className="w-full flex items-start justify-between gap-4 px-5 py-4 text-left group">
    <div className="flex items-start gap-4 flex-1 min-w-0">
      <span className="text-[9px] font-black text-neutral-700 font-mono tracking-widest pt-0.5 shrink-0 w-5">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="flex-1 min-w-0">
        <span className="text-[8px] font-black tracking-[0.25em] text-neutral-600 uppercase font-mono block mb-1">{item.category}</span>
        <span className="text-[11px] font-bold tracking-wide text-neutral-300 group-hover:text-white transition-colors font-mono uppercase leading-snug">{item.title}</span>
      </div>
    </div>
    <HiChevronDown className={`text-neutral-500 shrink-0 mt-1 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
  </button>
  {/* Answer — maxHeight transition */}
  <div style={{ maxHeight: open ? "200px" : "0", opacity: open ? 1 : 0 }}
    className="overflow-hidden transition-all duration-300 ease-in-out">
    <p className="px-5 pb-5 pl-14 text-[11px] text-neutral-500 font-mono leading-relaxed tracking-wide">{item.description}</p>
  </div>
</div>
```

### FAQ item data structure

Each FAQ item needs a `category` field added for the sidebar filter to work:

```ts
interface FaqItem {
  id: number;
  category: string; // e.g. "PROCESS" | "SHIPPING" | "PAYMENT" | "DELIVERY" | "WARRANTY" | "SUPPORT"
  title: string;
  description: string;
}
```

---

## 6. PaginationComponent — JSX to TSX Migration

**File:** `src/components/Reusables/PaginationComponent.tsx`

**What changed:** Converted from `.jsx` to `.tsx` with proper TypeScript interface. Delete the old `.jsx` file after creating the `.tsx`.

```tsx
"use client";
import React from "react";
import ReactPaginate from "react-paginate";

interface PaginationComponentProps {
  pageCount: number;
  onPageChange: (page: number) => void;
  forcePage?: number;
}

const PaginationComponent = ({ pageCount, onPageChange, forcePage = 0 }: PaginationComponentProps) => {
  return (
    <div className='flex flex-wrap justify-center bg-white w-full py-4'>
      <ReactPaginate
        pageCount={pageCount}
        marginPagesDisplayed={1}
        pageRangeDisplayed={3}
        onPageChange={(selected) => onPageChange(selected.selected + 1)}
        containerClassName='pagination'
        activeClassName='active'
        previousLabel='Prev'
        nextLabel='Next'
        forcePage={forcePage}
      />
    </div>
  );
};

export default PaginationComponent;
```

> **Important:** `PaginationComponent` internally adds `+1` to the page index before calling `onPageChange`. All consumers must accept `(page: number)` — do NOT add `+1` again at the call site.

### Update all consumers

Any file that previously used `(data: { selected: number }) => void` must be updated:

```tsx
// BEFORE (old ReactPaginate shape — wrong)
const handlePageChange = (data: { selected: number }) => {
  setCurrentPage(data.selected + 1);
};

// AFTER (new typed shape — correct)
const handlePageChange = (page: number) => {
  setCurrentPage(page);
};
```

Files to check when migrating:
- `src/app/user/my-orders/page.tsx`
- Any other page that uses `<PaginationComponent onPageChange={...} />`

---

## 7. Skeleton Loading Pattern

Use this dark skeleton pattern consistently across all pages:

```tsx
// Grid skeleton
<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
  {Array.from({ length: 8 }).map((_, i) => (
    <div key={i} className="animate-pulse">
      <div className="aspect-square bg-neutral-900 mb-2" />
      <div className="h-3 bg-neutral-900 rounded w-3/4 mb-1" />
      <div className="h-3 bg-neutral-900 rounded w-1/2" />
    </div>
  ))}
</div>
```

---

## 8. Empty State Pattern

```tsx
<div className="flex flex-col items-center justify-center min-h-[40vh] border border-neutral-800/60 gap-3">
  <span className="text-3xl">📦</span>
  <p className="text-[11px] font-black tracking-widest uppercase text-neutral-500 font-mono">
    No items found
  </p>
  <button className="text-[9px] font-black tracking-widest uppercase text-neutral-400 hover:text-white border border-neutral-800 px-4 py-1.5 transition-colors">
    Clear Filters
  </button>
</div>
```

---

## 9. Page Wrapper Pattern

Every revamped page uses this wrapper inside `<AppLayout>`:

```tsx
<main className='bg-[#0d0e12] mx-auto w-full mt-32 md:mt-36 min-h-screen px-4 sm:px-6 lg:px-10 max-w-screen-xl pb-16'>
  {/* Page header bar */}
  <div className='flex justify-between items-end mb-10 pb-4 border-b border-neutral-800/60'>
    <h1 className='text-sm font-black tracking-[0.25em] text-white uppercase font-mono'>PAGE_TITLE</h1>
    <span className='text-[10px] font-bold tracking-widest text-neutral-500 uppercase font-mono'>subtitle or count</span>
  </div>
  {/* Page content */}
</main>
```

---

## 10. Login Page (`/user/login`)

**Files:**
- `src/app/user/login/page.tsx`
- `src/components/Form/LoginForm.tsx`

**What changed:** Replaced light rounded card with a dark bordered panel. All auth logic preserved.

### Page wrapper

```tsx
<main className='min-h-screen flex items-center justify-center px-4 bg-[#0d0e12] pt-[60px]'>
  <LoginForm />
</main>
```

### Form card

```tsx
<div className="flex flex-col w-full max-w-md bg-[#0d0e12] border border-neutral-800/60 p-8">

  {/* Header */}
  <div className="mb-8 pb-5 border-b border-neutral-800/60">
    <p className="text-[9px] font-black tracking-[0.3em] text-neutral-600 uppercase font-mono mb-2">ACCOUNT ACCESS</p>
    <h1 className="text-xl font-black tracking-[0.2em] text-white uppercase font-mono">SIGN_IN</h1>
    <p className="text-[11px] text-neutral-500 font-mono mt-1 tracking-wide">Enter your credentials to continue</p>
  </div>

  {/* Fields, submit, links */}
</div>
```

### Input field pattern

```tsx
// Helper — reuse for every field
const inputClass = (touched, error) =>
  `w-full bg-[#050608] border ${
    touched && error ? "border-red-500/60" : "border-neutral-800"
  } text-neutral-300 text-[11px] px-3 py-3 outline-none focus:border-neutral-600 font-mono placeholder:text-neutral-700 transition-colors`;

// Label
<label className="text-[9px] font-black tracking-[0.25em] text-neutral-500 uppercase font-mono">
  Field Name <span className="text-red-500">*</span>
</label>

// Error
{touched && error && (
  <span className="text-[9px] text-red-500 font-mono">{error}</span>
)}
```

### Submit button

```tsx
<button
  type="submit"
  disabled={!formik.isValid || mutation.isLoading}
  className="w-full bg-white hover:bg-neutral-200 disabled:bg-neutral-800 disabled:text-neutral-600 text-black text-[10px] font-black uppercase tracking-widest py-3 transition-colors duration-200 font-mono flex items-center justify-center gap-2"
>
  {mutation.isLoading
    ? <><ImSpinner2 className="animate-spin" /> Signing in...</>
    : "Sign In"}
</button>
```

### Cross-link

```tsx
<p className="text-center text-[10px] text-neutral-600 font-mono tracking-wider">
  Don't have an account?{" "}
  <Link href="/user/register" className="text-neutral-300 hover:text-white transition-colors font-black">
    Register
  </Link>
</p>
```

### Key logic to preserve
- `useMutation` → `APICall(login, [value], true, true)`
- On success: `Cookies.set(AUTH_TOKEN_KEY)`, `Cookies.set(AUTH_EMAIL)`, `dispatch(authLogin(...))`, `queryClient.invalidateQueries("customer")`, `router.push("/")`
- On error: `FormToast({ message, success: false })`
- `GlobalLoader` rendered outside the card, receives `isPending` from `useTransition`

---

## 11. Register Page (`/user/register`)

**Files:**
- `src/app/user/register/page.tsx`
- `src/components/Form/RegisterForm.tsx`

**What changed:** Replaced light rounded card with a dark bordered panel. All registration logic preserved.

### Page wrapper

```tsx
<main className='min-h-screen flex items-center justify-center px-4 bg-[#0d0e12] pt-[150px] pb-16'>
  <RegisterForm />
</main>
```

### Form card

```tsx
<div className="flex flex-col w-full max-w-lg bg-[#0d0e12] border border-neutral-800/60 p-8">

  {/* Header */}
  <div className="mb-8 pb-5 border-b border-neutral-800/60">
    <p className="text-[9px] font-black tracking-[0.3em] text-neutral-600 uppercase font-mono mb-2">NEW ACCOUNT</p>
    <h1 className="text-xl font-black tracking-[0.2em] text-white uppercase font-mono">REGISTER</h1>
    <p className="text-[11px] text-neutral-500 font-mono mt-1 tracking-wide">Create your account to get started</p>
  </div>

  {/* Fields */}
</div>
```

### Field grid layout

```tsx
{/* Row 1 — First name + Last name */}
<div className="grid grid-cols-2 gap-4"> ... </div>

{/* Row 2 — Username + Email */}
<div className="grid grid-cols-2 gap-4"> ... </div>

{/* Row 3 — Password full width */}
<div className="flex flex-col gap-1.5"> ... </div>
```

### Submit button

```tsx
<button
  type="submit"
  disabled={!formik.isValid || signUpMutation.isLoading}
  className="w-full bg-white hover:bg-neutral-200 disabled:bg-neutral-800 disabled:text-neutral-600 text-black text-[10px] font-black uppercase tracking-widest py-3 transition-colors duration-200 font-mono flex items-center justify-center gap-2"
>
  {signUpMutation.isLoading
    ? <><ImSpinner2 className="animate-spin" /> Creating account...</>
    : "Create Account"}
</button>
```

### Cross-link

```tsx
<p className="text-center text-[10px] text-neutral-600 font-mono tracking-wider">
  Already have an account?{" "}
  <Link href="/user/login" className="text-neutral-300 hover:text-white transition-colors font-black">
    Sign In
  </Link>
</p>
```

### Key logic to preserve
- `useMutation` → `APICall(register, value, true, true)`
- On success: `Cookies.set(AUTH_TOKEN_KEY)`, `Cookies.set(AUTH_EMAIL)`, `FormToast(...)`, `formik.resetForm()`, `router.push("/user/dashboard")`
- On error: `FormToast({ message, success: false })`
- `TextInput` component used for all fields — pass `showPasswordIcon`, `showPassword`, `togglePasswordVisibility` props on the password field
- Same `inputClass` helper as login for consistent error border styling

---

## Checklist — Applying to a New Site

- [ ] Replace all `bg-white` / `bg-gray-*` page backgrounds with `bg-[#0d0e12]`
- [ ] Replace all card backgrounds with `bg-[#0d0e12]` and image frames with `bg-[#050608]`
- [ ] Replace all `border-gray-*` with `border-neutral-800/60`
- [ ] Replace all `text-gray-*` headings with `text-white` / `text-neutral-300` / `text-neutral-500`
- [ ] Replace all `rounded-2xl` / `rounded-3xl` cards with `rounded-none` (sharp edges)
- [ ] Add `font-mono` and `uppercase tracking-widest` to all labels and titles
- [ ] Convert `PaginationComponent.jsx` → `.tsx` and delete the `.jsx`
- [ ] Update all `onPageChange` handlers to accept `(page: number)` not `({ selected: number })`
- [ ] Add sticky sidebar (25% width) to all listing/category pages
- [ ] Use `<Link>` not `<button>` for category navigation in sidebars
- [ ] Add mobile sidebar overlay with `fixed inset-0 z-50` pattern
- [ ] Replace all `animate-pulse bg-gray-100` skeletons with `bg-neutral-900`
- [ ] Merge `ContactForm.tsx` logic into `ContactCards.tsx` (single file)
- [ ] Remove contact form entirely — `ContactCards.tsx` renders info cards only
- [ ] Add `category` field to all FAQ items for sidebar filtering
- [ ] Replace login/register card `bg-white sm:shadow-lg sm:rounded-xl` with `bg-[#0d0e12] border border-neutral-800/60`
- [ ] Replace login/register page background `bg-gray-900` with `bg-[#0d0e12]`
- [ ] Replace all form inputs `bg-white border-gray-300 rounded-md` with `bg-[#050608] border-neutral-800 rounded-none font-mono`
- [ ] Add `inputClass` helper for conditional red border on validation errors
- [ ] Replace submit button `bg-primary-100 rounded-md` with `bg-white text-black rounded-none` + `disabled:bg-neutral-800`
- [ ] Replace form heading `text-primary-100 font-semibold` with `font-black tracking-[0.2em] uppercase font-mono`
- [ ] Add header section with label + title + subtitle separated by `border-b border-neutral-800/60`
- [ ] Replace cross-links (`Sign up` / `Log in`) with mono styled `<Link>` components
