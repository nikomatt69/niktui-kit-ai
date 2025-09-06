import { Widgets } from 'blessed';
export type ToolProgressProps = {
    parent: Widgets.Node;
    label?: string;
};
export declare class ToolProgress {
    el: Widgets.BoxElement;
    private bar;
    constructor(props: ToolProgressProps);
    setValue(v: number): void;
}
