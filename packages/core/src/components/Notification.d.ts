import { Widgets } from 'blessed';
import { BaseProps, Component } from './BaseComponent';
import { ComponentVariant, ComponentSize, ComponentState } from '../theming/design-tokens';
export type NotificationProps = BaseProps & {
    title?: string;
    message: string;
    type?: 'info' | 'success' | 'warning' | 'error';
    duration?: number;
    autoClose?: boolean;
};
export declare class Notification implements Component<Widgets.BoxElement> {
    el: Widgets.BoxElement;
    theme: any;
    destroy: () => void;
    private baseComponent;
    private props;
    private timer?;
    constructor(props: NotificationProps);
    setVariant: (variant: ComponentVariant) => any;
    setSize: (size: ComponentSize) => any;
    setState: (state: ComponentState) => any;
    getConfig: () => any;
    update: (props: Partial<BaseProps>) => any;
    private applyTypeStyling;
    setMessage(message: string): void;
    setTitle(title: string): void;
    setType(type: 'info' | 'success' | 'warning' | 'error'): void;
    setDuration(duration: number): void;
    setAutoClose(autoClose: boolean): void;
    close(): void;
    show(): void;
    hide(): void;
    getType(): 'info' | 'success' | 'warning' | 'error';
    getMessage(): string;
    static create(props: NotificationProps): Notification;
    static info(message: string, title?: string): Notification;
    static success(message: string, title?: string): Notification;
    static warning(message: string, title?: string): Notification;
    static error(message: string, title?: string): Notification;
}
//# sourceMappingURL=Notification.d.ts.map