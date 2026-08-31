# Judge Simulator — Claude Guidelines

Behavioral and project-specific guidelines for working in this codebase.

---

## Karpathy Skills

Behavioral guidelines to reduce common LLM coding mistakes.

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

### 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them — don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

### 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

### 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:
- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it — don't delete it.

When your changes create orphans:
- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

Every changed line should trace directly to the user's request.

### 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:
- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

For multi-step tasks, state a brief plan:
```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
```

Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.

---

## Project-Specific Guidelines

### Folder Structure

| Path | Purpose |
|------|---------|
| `src/components/` | Reusable UI components (e.g. SpriteSheetLoader, TauriTitleBar) |
| `src/hooks/` | Custom React hooks (e.g. usePixelHitDetection) |
| `src/pages/` | Page-level route components |
| `public/` | Static assets: images, audio samples |

### TypeScript Standards

- Every variable, prop, and function parameter must have an explicit type — never use `any`.
- Prefer reusing existing components and custom hooks before creating new ones.

### Component & Style Rules

- Use MUI components only — do not use raw HTML elements.
  - `<div>` → `<Stack>` or `<Box>`
  - `<span>` → `<Typography>`
  - `<button>` → `<Button>`
  - `<img>` → MUI `<Box component="img">` or equivalent
- Apply styles via MUI component props or the `sx` prop — no raw `style={{}}` objects.

### Comments & Documentation

- **File header:** The first line of every file must be an English comment describing the file's purpose.
  ```ts
  // Displays the main game courtroom with animated sprites and dialogue flow
  ```
- **Section comments:** Add an English comment before each logical block of code describing what it does and why.

### Linting

After completing all changes, run:
```bash
npm run lint
```

Fix all lint errors before considering the task done.
