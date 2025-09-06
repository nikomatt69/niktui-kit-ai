import { Widgets } from 'blessed';
import { BaseProps, Component } from './BaseComponent';
import { ComponentVariant, ComponentSize, ComponentState } from '../theming/design-tokens';
export type PanelProps = BaseProps & {
    title?: string;
    collapsible?: boolean;
    collapsed?: boolean;
    headerHeight?: number;
};
export declare class Panel implements Component<Widgets.BoxElement> {
    el: Widgets.BoxElement;
    theme: any;
    destroy: () => void;
    private baseComponent;
    private props;
    private headerBox?;
    private contentBox?;
    private collapsed;
    constructor(props: PanelProps);
    setVariant: (variant: ComponentVariant) => any;
    setSize: (size: ComponentSize) => any;
    setState: (state: ComponentState) => any;
    getConfig: () => any;
    update: (props: Partial<BaseProps>) => any;
    private setupPanelStructure;
    private updateCollapsedState;
    setTitle(title: string): void;
    toggleCollapse(): void;
    setCollapsed(collapsed: boolean): void;
    isCollapsed(): boolean;
    getContentArea(): Widgets.BoxElement | undefined;
    getHeaderArea(): Widgets.BoxElement | undefined;
    setHeaderHeight(height: number): void;
    setCollapsible(collapsible: boolean): void;
    static create(props: PanelProps): Panel;
}
//# sourceMappingURL=Panel.d.ts.map