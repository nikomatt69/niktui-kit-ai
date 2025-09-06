import { Widgets } from 'blessed';
import { BaseProps, Component } from './BaseComponent';
import { ComponentVariant, ComponentSize, ComponentState } from '../theming/design-tokens';
export type FlexProps = BaseProps & {
    direction?: 'row' | 'column';
    gap?: number;
    justify?: 'start' | 'center' | 'end' | 'space-between' | 'space-around';
    align?: 'start' | 'center' | 'end' | 'stretch';
};
export declare class Flex implements Component<Widgets.BoxElement> {
    el: Widgets.BoxElement;
    theme: any;
    destroy: () => void;
    private baseComponent;
    private props;
    private direction;
    private gap;
    private justify;
    private align;
    constructor(props: FlexProps);
    setVariant: (variant: ComponentVariant) => any;
    setSize: (size: ComponentSize) => any;
    setState: (state: ComponentState) => any;
    getConfig: () => any;
    update: (props: Partial<BaseProps>) => any;
    private layout;
    setDirection(direction: 'row' | 'column'): void;
    setGap(gap: number): void;
    setJustify(justify: 'start' | 'center' | 'end' | 'space-between' | 'space-around'): void;
    setAlign(align: 'start' | 'center' | 'end' | 'stretch'): void;
    addChild(child: Widgets.BlessedElement): void;
    removeChild(child: Widgets.BlessedElement): void;
    reflow(): void;
    static create(props: FlexProps): Flex;
}
//# sourceMappingURL=Flex.d.ts.map