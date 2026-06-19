import { default as React } from 'react';

/**
 * Figma specs (accordion NEW):
 * - State=Default: 427×128px, bg #fff, radius=8, padding 16px, gap=16px, HORIZONTAL layout
 *   children: [question text, chevron icon]
 * - State=Opened: 427×257px, VERTICAL layout
 *   children: [Frame1 (header), Rectangle (divider), answer text]
 * - font Quicksand, text color #364b69
 */
export interface AccordionItemProps {
    question: string;
    answer: React.ReactNode;
    defaultOpen?: boolean;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    className?: string;
}
export declare function AccordionItem({ question, answer, defaultOpen, open, onOpenChange, className }: AccordionItemProps): import("react/jsx-runtime").JSX.Element;
export interface AccordionProps {
    items: Array<{
        id: string;
        question: string;
        answer: React.ReactNode;
        defaultOpen?: boolean;
    }>;
    /** 'single' allows only one item open at a time */
    mode?: 'single' | 'multiple';
    className?: string;
}
export declare function Accordion({ items, mode, className }: AccordionProps): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=Accordion.d.ts.map