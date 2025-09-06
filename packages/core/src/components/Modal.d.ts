import { Widgets } from 'blessed';
import { BaseProps, Component } from './BaseComponent';
import { ComponentVariant, ComponentSize, ComponentState } from '../theming/design-tokens';
export type ModalProps = BaseProps & {
    title?: string;
    content?: string;
    onClose?: () => void;
    width?: string | number;
    height?: string | number;
    closable?: boolean;
};
export declare class Modal implements Component<Widgets.BoxElement> {
    el: Widgets.BoxElement;
    theme: any;
    destroy: () => void;
    private baseComponent;
    private props;
    private overlay;
    constructor(props: ModalProps);
    setVariant: (variant: ComponentVariant) => any;
    setSize: (size: ComponentSize) => any;
    setState: (state: ComponentState) => any;
    getConfig: () => any;
    update: (props: Partial<BaseProps>) => any;
    setContent(content: string): void;
    setTitle(title: string): void;
    setDimensions(width: string | number, height: string | number): void;
    show(): void;
    hide(): void;
    close(): void;
    setClosable(closable: boolean): void;
    addKeyHandler(key: string | string[], handler: () => void): void;
    removeKeyHandler(key: string | string[]): void;
    static create(props: ModalProps): Modal;
}
//# sourceMappingURL=Modal.d.ts.map