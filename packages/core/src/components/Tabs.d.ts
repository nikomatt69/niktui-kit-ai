import { Widgets } from 'blessed';
import { BaseProps, Component } from './BaseComponent';
import { ComponentVariant, ComponentSize, ComponentState } from '../theming/design-tokens';
export type Tab = {
    id: string;
    label: string;
    render: (parent: Widgets.Node) => void;
    icon?: string;
    disabled?: boolean;
};
export type TabsProps = BaseProps & {
    tabs: Tab[];
    activeId?: string;
    onChange?: (id: string) => void;
    orientation?: 'horizontal' | 'vertical';
    tabHeight?: number;
};
export declare class Tabs implements Component<Widgets.BoxElement> {
    el: Widgets.BoxElement;
    theme: any;
    destroy: () => void;
    private baseComponent;
    private props;
    private header;
    private body;
    private tabs;
    private activeId;
    constructor(props: TabsProps);
    setVariant: (variant: ComponentVariant) => any;
    setSize: (size: ComponentSize) => any;
    setState: (state: ComponentState) => any;
    getConfig: () => any;
    update: (props: Partial<BaseProps>) => any;
    private setupTabStructure;
    private renderTabs;
    private renderActiveTabContent;
    setActiveTab(tabId: string): void;
    getActiveTab(): Tab | undefined;
    getActiveTabId(): string;
    setTabs(tabs: Tab[]): void;
    addTab(tab: Tab): void;
    removeTab(tabId: string): void;
    updateTab(tabId: string, updates: Partial<Tab>): void;
    setTabLabel(tabId: string, label: string): void;
    setTabIcon(tabId: string, icon: string): void;
    setTabDisabled(tabId: string, disabled: boolean): void;
    setOrientation(orientation: 'horizontal' | 'vertical'): void;
    setTabHeight(height: number): void;
    getTabCount(): number;
    getTab(tabId: string): Tab | undefined;
    getAllTabs(): Tab[];
    isTabActive(tabId: string): boolean;
    isTabDisabled(tabId: string): boolean;
    nextTab(): void;
    previousTab(): void;
    firstTab(): void;
    lastTab(): void;
    static create(props: TabsProps): Tabs;
    static simple(tabs: {
        id: string;
        label: string;
    }[], onChange?: (id: string) => void): Tabs;
    static horizontal(tabs: Tab[], onChange?: (id: string) => void): Tabs;
}
//# sourceMappingURL=Tabs.d.ts.map