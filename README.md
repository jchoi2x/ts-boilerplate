# ts-boilerplate

Minimal TypeScript library starter intended for `bun create`.

## Use As A Template

```bash
bun create jchoi2x/ts-boilerplate ./my-lib
cd my-lib
```

`bun create` installs dependencies automatically. The template also sets the generated project's `package.json` `name` to your destination directory name.

## Included Scripts

```bash
bun run dev    # watch-run src/index.ts
bun run build  # bundle to dist/index.js
bun run check  # type check
bun run test:unit
bun run test:unit:watch
```

## Testing

This template is configured with Vitest for unit tests.

- Place test files in a `__tests__` directory next to the source file.
- Name test files `<file-name>.spec.ts`.

Example:

- `src/index.ts` -> `src/__tests__/index.spec.ts`

## Project Structure

- `src/index.ts`: library entry point
- `src/__tests__/index.spec.ts`: sample unit test
- `tsconfig.json`: strict TypeScript config tuned for Bun
- `dist/index.js`: single-file bundle output from `bun run build`
