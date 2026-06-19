import { YoloTheme, ResolvedYoloTheme } from './types';

type CSSVarMap = Record<string, string>;
/**
 * Converts a resolved YoloTheme into a flat CSS variable map.
 * All vars are prefixed with --yolo-
 */
export declare function themeToCSSVars(theme: ResolvedYoloTheme): CSSVarMap;
/**
 * Returns the resolved theme (default merged with consumer overrides)
 * and the corresponding CSS variable map.
 */
export declare function resolveTheme(partialTheme?: YoloTheme): {
    theme: ResolvedYoloTheme;
    cssVars: CSSVarMap;
};
export {};
//# sourceMappingURL=resolveTheme.d.ts.map