# @katedr/des-system-mcples

React UI button components with light and dark themes.

## Installation

```sh
npm install @katedr/des-system-mcples
```

React, React DOM, and `@base-ui/react` are peer dependencies and should be available in the consuming application.

## Usage

Import the stylesheet once in your application entry point, then import the components:

```tsx
import '@katedr/des-system-mcples/styles.css'
import Button, {
  BackButton,
  LinkButton,
  NavigationButton,
} from '@katedr/des-system-mcples'

export function Example() {
  return (
    <>
      <Button variant="primary">Save</Button>
      <Button theme="dark" variant="secondary">Cancel</Button>
      <LinkButton href="/docs">Documentation</LinkButton>
      <BackButton>Back</BackButton>
      <NavigationButton direction="next" title="Chapter 2" />
    </>
  )
}
```

The stylesheet includes the component styles and required design-token defaults. Roboto is not bundled; load it in your application or override `--font-family-base`. Applications may also override the palette's CSS custom properties.

## Components

- `Button` supports `primary`, `secondary`, and `tertiary` variants, `light` and `dark` themes, an optional `icon`, and the standard Base UI button props. The default variant and theme are `primary` and `light`; the default button type is `button`.
- `LinkButton` is an anchor styled as a text link and accepts standard anchor props plus `theme`.
- `BackButton` is a button with a decorative back arrow. Its default label is `Назад к`.
- `NavigationButton` is a button for previous/next navigation. It requires `direction` and `title`, and optionally accepts `label` and `theme`.

All components and their prop types are exported from the package entry point. `Button` is available as both the default and a named export.

## Development

```sh
npm install
npm run storybook
npm run build
npm run lint
```

This project is licensed under the MIT License. See [LICENSE](LICENSE).

## Publishing

Push a version tag matching `package.json` (for example, `v0.1.2`) to run the GitHub Actions publish workflow. Before the first release, add an `NPM_TOKEN` repository secret with permission to publish this package. The workflow verifies the tag, runs lint, builds the app and library, runs Storybook tests, then publishes to npm with provenance.
