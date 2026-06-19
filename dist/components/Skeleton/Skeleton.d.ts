import { default as React } from 'react';

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: 'text' | 'circle' | 'rect';
    width?: string | number;
    height?: string | number;
}
export declare function Skeleton({ variant, width, height, className, style, ...props }: SkeletonProps): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=Skeleton.d.ts.map