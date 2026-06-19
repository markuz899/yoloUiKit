import { default as React } from 'react';

/**
 * Figma specs (input txt NEW):
 * - size: 280×48px, radius=12, border 1px #c7d2df, bg #fff
 * - states: empty, filled, error (border #d83f0d), warning (border #edbd14), locked (bg #f1f1f1)
 * - helper text: gap 4px below
 * - font: Quicksand
 */
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    hint?: string;
    error?: string;
    warning?: string;
    leftAddon?: React.ReactNode;
    rightAddon?: React.ReactNode;
}
export declare const Input: React.ForwardRefExoticComponent<InputProps & React.RefAttributes<HTMLInputElement>>;
//# sourceMappingURL=Input.d.ts.map