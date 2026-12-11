# Ballerina Integrator Component Catalog

A React and TypeScript catalog of Ballerina Integrator components. Browse field components by Ballerina data type, inspect their props and constraints, try the live field examples, and review Ballerina examples for control flow components.

## Components

- `string` — text input with required, length, and pattern constraints.
- `int` — integer input with minimum and maximum constraints.
- `float` — floating-point input with minimum and maximum constraints.
- `decimal` — precision-preserving decimal input represented as a string.
- `byte` — integer input restricted to 0–255.
- `boolean` — checkbox input.
- `enum` — select input for a finite set of string options.

## Control flow components

- `If` — conditional branch.
- `Match` — pattern based branching.
- `While` — condition based loop.
- `Foreach` — iteration over a collection.
- `Return` — exit a function and optionally provide a value.

## Development

```sh
npm install
npm run dev
```

Build the production bundle with `npm run build`. Run the component tests with `npm run test:run`.

## Component implementations

Each field input has its own controlled component in `src/components/` (for example, `StringField.tsx`). Control-flow nodes also have separate controlled implementations: `IfComponent.tsx`, `MatchComponent.tsx`, `WhileComponent.tsx`, `ForeachComponent.tsx`, and `ReturnComponent.tsx`. Configure a control node in the catalog to edit its expressions and statements and see the generated Ballerina snippet update live.

## Adding a component

1. For a field component, define its field configuration in `src/types/FieldDefinitions.ts`, implement it in `src/components/`, and register it in `src/catalog/componentRegistry.tsx`.
2. For a control-flow component, define its controlled configuration in `src/types/ControlDefinitions.ts`, implement it in `src/components/`, and register it in `src/catalog/controlComponentRegistry.tsx`.
3. Add metadata and a category in `src/metadata/componentMetadata.ts`.
4. Add the example configuration and icon in `src/catalog/CatalogPage.tsx`.
5. Add component tests alongside the implementation.

The catalog uses Inter throughout. Component examples are rendered from their field configuration, and validation is shared through `src/utils/validation.ts`.
