import { Widgets } from 'blessed';
import { BaseProps, Component } from './BaseComponent';
export type HeadingProps = BaseProps & {
    text: string;
    level?: 1 | 2 | 3;
};
export declare class Heading implements Component<Widgets.BoxElement> {
    el: Widgets.BoxElement;
    theme: any;
    destroy: () => void;
    private baseComponent;
    private props;
    constructor(props: HeadingProps);
    setVariant: (variant: any) => any;
    setSize: (size: any) => any;
    setState: (state: any) => any;
    getConfig: () => any;
    update: (props: any) => any;
    setText(text: string, level?: 1 | 2 | 3): void;
    setLevel(level: 1 | 2 | 3): void;
    static create(props: HeadingProps): Heading;
}
//# sourceMappingURL=Heading.d.ts.map