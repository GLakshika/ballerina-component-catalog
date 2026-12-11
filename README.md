# Ballerina Integrator Component Catalog

A React and TypeScript catalog of reusable field components for Ballerina Integrator. Browse the component types, inspect their props and supported constraints, and try each component in the live example.

## Components

- `string` — text input with required, length, and pattern constraints.
- `int` — integer input with minimum and maximum constraints.
- `float` — floating-point input with minimum and maximum constraints.
- `decimal` — precision-preserving decimal input represented as a string.
- `byte` — integer input restricted to 0–255.
- `boolean` — checkbox input.
- `enum` — select input for a finite set of string options.

## Development

```sh
npm install
npm run dev
```

Build the production bundle with `npm run build`. Run the component tests with `npm run test:run`.

## Adding a component

1. Define its field configuration in `src/types/FieldDefinitions.ts`.
2. Implement the controlled field in `src/components/` and export it as a default component.
3. Add its metadata in `src/metadata/componentMetadata.ts`.
4. Register it in `src/catalog/componentRegistry.tsx` and add a sample field and icon in `src/catalog/CatalogPage.tsx`.
5. Add component tests alongside the implementation.

The catalog uses Inter throughout. Component examples are rendered from their field configuration, and validation is shared through `src/utils/validation.ts`.
