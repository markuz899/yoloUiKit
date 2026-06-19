import { default as React } from 'react';
import { VariantProps } from 'class-variance-authority';

/**
 * Figma specs:
 * - btn primary NEW: bg #4a90e2, h=48px, radius=48 (pill), font Quicksand 700 16px UPPERCASE
 * - btn secondary NEW: border #4a90e2, bg transparent, text #4a90e2
 * - btn txt NEW: no bg, text #4a90e2, can be underlined
 * - action btn NEW: circular icon button
 * - disabled: bg #c7d2df
 * - sizes: large=300px, medium=250px, small=200px (width), all h=48px
 */
declare const buttonVariants: (props?: ({
    variant?: "primary" | "secondary" | "white" | "text" | "text-underlined" | null | undefined;
    size?: "medium" | "small" | "large" | "icon" | "auto" | null | undefined;
} & import('class-variance-authority/types').ClassProp) | undefined) => string;
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
    loading?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
}
export declare const Button: React.ForwardRefExoticComponent<ButtonProps & React.RefAttributes<HTMLButtonElement>>;
export {};
//# sourceMappingURL=Button.d.ts.map