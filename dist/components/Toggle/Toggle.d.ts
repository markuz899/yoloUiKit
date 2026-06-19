/**
 * Figma specs (toggle btn NEW):
 * - size: 40×24px, radius=24 (pill)
 * - Active=true, Color=blue: bg #4a90e2
 * - Active=false: bg #c7d2df
 * - Knob: white circle, absolute positioned
 *
 * switch label NEW: toggle + label, gap=12px
 */
export interface ToggleProps {
    checked?: boolean;
    defaultChecked?: boolean;
    onChange?: (checked: boolean) => void;
    disabled?: boolean;
    label?: string;
    labelPosition?: 'left' | 'right';
    color?: 'blue' | 'white';
    id?: string;
    className?: string;
}
export declare function Toggle({ checked, defaultChecked, onChange, disabled, label, labelPosition, color, id, className, }: ToggleProps): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=Toggle.d.ts.map