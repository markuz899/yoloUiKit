import { default as React } from 'react';
import { VariantProps } from 'class-variance-authority';

declare const avatarVariants: (props?: ({
    size?: "sm" | "lg" | "xl" | "md" | null | undefined;
} & import('class-variance-authority/types').ClassProp) | undefined) => string;
export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof avatarVariants> {
    src?: string;
    alt?: string;
    /** Nome usato per generare le iniziali quando manca l'immagine */
    name?: string;
    /** Pallino di stato in basso a destra */
    status?: 'online' | 'offline' | 'busy';
}
export declare function Avatar({ className, size, src, alt, name, status, ...props }: AvatarProps): import("react/jsx-runtime").JSX.Element;
export {};
//# sourceMappingURL=Avatar.d.ts.map