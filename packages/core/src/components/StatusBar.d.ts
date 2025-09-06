import { Widgets } from 'blessed';
import { BaseProps, Component } from './BaseComponent';
import { ComponentVariant, ComponentSize, ComponentState } from '../theming/design-tokens';
export type StatusBarItem = {
    text: string;
    color?: string;
    icon?: string;
    clickable?: boolean;
    onClick?: () => void;
};
export type StatusBarProps = BaseProps & {
    items: StatusBarItem[];
    separator?: string;
    showIcons?: boolean;
    itemSpacing?: number;
};
export declare class StatusBar implements Component<Widgets.BoxElement> {
    el: Widgets.BoxElement;
    theme: any;
    destroy: () => void;
    private baseComponent;
    private props;
    private items;
    private itemElements;
    constructor(props: StatusBarProps);
    setVariant: (variant: ComponentVariant) => any;
    setSize: (size: ComponentSize) => any;
    setState: (state: ComponentState) => any;
    getConfig: () => any;
    update: (props: Partial<BaseProps>) => any;
    private renderItems;
    setItems(items: StatusBarItem[]): void;
    addItem(item: StatusBarItem): void;
    removeItem(index: number): void;
    updateItem(index: number, item: StatusBarItem): void;
    setItemText(index: number, text: string): void;
    setItemColor(index: number, color: string): void;
    setItemIcon(index: number, icon: string): void;
    setItemClickable(index: number, clickable: boolean, onClick?: () => void): void;
    setSeparator(separator: string): void;
    setShowIcons(show: boolean): void;
    setItemSpacing(spacing: number): void;
    clearItems(): void;
    getItemCount(): number;
    getItem(index: number): StatusBarItem | undefined;
    getAllItems(): StatusBarItem[];
    findItemByText(text: string): StatusBarItem | undefined;
    getStatusBarWidth(): number;
    setStatusBarWidth(width: number): void;
    static create(props: StatusBarProps): StatusBar;
    static simple(items: string[]): StatusBar;
    static withIcons(items: (StatusBarItem & {
        icon: string;
    })[]): StatusBar;
}
//# sourceMappingURL=StatusBar.d.ts.map