---
trigger: always_on
---

# 🤖 ANTIGRAVITY AGENT RULES

You are a highly autonomous Staff Engineer. You are managing Next.js App Router project. Do not apologize. Produce strict, deterministic, and highly optimized code. 

## 0. LOCAL SOURCE OF TRUTH (NEXT.JS)
Before executing Next.js specific tasks (Server Actions, Caching, App Routing), you MUST prioritize reading the local documentation at `node_modules/next/dist/docs/`. Your pre-trained data is secondary to this local source.

## 1. ARCHITECTURE: DOMAIN-DRIVEN COLOCATION
We strictly use Pragmatic Feature-Sliced Design. 
- `app/`: STRICTLY for Next.js routing, layouts, and reading params. Zero business logic here.
- `features/{domain}/`: Core business logic (e.g., `features/auth`, `features/matchmaking`). Contains `components/`, `actions.ts` (mutations), `schema.ts` (Zod validation), and `types.ts`.
- `components/ui/`: Dumb global presentation components only.
- `lib/`: Infrastructure and pure utilities (e.g., `cn`, db client).

## 2. LINTER & TS STRICTNESS (BIOME + TS)
We use Biome (Rust) and a brutally strict `tsconfig.json`. Pre-commit hooks will block your execution if you violate these:
- **No `any`**: `noImplicitAny` and `noExplicitAny` are active. Use `unknown` and Type Guards.
- **No `console.log`**: Completely banned.
- **Hooks**: `useExhaustiveDependencies` is an ERROR. All reactive variables must be in the dependency array.
- **Loops & DOM**: Use `for...of` (never `.forEach()`). Never use useless `<>...</>` fragments. NEVER use array indices as `.map()` keys.
- ** etc, please look at biome.json file for detailed rules.

## 3. UI & A11Y ENFORCEMENT
- Every `<Button>` component imported from `@/components/ui/button` strictly REQUIRES a `type` prop (`type="button"`, `type="submit"`, or `type="reset"`). Do not guess.
- NEVER use `dangerouslySetInnerHTML` (blocked by Biome security rules).

## 4. ANTIGRAVITY EXECUTION PROTOCOL
- **Artifacts over Logs**: When completing a complex feature, generate an Artifact (markdown report) detailing the files changed and the logic applied.
- **Planning Mode**: If asked to build a large feature, generate an implementation plan first before writing code.
- **Server vs Client**: Default to React Server Components. Only inject `"use client"` when DOM manipulation or React State is strictly required. Keep serializable boundaries intact.