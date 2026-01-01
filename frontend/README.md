This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

# Component Naming Conventions

## 📁 Top-Level Structure

```txt
components/
├── ui/          # Reusable, design-system components
├── patterns/    # Reusable composition patterns
├── features/    # Domain / business-specific components
├── pages/       # Route-level components
└── providers/   # Contexts and global wrappers
```

---

## 🧩 Folder Responsibilities

### `ui/`

**Pure UI components with no business logic**

- Reusable across the entire application
- No knowledge of domains (penal, users, etc.)
- Accept data only via props

Examples:

- `Button`
- `Modal`
- `Icon`
- `Dropdown`

```txt
ui/
├── Button/
├── Modal/
└── Tooltip/
```

---

### `patterns/`

**Reusable UI compositions**

- Built from `ui` components
- Still domain-agnostic
- Solve common layout or interaction patterns

Examples:

- `TreeView`
- `CollapsibleList`
- `FormLayout`

```txt
patterns/
├── TreeView/
└── NavigationMenu/
```

---

### `features/`

**Domain-specific components**

- Tied to a business concept
- May include logic, state, and domain terminology
- Not intended for reuse outside their domain

Examples:

- Penal code navigation
- User management
- Payments

```txt
features/
└── penal/
    ├── PenalCodeTree/
    ├── PenalBookNode/
    └── PenalChapterList/
```

---

### `pages/`

**Route-level components**

- Represent full screens or routes
- Compose multiple feature components
- Contain minimal UI logic

Examples:

- `HomePage`
- `PenalExplorerPage`

---

### `providers/`

**Global context and application wrappers**

- React Context providers
- Theme, auth, modal, or domain providers

Examples:

- `ModalProvider`
- `PenalContext`

---

## 🏷️ Component Naming Rules

### 1. Use **PascalCase**

```ts
PenalCodeTree.tsx;
ModalProvider.tsx;
```

---

### 2. Use **singular names**

```txt
Button ❌ Buttons
ChapterNode ❌ ChapterNodes
```

---

### 3. Name by **responsibility**, not structure

Avoid vague names:

- ❌ `Item`
- ❌ `Wrapper`
- ❌ `Component`

Prefer explicit names:

- ✅ `PenalChapterNode`
- ✅ `NavigationItem`
- ✅ `TreeBranch`

---

### 4. Folder = Component

Each component lives in its own folder:

```txt
PenalCodeTree/
├── PenalCodeTree.tsx
├── PenalCodeTree.types.ts
├── PenalCodeTree.styles.ts
└── index.ts
```

---

### 5. Domain prefix for feature components

Feature components **must be prefixed** with their domain name:

```txt
PenalBookNode
PenalChapterList
PenalSectionView
```

This prevents naming collisions and improves clarity.

---

## 🚫 What We Avoid

- Atomic design folders (`atoms`, `molecules`, `organisms`)
- Generic component names
- Mixing UI components with business logic
- Cross-domain reuse of feature components

---

## 🧠 Decision Guide

| Question                       | Location     |
| ------------------------------ | ------------ |
| Is it purely visual?           | `ui/`        |
| Is it a reusable composition?  | `patterns/`  |
| Does it know business rules?   | `features/`  |
| Is it a full page/route?       | `pages/`     |
| Is it global state or context? | `providers/` |

---
