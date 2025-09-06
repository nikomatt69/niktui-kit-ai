import { Widgets } from 'blessed';
import { BaseProps, Component } from './BaseComponent';
import { ComponentVariant, ComponentSize, ComponentState } from '../theming/design-tokens';
export type LogViewerProps = BaseProps & {
    maxLines?: number;
    autoScroll?: boolean;
    timestamp?: boolean;
};
export declare class LogViewer implements Component<Widgets.BoxElement> {
    el: Widgets.BoxElement;
    theme: any;
    destroy: () => void;
    private baseComponent;
    private props;
    private maxLines;
    private autoScroll;
    private timestamp;
    constructor(props: LogViewerProps);
    setVariant: (variant: ComponentVariant) => any;
    setSize: (size: ComponentSize) => any;
    setState: (state: ComponentState) => any;
    getConfig: () => any;
    update: (props: Partial<BaseProps>) => any;
    push(line: string): void;
    setMaxLines(maxLines: number): void;
    setAutoScroll(autoScroll: boolean): void;
    setTimestamp(timestamp: boolean): void;
    clear(): void;
    getLogCount(): number;
    scrollToTop(): void;
    scrollToBottom(): void;
    static create(props: LogViewerProps): LogViewer;
}
//# sourceMappingURL=LogViewer.d.ts.map