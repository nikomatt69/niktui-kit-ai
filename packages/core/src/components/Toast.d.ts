import { Widgets } from 'blessed';
import { BaseProps, Component } from './BaseComponent';
import { ComponentVariant, ComponentSize, ComponentState } from '../theming/design-tokens';
export type ToastProps = BaseProps & {
    text: string;
    durationMs?: number;
    type?: 'info' | 'success' | 'warning' | 'error';
    position?: 'top' | 'bottom' | 'center';
    closable?: boolean;
    onClose?: () => void;
};
export declare class Toast implements Component<Widgets.BoxElement> {
    el: Widgets.BoxElement;
    theme: any;
    destroy: () => void;
    private baseComponent;
    private props;
    private timer?;
    constructor(props: ToastProps);
    setVariant: (variant: ComponentVariant) => any;
    setSize: (size: ComponentSize) => any;
    setState: (state: ComponentState) => any;
    getConfig: () => any;
    update: (props: Partial<BaseProps>) => any;
    private applyTypeStyling;
    setText(text: string): void;
    setType(type: 'info' | 'success' | 'warning' | 'error'): void;
    setDuration(durationMs: number): void;
    setPosition(position: 'top' | 'bottom' | 'center'): void;
    setClosable(closable: boolean): void;
    close(): void;
    show(): void;
    hide(): void;
    pause(): void;
    resume(): void;
    getText(): string;
    getType(): 'info' | 'success' | 'warning' | 'error';
    getRemainingDuration(): number;
    static create(props: ToastProps): Toast;
    static info(text: string, durationMs?: number): Toast;
    static success(text: string, durationMs?: number): Toast;
    static warning(text: string, durationMs?: number): Toast;
    static error(text: string, durationMs?: number): Toast;
    static persistent(text: string, type?: 'info' | 'success' | 'warning' | 'error'): Toast;
}
//# sourceMappingURL=Toast.d.ts.map