import { Widgets } from 'blessed';
export type ToolItem = {
    name: string;
    description?: string;
};
export type ToolSelectorProps = {
    parent: Widgets.Node;
    tools: ToolItem[];
    onSelect?: (tool: ToolItem) => void;
};
export declare class ToolSelector {
    el: Widgets.ListElement;
    constructor(props: ToolSelectorProps);
}
