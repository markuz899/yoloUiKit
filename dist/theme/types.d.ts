export interface YoloColorScale {
    DEFAULT: string;
    hover?: string;
    foreground?: string;
}
export interface YoloColors {
    primary: YoloColorScale;
    secondary: YoloColorScale;
    destructive: YoloColorScale;
    success: YoloColorScale;
    warning: YoloColorScale;
    background: string;
    surface: string;
    border: string;
    foreground: string;
    muted: string;
}
export interface YoloTypography {
    fontFamily?: {
        sans?: string;
        mono?: string;
    };
    fontSize?: {
        xs?: string;
        sm?: string;
        base?: string;
        lg?: string;
        xl?: string;
        '2xl'?: string;
        '3xl'?: string;
    };
    fontWeight?: {
        normal?: string;
        medium?: string;
        semibold?: string;
        bold?: string;
    };
    lineHeight?: {
        tight?: string;
        normal?: string;
        relaxed?: string;
    };
}
export interface YoloSpacing {
    '1'?: string;
    '2'?: string;
    '3'?: string;
    '4'?: string;
    '5'?: string;
    '6'?: string;
    '8'?: string;
    '10'?: string;
    '12'?: string;
    '16'?: string;
}
export interface YoloRadius {
    sm?: string;
    md?: string;
    lg?: string;
    xl?: string;
    full?: string;
}
export interface YoloShadow {
    sm?: string;
    md?: string;
    lg?: string;
}
export interface YoloDuration {
    fast?: string;
    normal?: string;
    slow?: string;
}
/**
 * YoloTheme – JSON shape accepted by <YoloProvider theme={...}>
 * All fields are optional; missing fields fall back to the default theme.
 */
export interface YoloTheme {
    colors?: Partial<YoloColors>;
    typography?: YoloTypography;
    spacing?: YoloSpacing;
    radius?: YoloRadius;
    shadow?: YoloShadow;
    duration?: YoloDuration;
}
/**
 * ResolvedYoloTheme – the theme after merging with the default theme.
 * Every top-level group is present and `colors` is fully populated.
 */
export type ResolvedYoloTheme = Omit<Required<YoloTheme>, 'colors'> & {
    colors: YoloColors;
};
//# sourceMappingURL=types.d.ts.map