import type { Preview } from '@storybook/react'
import React from 'react'
import { YoloProvider } from '../src/theme'
import '../src/styles.css'
import { useThemeState } from './themeEditor/useThemeState'
import { ThemeEditorPanel } from './themeEditor/ThemeEditorPanel'

function StoryFrame({ children }: { children: React.ReactNode }) {
  const api = useThemeState()
  return (
    <>
      <YoloProvider theme={api.theme}>
        <div className="p-6">{children}</div>
      </YoloProvider>
      <ThemeEditorPanel api={api} />
    </>
  )
}

const preview: Preview = {
  decorators: [
    (Story) => (
      <StoryFrame>
        <Story />
      </StoryFrame>
    ),
  ],
  parameters: {
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
    backgrounds: { disable: true },
  },
}

export default preview
