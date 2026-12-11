# Padel Shuffle

Phone app for a padel Americano evening on one court: saved players with couples,
fair match shuffle, scoreboard with serve tracking, match timer and court clock,
schedule, standings and rules, in Romanian and English.

## Conventions

### Where things go

- `src/app/` – the app frame: shell, header, tab bar.
- `src/features/<screen>/` – one folder per screen (match, players, …): its components and `types.ts`.
- `src/ui/` – generic building blocks (Button, Card, Toast). They know nothing about padel.
- `src/shared/` – plain helpers and hooks used by several features (`time.ts`).
- `src/i18n/` – translations. `Lang` lives here.

### Files

- One main idea per file. Small helpers only that file uses can stay in it.
- Component files: PascalCase, named after the main component (`ConfirmBox.tsx`).
- Collections and non-component code: lowercase (`icons.tsx`, `time.ts`, `types.ts`).
- Tests sit next to the file they test: `time.ts` → `time.test.ts`.

### Components

- Written as arrow functions: `export const Card = (...) => ...`.
- Imports, in this order:
  1. packages (`react`, `react-i18next`)
  2. our own files, from far to near (`../../shared`, `../../ui`, …)
  3. files from the same folder (`./types`) last

### Text

- Never write UI text in a component. Use `t('key')` and add the key to both `en.json` and `ro.json`.
- Placeholders use i18next's double braces with a name: `"Match {{number}}"`, called as `t('matchN', { number })`.
- `|` inside a text means a line break (court diagram labels).

### Styling (Tailwind)

- Colours, text sizes, radii and variants are named in `src/index.css`.
- A value used in 2+ places with the same meaning gets a name there.
- Square brackets `[…]` only for one-off values or layout math.
- Typecheck doesn't catch class typos: hover the class in VS Code to check it exists.

### Habits

- Comments explain _why_, not _what_.
- Don't build ahead: no props, options or types until a screen uses them.
- Before committing: `npm run typecheck`, `npm run lint`, `npm test`, `npm run format`.
- Commit right after each finished step, so changes don't get mixed.
- Commit messages: `type(scope): what changed`, e.g. `feat(match): …`, `refactor(ui): …`.
