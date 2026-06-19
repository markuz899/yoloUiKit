/**
 * Figma specs (radio btn NEW):
 * - size: 24×24px, two ellipses (outer ring + inner dot)
 * - Active=true, Color=blue: outer border #4a90e2, inner dot #4a90e2
 * - Active=false: outer border #c7d2df, no inner dot
 * - Active=true, Color=white: outer border #fff, inner dot #fff
 *
 * radio label NEW: radio + label, gap=12px
 * radio list NEW: stacked group of radio labels
 */
export interface RadioProps {
    checked?: boolean;
    defaultChecked?: boolean;
    onChange?: (checked: boolean) => void;
    disabled?: boolean;
    color?: 'blue' | 'white';
    id?: string;
    className?: string;
}
export declare function RadioButton({ checked, defaultChecked, onChange, disabled, color, id, className }: RadioProps): import("react/jsx-runtime").JSX.Element;
export interface RadioLabelProps {
    label: string;
    checked?: boolean;
    defaultChecked?: boolean;
    onChange?: (checked: boolean) => void;
    disabled?: boolean;
    color?: 'blue' | 'white';
    labelPosition?: 'left' | 'right';
    id?: string;
    className?: string;
}
export declare function RadioLabel({ label, checked, defaultChecked, onChange, disabled, color, labelPosition, id, className, }: RadioLabelProps): import("react/jsx-runtime").JSX.Element;
export interface RadioOption {
    value: string;
    label: string;
    disabled?: boolean;
}
export interface RadioGroupProps {
    options: RadioOption[];
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    color?: 'blue' | 'white';
    labelPosition?: 'left' | 'right';
    className?: string;
}
export declare function RadioGroup({ options, value, defaultValue, onChange, color, labelPosition, className, }: RadioGroupProps): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=Radio.d.ts.map