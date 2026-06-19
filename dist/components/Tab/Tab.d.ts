import { default as React } from 'react';

export interface TabGroupProps {
    defaultValue?: string;
    value?: string;
    onValueChange?: (value: string) => void;
    color?: 'blue' | 'white';
    children: React.ReactNode;
    className?: string;
}
export declare function TabGroup({ defaultValue, value, onValueChange, color, children, className }: TabGroupProps): import("react/jsx-runtime").JSX.Element;
export interface TabListProps {
    children: React.ReactNode;
    className?: string;
}
export declare function TabList({ children, className }: TabListProps): import("react/jsx-runtime").JSX.Element;
export interface TabProps {
    value: string;
    children: React.ReactNode;
    icon?: React.ReactNode;
    size?: 'medium' | 'big';
    disabled?: boolean;
    className?: string;
}
export declare function Tab({ value, children, icon, size, disabled, className }: TabProps): import("react/jsx-runtime").JSX.Element;
export interface TabPanelProps {
    value: string;
    children: React.ReactNode;
    className?: string;
}
export declare function TabPanel({ value, children, className }: TabPanelProps): import("react/jsx-runtime").JSX.Element | null;
//# sourceMappingURL=Tab.d.ts.map