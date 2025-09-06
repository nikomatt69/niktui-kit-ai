import { Widgets } from 'blessed';
import { BaseProps, Component } from './BaseComponent';
import { ComponentVariant, ComponentSize, ComponentState } from '../theming/design-tokens';
export type ProgressSpinnerProps = BaseProps & {
    text?: string;
    intervalMs?: number;
    bars?: string[];
    barCount?: number;
};
export declare class ProgressSpinner implements Component<Widgets.BoxElement> {
    el: Widgets.BoxElement;
    theme: any;
    destroy: () => void;
    private baseComponent;
    private props;
    private timer?;
    private idx;
    private bars;
    private barCount;
    constructor(props: ProgressSpinnerProps);
    setVariant: (variant: ComponentVariant) => any;
    setSize: (size: ComponentSize) => any;
    setState: (state: ComponentState) => any;
    getConfig: () => any;
    update: (props: Partial<BaseProps>) => any;
    start(text?: string, intervalMs?: number): void;
    private renderSpinner;
    setText(text: string): void;
    setBars(bars: string[]): void;
    setBarCount(count: number): void;
    setInterval(intervalMs: number): void;
    stop(): void;
    pause(): void;
    resume(): void;
    reset(): void;
    setCustomPattern(pattern: string[]): void;
    getCurrentBarIndex(): number;
    getCurrentBar(): string;
    isRunning(): boolean;
    static create(props: ProgressSpinnerProps): ProgressSpinner;
    static simple(text?: string): ProgressSpinner;
    static fast(text?: string): ProgressSpinner;
    static slow(text?: string): ProgressSpinner;
}
//# sourceMappingURL=ProgressSpinner.d.ts.map