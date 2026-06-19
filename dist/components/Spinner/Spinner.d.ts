import { default as React } from 'react';
import { VariantProps } from 'class-variance-authority';

declare const spinnerVariants: (props?: ({
    size?: "sm" | "lg" | "md" | null | undefined;
    tone?: "primary" | "muted" | "white" | null | undefined;
} & import('class-variance-authority/types').ClassProp) | undefined) => string;
export interface SpinnerProps extends React.SVGAttributes<SVGSVGElement>, VariantProps<typeof spinnerVariants> {
    label?: string;
}
export declare function Spinner({ className, size, tone, label, ...props }: SpinnerProps): import("react/jsx-runtime").JSX.Element;
export {};
//# sourceMappingURL=Spinner.d.ts.map