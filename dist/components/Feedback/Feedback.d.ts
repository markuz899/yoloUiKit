import { default as React } from 'react';

/**
 * Figma specs (Feedback component set):
 * - h=40px, radius=12, padding: 4px 10px, gap=8px
 * - Type=Error:         bg #fff3f0, border-left accent #d83f0d
 * - Type=High warning:  bg #fff3f0, border-left accent #ff7448
 * - Type=Light warning: bg #f3eed9, border-left accent #edbd14
 * - Type=Confirm:       bg #def2e0, border-left accent #11db25
 * All have icon + text, font Quicksand
 */
export type FeedbackType = 'error' | 'high-warning' | 'light-warning' | 'confirm';
export interface FeedbackProps extends React.HTMLAttributes<HTMLDivElement> {
    type: FeedbackType;
    message: string;
    onClose?: () => void;
}
export declare function Feedback({ type, message, onClose, className, ...props }: FeedbackProps): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=Feedback.d.ts.map