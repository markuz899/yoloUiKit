import { default as React } from 'react';

export interface ModalProps {
    open: boolean;
    onClose: () => void;
    title?: string;
    children: React.ReactNode;
    /** Contenuto del footer (es. pulsanti azione) */
    footer?: React.ReactNode;
    /** Chiude cliccando sul backdrop */
    closeOnBackdrop?: boolean;
    size?: 'sm' | 'md' | 'lg';
    className?: string;
}
export declare function Modal({ open, onClose, title, children, footer, closeOnBackdrop, size, className, }: ModalProps): React.ReactPortal | null;
//# sourceMappingURL=Modal.d.ts.map