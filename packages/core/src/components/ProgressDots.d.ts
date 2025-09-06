import { Widgets } from 'blessed';
import { BaseProps, Component } from './BaseComponent';
import { ComponentVariant, ComponentSize, ComponentState } from '../theming/design-tokens';
export type ProgressDotsProps = BaseProps & {
    text?: string;
    intervalMs?: number;
    dots?: string[];
    dotCount?: number;
};
export declare class ProgressDots implements Component<Widgets.BoxElement> {
    el: Widgets.BoxElement;
    theme: any;
    destroy: () => void;
    private baseComponent;
    private props;
    private timer?;
    private idx;
    private dots;
    private dotCount;
    constructor(props: ProgressDotsProps);
    setVariant: (variant: ComponentVariant) => any;
    setSize: (size: ComponentSize) => any;
    setState: (state: ComponentState) => any;
    getConfig: () => any;
    update: (props: Partial<BaseProps>) => any;
    start(text?: string, intervalMs?: number): void;
    private renderDots;
    setText(text: string): void;
    setDots(dots: string[]): void;
    setDotCount(count: number): void;
    setInterval(intervalMs: number): void;
    stop(): void;
    pause(): void;
    resume(): void;
    reset(): void;
    setCustomDots(dots: string[]): void;
    getCurrentDotIndex(): number;
    getCurrentDots(): string;
    isRunning(): boolean;
    static create(props: ProgressDotsProps): ProgressDots;
    static loading(text?: string): ProgressDots;
    static fast(text?: string): ProgressDots;
    static slow(text?: string): ProgressDots;
}
//# sourceMappingURL=ProgressDots.d.ts.map