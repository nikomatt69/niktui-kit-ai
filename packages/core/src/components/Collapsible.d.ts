import { Widgets } from 'blessed';
import { BaseProps, Component } from './BaseComponent';
import { ComponentVariant, ComponentSize, ComponentState } from '../theming/design-tokens';
export type CollapsibleProps = BaseProps & {
    title: string;
    content?: string;
    defaultOpen?: boolean;
};
export declare class Collapsible implements Component<Widgets.BoxElement> {
    el: Widgets.BoxElement;
    theme: any;
    destroy: () => void;
    private baseComponent;
    private props;
    private body;
    private open;
    constructor(props: CollapsibleProps);
    setVariant: (variant: ComponentVariant) => any;
    setSize: (size: ComponentSize) => any;
    setState: (state: ComponentState) => any;
    getConfig: () => any;
    update: (props: Partial<BaseProps>) => any;
    toggle(): void;
    setContent(content: string): void;
    setTitle(title: string): void;
    setOpen(open: boolean): void;
    isOpen(): boolean;
    static create(props: CollapsibleProps): Collapsible;
}
//# sourceMappingURL=Collapsible.d.ts.map