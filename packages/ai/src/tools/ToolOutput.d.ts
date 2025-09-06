import { Widgets } from 'blessed';
export type ToolOutputProps = {
    parent: Widgets.Node;
    title?: string;
};
export declare class ToolOutput {
    el: Widgets.BoxElement;
    constructor(props: ToolOutputProps);
    append(line: string): void;
}
