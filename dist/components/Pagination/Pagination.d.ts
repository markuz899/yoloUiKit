import { default as React } from 'react';

export interface PaginationProps extends React.HTMLAttributes<HTMLElement> {
    page: number;
    total: number;
    onPageChange: (page: number) => void;
    /** Pagine adiacenti mostrate attorno a quella corrente */
    siblings?: number;
}
export declare function Pagination({ page, total, onPageChange, siblings, className, ...props }: PaginationProps): import("react/jsx-runtime").JSX.Element | null;
//# sourceMappingURL=Pagination.d.ts.map