# Ballerina Integrator Component Catalog

A React and TypeScript catalog of Ballerina Integrator components. Start by choosing Field, Control Flow, or Statements, then browse that category's components. Inspect configuration and constraints, try live field examples, and edit Ballerina statement and control-flow examples.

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

## Statement components

- `Declare Variable` — declare a typed variable, with an optional initializer.
- `Update Variable` — assign a new expression value to a variable in scope.
- `Call Function` — invoke a project, imported, or standard library function.
- `Map Data` — invoke a project data mapper to transform a value.

### Statement examples

Call a function without binding its result:

```ballerina
log:printInfo("Integration started");
```

Call a data mapper and bind the transformed value:

```ballerina
var mappedOrder = transformOrder(order);
```

In the catalog, select either statement to edit its function or mapper, arguments or input, and optional result variable. The Ballerina preview updates as you change the configuration.

## Development

```sh
npm install
npm run dev
```

Build the production bundle with `npm run build`. Run the component tests with `npm run test:run`.

## Component implementations

Each field input has its own controlled component in `src/components/` (for example, `StringField.tsx`). Control-flow nodes have separate implementations: `IfComponent.tsx`, `MatchComponent.tsx`, `WhileComponent.tsx`, `ForeachComponent.tsx`, and `ReturnComponent.tsx`. Statement nodes have separate implementations: `DeclareVariableComponent.tsx`, `UpdateVariableComponent.tsx`, `CallFunctionComponent.tsx`, and `MapDataComponent.tsx`. Configure these nodes in the catalog to edit their expressions and statements and see the generated Ballerina snippet update live.

## Adding a component

1. For a field component, define its field configuration in `src/types/FieldDefinitions.ts`, implement it in `src/components/`, and register it in `src/catalog/componentRegistry.tsx`.
2. For a control-flow component, define its controlled configuration in `src/types/ControlDefinitions.ts`, implement it in `src/components/`, and register it in `src/catalog/controlComponentRegistry.tsx`.
3. For a statement component, define its configuration in `src/types/StatementDefinitions.ts`, implement it in `src/components/`, and register it in `src/catalog/statementComponentRegistry.tsx`.
4. Add metadata and a category in `src/metadata/componentMetadata.ts`.
5. Add the example configuration and icon in `src/catalog/CatalogPage.tsx`.
6. Add component tests in `src/test/components/`.

The catalog uses Inter throughout. Field examples render from field configurations, while control-flow and statement examples render editable configuration and Ballerina code previews. Field validation is shared through `src/utils/validation.ts`.
