import { default as React } from 'react';

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Valore corrente (0–max) */
    value: number;
    max?: number;
    tone?: 'primary' | 'success' | 'warning' | 'destructive';
    /** Mostra la percentuale a destra */
    showValue?: boolean;
    label?: string;
}
export declare function Progress({ value, max, tone, showValue, label, className, ...props }: ProgressProps): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=Progress.d.ts.map