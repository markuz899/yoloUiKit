import { default as React } from 'react';

export interface DividerProps extends React.HTMLAttributes<HTMLDivElement> {
    orientation?: 'horizontal' | 'vertical';
    /** Etichetta centrale (solo orientamento orizzontale) */
    label?: string;
}
export declare function Divider({ orientation, label, className, ...props }: DividerProps): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=Divider.d.ts.map