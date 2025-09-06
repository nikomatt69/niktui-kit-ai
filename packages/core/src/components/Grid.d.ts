import { Widgets } from 'blessed';
import { BaseProps, Component } from './BaseComponent';
import { ComponentVariant, ComponentSize, ComponentState } from '../theming/design-tokens';
export type GridProps = BaseProps & {
    columns: number;
    rows: number;
    gap?: number;
    autoSize?: boolean;
};
export declare class Grid implements Component<Widgets.BoxElement> {
    el: Widgets.BoxElement;
    theme: any;
    destroy: () => void;
    private baseComponent;
    private props;
    private columns;
    private rows;
    private gap;
    private autoSize;
    constructor(props: GridProps);
    setVariant: (variant: ComponentVariant) => any;
    setSize: (size: ComponentSize) => any;
    setState: (state: ComponentState) => any;
    getConfig: () => any;
    update: (props: Partial<BaseProps>) => any;
    private layout;
    setDimensions(columns: number, rows: number): void;
    setGap(gap: number): void;
    addChildAt(child: Widgets.BlessedElement, column: number, row: number): void;
    removeChild(child: Widgets.BlessedElement): void;
    getChildAt(column: number, row: number): Widgets.BlessedElement | undefined;
    reflow(): void;
    static create(props: GridProps): Grid;
}
//# sourceMappingURL=Grid.d.ts.map