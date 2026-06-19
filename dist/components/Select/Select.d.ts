/**
 * Figma specs (select NEW):
 * - 280×48px, radius=12, border 1px #c7d2df
 * - Status: empty, empty locked, selected, selected locked, drop down, drop down selected, empty error
 * - drop down: radius=12, expands with list items below input
 * - chevron icon on right
 */
export interface SelectOption {
    value: string;
    label: string;
    disabled?: boolean;
}
export interface SelectProps {
    options: SelectOption[];
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    placeholder?: string;
    label?: string;
    error?: string;
    disabled?: boolean;
    id?: string;
    className?: string;
}
export declare function Select({ options, value, defaultValue, onChange, placeholder, label, error, disabled, id, className, }: SelectProps): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=Select.d.ts.map