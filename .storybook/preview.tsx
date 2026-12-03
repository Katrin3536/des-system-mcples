import addonDocs from "@storybook/addon-docs";
import addonA11y from "@storybook/addon-a11y";
/// <reference types="vite/client" />

import { definePreview } from "@storybook/react-vite";

import '@fontsource/roboto/cyrillic.css'
import '@fontsource/roboto/cyrillic-ext.css'
import '@fontsource/roboto/latin.css'
import '@fontsource/roboto/latin-ext.css'
import '../src/index.css'
import '../src/components/ui/Button.css'
import '../src/App.css'

export default definePreview({
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo'
    }
  },

  addons: [addonA11y(), addonDocs()]
});