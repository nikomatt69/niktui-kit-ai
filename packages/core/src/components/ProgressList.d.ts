import { Widgets } from 'blessed';
import { BaseProps, Component } from './BaseComponent';
import { ComponentVariant, ComponentSize, ComponentState } from '../theming/design-tokens';
export type ProgressItem = {
    label: string;
    value: number;
    maxValue?: number;
    color?: string;
};
export type ProgressListProps = BaseProps & {
    items: ProgressItem[];
    showPercentages?: boolean;
    showValues?: boolean;
    barWidth?: number;
    itemHeight?: number;
};
export declare class ProgressList implements Component<Widgets.BoxElement> {
    el: Widgets.BoxElement;
    theme: any;
    destroy: () => void;
    private baseComponent;
    private props;
    private bars;
    private items;
    constructor(props: ProgressListProps);
    setVariant: (variant: ComponentVariant) => any;
    setSize: (size: ComponentSize) => any;
    setState: (state: ComponentState) => any;
    getConfig: () => any;
    update: (props: Partial<BaseProps>) => any;
    private renderProgressItems;
    updateProgress(index: number, value: number, maxValue?: number): void;
    setItems(items: ProgressItem[]): void;
    addItem(item: ProgressItem): void;
    removeItem(index: number): void;
    setItemLabel(index: number, label: string): void;
    setItemColor(index: number, color: string): void;
    setAllProgress(values: number[]): void;
    resetAll(): void;
    getItem(index: number): ProgressItem | undefined;
    getAllItems(): ProgressItem[];
    getTotalProgress(): number;
    setShowPercentages(show: boolean): void;
    setShowValues(show: boolean): void;
    setBarWidth(width: number): void;
    setItemHeight(height: number): void;
    static create(props: ProgressListProps): ProgressList;
}
//# sourceMappingURL=ProgressList.d.ts.map