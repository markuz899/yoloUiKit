import { default as React } from 'react';

/**
 * Figma specs (chip NEW):
 * - size: h=32px, radius=32 (pill)
 * - Status=active: bg #e7f3ff (secondary), text #4a90e2
 * - Status=enabled: bg transparent, border #c7d2df, text #364b69
 * - Status=disabled: bg #f1f1f1, text #94a0af
 */
export interface ChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    status?: 'active' | 'enabled' | 'disabled';
    children: React.ReactNode;
    onClick?: () => void;
    className?: string;
}
export declare function Chip({ status, children, onClick, className, disabled, ...props }: ChipProps): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=Chip.d.ts.map