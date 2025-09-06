"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Tree = void 0;
const blessed_1 = __importDefault(require("blessed"));
const BaseComponent_1 = require("./BaseComponent");
class Tree {
    constructor(props) {
        this.flat = [];
        this.expandedNodes = new Set();
        // Implement required methods by delegating to base component
        this.setVariant = (variant) => this.baseComponent.setVariant(variant);
        this.setSize = (size) => this.baseComponent.setSize(size);
        this.setState = (state) => this.baseComponent.setState(state);
        this.getConfig = () => this.baseComponent.getConfig();
        this.update = (props) => this.baseComponent.update(props);
        this.props = props;
        this.data = props.data;
        const comp = (0, BaseComponent_1.createBoxBase)({
            ...props,
            borderStyle: props.borderStyle && props.borderStyle !== 'none' ? 'line' : undefined,
        }, 'tree');
        // Create tree list
        const el = blessed_1.default.list({
            parent: comp.el,
            style: {
                selected: { bg: comp.theme.accent, fg: comp.theme.background },
                item: { fg: comp.theme.foreground },
            },
            keys: true,
            mouse: true,
            border: props.borderStyle && props.borderStyle !== 'none' ? 'line' : undefined,
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            width: props.width,
            height: props.height,
            label: props.label,
        });
        this.el = el;
        this.theme = comp.theme;
        this.destroy = () => {
            el.destroy();
            comp.destroy();
        };
        this.baseComponent = comp;
        this.setupTreeData();
        this.setupEventHandlers();
    }
    setupTreeData() {
        this.flat = [];
        this.expandedNodes.clear();
        if (this.props.defaultExpanded) {
            this.expandAllNodes(this.data);
        }
        this.flattenTree(this.data, [], 0);
        this.updateTreeDisplay();
    }
    flattenTree(nodes, path, depth) {
        for (const node of nodes) {
            const currentPath = [...path, node.label];
            const isExpanded = this.expandedNodes.has(currentPath.join('/'));
            // Create display text
            let text = '';
            const indent = '  '.repeat(depth);
            if (this.props.showIcons && node.icon) {
                text += `${indent}${node.icon} `;
            }
            else {
                text += indent;
            }
            if (node.children && node.children.length > 0) {
                text += isExpanded ? '▼ ' : '▶ ';
            }
            else {
                text += '  ';
            }
            text += node.label;
            this.flat.push({ text, path: currentPath, node });
            // Add children if expanded
            if (isExpanded && node.children) {
                this.flattenTree(node.children, currentPath, depth + 1);
            }
        }
    }
    updateTreeDisplay() {
        const items = this.flat.map(item => item.text);
        this.el.setItems(items);
        this.el.screen.render();
    }
    setupEventHandlers() {
        const { onSelect, expandable = true } = this.props;
        // Handle selection
        if (onSelect) {
            this.el.on('select', (_item, index) => {
                const item = this.flat[index];
                if (item && item.node.selectable !== false) {
                    onSelect(item.path);
                }
            });
        }
        // Handle expansion/collapse
        if (expandable) {
            this.el.key(['space', 'enter'], () => {
                const selectedIndex = this.el.selected || 0;
                const item = this.flat[selectedIndex];
                if (item && item.node.children && item.node.children.length > 0) {
                    this.toggleNode(item.path);
                }
            });
        }
    }
    toggleNode(path) {
        const pathKey = path.join('/');
        const isExpanded = this.expandedNodes.has(pathKey);
        if (isExpanded) {
            this.collapseNode(path);
        }
        else {
            this.expandNode(path);
        }
    }
    expandNode(path) {
        const pathKey = path.join('/');
        this.expandedNodes.add(pathKey);
        // Find the node and update its expanded state
        const node = this.findNodeByPath(path);
        if (node) {
            node.expanded = true;
            if (this.props.onExpand) {
                this.props.onExpand(node, true);
            }
        }
        this.setupTreeData();
    }
    collapseNode(path) {
        const pathKey = path.join('/');
        this.expandedNodes.delete(pathKey);
        // Remove all expanded children paths
        const pathsToRemove = Array.from(this.expandedNodes).filter(p => p.startsWith(pathKey + '/'));
        pathsToRemove.forEach(p => this.expandedNodes.delete(p));
        // Find the node and update its expanded state
        const node = this.findNodeByPath(path);
        if (node) {
            node.expanded = false;
            if (this.props.onCollapse) {
                this.props.onCollapse(node);
            }
        }
        this.setupTreeData();
    }
    findNodeByPath(path) {
        let current = this.data;
        for (const label of path) {
            const found = current.find(node => node.label === label);
            if (!found || !found.children) {
                return found || null;
            }
            current = found.children;
        }
        return null;
    }
    expandAllNodes(nodes) {
        for (const node of nodes) {
            if (node.children && node.children.length > 0) {
                this.expandedNodes.add([node.label].join('/'));
                this.expandAllNodes(node.children);
            }
        }
    }
    // Method to set tree data
    setData(data) {
        this.data = data;
        this.setupTreeData();
    }
    // Method to add node
    addNode(parentPath, node) {
        const parent = this.findNodeByPath(parentPath);
        if (parent) {
            if (!parent.children) {
                parent.children = [];
            }
            parent.children.push(node);
            this.setupTreeData();
        }
    }
    // Method to remove node
    removeNode(path) {
        if (path.length === 0)
            return;
        const parentPath = path.slice(0, -1);
        const nodeLabel = path[path.length - 1];
        if (parentPath.length === 0) {
            // Root level
            this.data = this.data.filter(node => node.label !== nodeLabel);
        }
        else {
            const parent = this.findNodeByPath(parentPath);
            if (parent && parent.children) {
                parent.children = parent.children.filter(node => node.label !== nodeLabel);
            }
        }
        this.setupTreeData();
    }
    // Method to expand node
    expand(path) {
        this.expandNode(path);
    }
    // Method to collapse node
    collapse(path) {
        this.collapseNode(path);
    }
    // Method to expand all nodes
    expandAll() {
        this.expandAllNodes(this.data);
        this.setupTreeData();
    }
    // Method to collapse all nodes
    collapseAll() {
        this.expandedNodes.clear();
        this.setupTreeData();
    }
    // Method to set node expanded state
    setNodeExpanded(path, expanded) {
        if (expanded) {
            this.expandNode(path);
        }
        else {
            this.collapseNode(path);
        }
    }
    // Method to set node label
    setNodeLabel(path, label) {
        const node = this.findNodeByPath(path);
        if (node) {
            node.label = label;
            this.setupTreeData();
        }
    }
    // Method to set node icon
    setNodeIcon(path, icon) {
        const node = this.findNodeByPath(path);
        if (node) {
            node.icon = icon;
            this.setupTreeData();
        }
    }
    // Method to set node selectable
    setNodeSelectable(path, selectable) {
        const node = this.findNodeByPath(path);
        if (node) {
            node.selectable = selectable;
            this.setupTreeData();
        }
    }
    // Method to set node data
    setNodeData(path, data) {
        const node = this.findNodeByPath(path);
        if (node) {
            node.data = data;
        }
    }
    // Method to get node data
    getNodeData(path) {
        const node = this.findNodeByPath(path);
        return node?.data;
    }
    // Method to get node by path
    getNode(path) {
        return this.findNodeByPath(path);
    }
    // Method to check if node is expanded
    isNodeExpanded(path) {
        const pathKey = path.join('/');
        return this.expandedNodes.has(pathKey);
    }
    // Method to check if node is selectable
    isNodeSelectable(path) {
        const node = this.findNodeByPath(path);
        return node?.selectable !== false;
    }
    // Method to get expanded nodes count
    getExpandedNodesCount() {
        return this.expandedNodes.size;
    }
    // Method to get tree depth
    getTreeDepth() {
        const calculateDepth = (nodes, currentDepth) => {
            let maxDepth = currentDepth;
            for (const node of nodes) {
                if (node.children && node.children.length > 0) {
                    maxDepth = Math.max(maxDepth, calculateDepth(node.children, currentDepth + 1));
                }
            }
            return maxDepth;
        };
        return calculateDepth(this.data, 0);
    }
    // Method to get node count
    getNodeCount() {
        const countNodes = (nodes) => {
            let count = nodes.length;
            for (const node of nodes) {
                if (node.children) {
                    count += countNodes(node.children);
                }
            }
            return count;
        };
        return countNodes(this.data);
    }
    // Method to find nodes by label
    findNodesByLabel(label) {
        const results = [];
        const search = (nodes, path) => {
            for (const node of nodes) {
                if (node.label === label) {
                    results.push({ node, path: [...path, node.label] });
                }
                if (node.children) {
                    search(node.children, [...path, node.label]);
                }
            }
        };
        search(this.data, []);
        return results;
    }
    // Method to search nodes
    searchNodes(query) {
        const results = [];
        const lowerQuery = query.toLowerCase();
        const search = (nodes, path) => {
            for (const node of nodes) {
                if (node.label.toLowerCase().includes(lowerQuery)) {
                    results.push({ node, path: [...path, node.label] });
                }
                if (node.children) {
                    search(node.children, [...path, node.label]);
                }
            }
        };
        search(this.data, []);
        return results;
    }
    // Static method to create tree with specific configuration
    static create(props) {
        return new Tree(props);
    }
    // Static method to create simple tree
    static simple(data, onSelect) {
        return new Tree({ data, onSelect });
    }
    // Static method to create expandable tree
    static expandable(data, onSelect) {
        return new Tree({ data, onSelect, expandable: true, defaultExpanded: false });
    }
}
exports.Tree = Tree;
//# sourceMappingURL=Tree.js.map