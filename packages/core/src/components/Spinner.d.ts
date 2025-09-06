import { Widgets } from 'blessed';
import { BaseProps, Component } from './BaseComponent';
export type SpinnerProps = BaseProps & {
    text?: string;
    intervalMs?: number;
};
export declare class Spinner implements Component<Widgets.BoxElement> {
    el: Widgets.BoxElement;
    theme: any;
    destroy: () => void;
    private timer?;
    private idx;
    private baseComponent;
    constructor(props: SpinnerProps);
    setVariant: (variant: any) => any;
    setSize: (size: any) => any;
    setState: (state: any) => any;
    getConfig: () => any;
    update: (props: any) => any;
    start(text?: string, intervalMs?: number): void;
    stop(): void;
    static create(props: SpinnerProps): Spinner;
}
//# sourceMappingURL=Spinner.d.ts.map