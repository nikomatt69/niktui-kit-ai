import { Widgets } from 'blessed';
import { BaseProps, Component } from './BaseComponent';
import { ComponentVariant, ComponentSize, ComponentState } from '../theming/design-tokens';
export type HelpOverlayProps = BaseProps & {
    content: string;
    onClose?: () => void;
    title?: string;
    width?: string | number;
    height?: string | number;
};
export declare class HelpOverlay implements Component<Widgets.BoxElement> {
    el: Widgets.BoxElement;
    theme: any;
    destroy: () => void;
    private baseComponent;
    private props;
    private overlay;
    constructor(props: HelpOverlayProps);
    setVariant: (variant: ComponentVariant) => any;
    setSize: (size: ComponentSize) => any;
    setState: (state: ComponentState) => any;
    getConfig: () => any;
    update: (props: Partial<BaseProps>) => any;
    setContent(content: string): void;
    setTitle(title: string): void;
    show(): void;
    hide(): void;
    close(): void;
    static create(props: HelpOverlayProps): HelpOverlay;
}
//# sourceMappingURL=HelpOverlay.d.ts.map