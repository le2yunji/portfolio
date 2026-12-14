# Portfolio Project Rules

## Stack

- React 19, TypeScript, Vite 8
- React Router Framework Mode with static prerendering
- CSS Modules and CSS custom properties
- Vitest and Testing Library
- pnpm

## Commands

- `pnpm dev`: local development
- `pnpm test`: tests
- `pnpm lint`: ESLint
- `pnpm typecheck`: route types and TypeScript
- `pnpm build`: static production build
- `pnpm check`: all required checks

## Conventions

- Use named exports for reusable components and helpers.
- Colocate component tests and CSS Modules with their components.
- Store project content under `app/content/projects/` using the shared project type.
- Use semantic HTML before ARIA and preserve a logical heading order.
- Use CSS variables from the design tokens instead of repeating raw colors and spacing.
- Add behavior with a failing test first.

## Boundaries

- Never commit secrets, `.env` files, build output, or unverified claims.
- Ask before adding runtime dependencies or changing deployment and analytics scope.
- Keep the site Korean-only. Blog and dark mode are backlog items, not first-release work.
- Do not add English support, a CMS, a contact form, authentication, or a database.

## Component Pattern

```tsx
type SectionHeadingProps = {
  eyebrow: string;
  title: string;
};

export function SectionHeading({ eyebrow, title }: SectionHeadingProps) {
  return (
    <header>
      <p>{eyebrow}</p>
      <h2>{title}</h2>
    </header>
  );
}
```
