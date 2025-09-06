import { Widgets } from 'blessed';
import { BaseProps, Component } from './BaseComponent';
import { ComponentVariant, ComponentSize, ComponentState } from '../theming/design-tokens';
export type TreeNode = {
    label: string;
    children?: TreeNode[];
    icon?: string;
    expanded?: boolean;
    selectable?: boolean;
    data?: any;
};
export type TreeProps = BaseProps & {
    data: TreeNode[];
    onSelect?: (path: string[]) => void;
    expandable?: boolean;
    defaultExpanded?: boolean;
    showIcons?: boolean;
    indentSize?: number;
    onExpand?: (node: TreeNode, expanded: boolean) => void;
    onCollapse?: (node: TreeNode) => void;
};
export declare class Tree implements Component<Widgets.ListElement> {
    el: Widgets.ListElement;
    theme: any;
    destroy: () => void;
    private baseComponent;
    private props;
    private data;
    private flat;
    private expandedNodes;
    constructor(props: TreeProps);
    setVariant: (variant: ComponentVariant) => any;
    setSize: (size: ComponentSize) => any;
    setState: (state: ComponentState) => any;
    getConfig: () => any;
    update: (props: Partial<BaseProps>) => any;
    private setupTreeData;
    private flattenTree;
    private updateTreeDisplay;
    private setupEventHandlers;
    private toggleNode;
    private expandNode;
    private collapseNode;
    private findNodeByPath;
    private expandAllNodes;
    setData(data: TreeNode[]): void;
    addNode(parentPath: string[], node: TreeNode): void;
    removeNode(path: string[]): void;
    expand(path: string[]): void;
    collapse(path: string[]): void;
    expandAll(): void;
    collapseAll(): void;
    setNodeExpanded(path: string[], expanded: boolean): void;
    setNodeLabel(path: string[], label: string): void;
    setNodeIcon(path: string[], icon: string): void;
    setNodeSelectable(path: string[], selectable: boolean): void;
    setNodeData(path: string[], data: any): void;
    getNodeData(path: string[]): any;
    getNode(path: string[]): TreeNode | null;
    isNodeExpanded(path: string[]): boolean;
    isNodeSelectable(path: string[]): boolean;
    getExpandedNodesCount(): number;
    getTreeDepth(): number;
    getNodeCount(): number;
    findNodesByLabel(label: string): {
        node: TreeNode;
        path: string[];
    }[];
    searchNodes(query: string): {
        node: TreeNode;
        path: string[];
    }[];
    static create(props: TreeProps): Tree;
    static simple(data: TreeNode[], onSelect?: (path: string[]) => void): Tree;
    static expandable(data: TreeNode[], onSelect?: (path: string[]) => void): Tree;
}
//# sourceMappingURL=Tree.d.ts.map