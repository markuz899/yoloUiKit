/**
 * Checkbox coerente col design system Yolo:
 * - box 24×24, radius 6, border #c7d2df
 * - checked: bg #4a90e2, segno di spunta bianco
 * - indeterminate: bg #4a90e2 con trattino
 */
export interface CheckboxProps {
    label?: string;
    checked?: boolean;
    defaultChecked?: boolean;
    indeterminate?: boolean;
    onChange?: (checked: boolean) => void;
    disabled?: boolean;
    labelPosition?: 'left' | 'right';
    id?: string;
    className?: string;
}
export declare function Checkbox({ label, checked, defaultChecked, indeterminate, onChange, disabled, labelPosition, id, className, }: CheckboxProps): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=Checkbox.d.ts.map