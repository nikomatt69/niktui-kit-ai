import { Widgets } from 'blessed';
import { BaseProps, Component } from './BaseComponent';
export type StatusIndicatorProps = BaseProps & {
    status: 'idle' | 'running' | 'success' | 'warning' | 'error';
    text?: string;
};
export declare class StatusIndicator implements Component<Widgets.BoxElement> {
    el: Widgets.BoxElement;
    theme: any;
    destroy: () => void;
    private status;
    private baseComponent;
    constructor(props: StatusIndicatorProps);
    setVariant: (variant: any) => any;
    setSize: (size: any) => any;
    setState: (state: any) => any;
    getConfig: () => any;
    update: (props: any) => any;
    setStatus(status: StatusIndicatorProps['status'], text?: string): void;
    private render;
    static create(props: StatusIndicatorProps): StatusIndicator;
}
//# sourceMappingURL=StatusIndicator.d.ts.map