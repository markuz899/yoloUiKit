import { default as React } from 'react';
import { YoloTheme } from './types';

export interface YoloProviderProps {
    /** Partial theme JSON – merged with the built-in default theme */
    theme?: YoloTheme;
    /** CSS class applied to the wrapper div (optional) */
    className?: string;
    children: React.ReactNode;
}
/**
 * <YoloProvider> wraps your app (or a subtree) and injects all design tokens
 * as CSS custom properties on a scoped wrapper div.
 *
 * Usage:
 * ```tsx
 * import myTheme from './theme.json'
 * <YoloProvider theme={myTheme}>
 *   <App />
 * </YoloProvider>
 * ```
 */
export declare function YoloProvider({ theme: themeProp, className, children }: YoloProviderProps): import("react/jsx-runtime").JSX.Element;
/**
 * Access the resolved theme object from any component inside <YoloProvider>.
 */
export declare function useYoloTheme(): Required<YoloTheme>;
//# sourceMappingURL=YoloProvider.d.ts.map