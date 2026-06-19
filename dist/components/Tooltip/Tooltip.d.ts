import { default as React } from 'react';

export interface TooltipProps {
    /** Testo del tooltip */
    content: React.ReactNode;
    /** Elemento che fa da trigger */
    children: React.ReactElement;
    side?: 'top' | 'bottom' | 'left' | 'right';
    className?: string;
}
export declare function Tooltip({ content, children, side, className }: TooltipProps): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=Tooltip.d.ts.map