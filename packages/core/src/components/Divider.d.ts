import { Widgets } from 'blessed';
import { BaseProps, Component } from './BaseComponent';
export type DividerProps = BaseProps & {
    orientation?: 'horizontal' | 'vertical';
    text?: string;
    color?: string;
    style?: 'solid' | 'dashed' | 'dotted';
    char?: string;
};
export declare class Divider implements Component<Widgets.BoxElement> {
    el: Widgets.BoxElement;
    theme: any;
    destroy: () => void;
    private baseComponent;
    private props;
    constructor(props: DividerProps);
    setVariant: (variant: any) => any;
    setSize: (size: any) => any;
    setState: (state: any) => any;
    getConfig: () => any;
    update: (props: any) => any;
    private renderContent;
    private getOrientation;
    setChar(char: string): void;
    static create(props: DividerProps): Divider;
}
//# sourceMappingURL=Divider.d.ts.map