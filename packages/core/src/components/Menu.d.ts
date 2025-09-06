import { Widgets } from 'blessed';
import { BaseProps, Component } from './BaseComponent';
import { ComponentVariant, ComponentSize, ComponentState } from '../theming/design-tokens';
export type MenuItem = {
    label: string;
    onSelect?: () => void;
    disabled?: boolean;
    shortcut?: string;
};
export type MenuProps = BaseProps & {
    items: MenuItem[];
    selectedIndex?: number;
    onSelect?: (index: number, item: MenuItem) => void;
};
export declare class Menu implements Component<Widgets.ListElement> {
    el: Widgets.ListElement;
    theme: any;
    destroy: () => void;
    private baseComponent;
    private props;
    private items;
    constructor(props: MenuProps);
    setVariant: (variant: ComponentVariant) => any;
    setSize: (size: ComponentSize) => any;
    setState: (state: ComponentState) => any;
    getConfig: () => any;
    update: (props: Partial<BaseProps>) => any;
    private renderMenuItems;
    setItems(items: MenuItem[]): void;
    addItem(item: MenuItem): void;
    removeItem(index: number): void;
    updateItem(index: number, item: MenuItem): void;
    selectItem(index: number): void;
    getSelectedIndex(): number;
    getSelectedItem(): MenuItem | undefined;
    setItemDisabled(index: number, disabled: boolean): void;
    clearItems(): void;
    static create(props: MenuProps): Menu;
}
//# sourceMappingURL=Menu.d.ts.map