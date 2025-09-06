"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Grid = void 0;
const BaseComponent_1 = require("./BaseComponent");
class Grid {
    constructor(props) {
        // Implement required methods by delegating to base component
        this.setVariant = (variant) => this.baseComponent.setVariant(variant);
        this.setSize = (size) => this.baseComponent.setSize(size);
        this.setState = (state) => this.baseComponent.setState(state);
        this.getConfig = () => this.baseComponent.getConfig();
        this.update = (props) => this.baseComponent.update(props);
        this.props = props;
        this.columns = props.columns;
        this.rows = props.rows;
        this.gap = props.gap ?? 0;
        this.autoSize = props.autoSize ?? false;
        const comp = (0, BaseComponent_1.createBoxBase)({
            ...props,
            borderStyle: props.borderStyle && props.borderStyle !== 'none' ? 'line' : undefined,
        }, 'grid');
        this.el = comp.el;
        this.theme = comp.theme;
        this.destroy = comp.destroy;
        this.baseComponent = comp;
        this.layout();
    }
    layout() {
        const children = this.el.children;
        const cw = Math.floor(this.el.width / this.columns) - this.gap;
        const ch = Math.floor(this.el.height / this.rows) - this.gap;
        children.forEach((chEl, i) => {
            const r = Math.floor(i / this.columns);
            const c = i % this.columns;
            chEl.left = c * (cw + this.gap);
            chEl.top = r * (ch + this.gap);
            chEl.width = cw;
            chEl.height = ch;
        });
        this.el.screen.render();
    }
    // Method to set grid dimensions
    setDimensions(columns, rows) {
        this.columns = columns;
        this.rows = rows;
        this.layout();
    }
    // Method to set gap
    setGap(gap) {
        this.gap = gap;
        this.layout();
    }
    // Method to add child at specific position
    addChildAt(child, column, row) {
        if (column >= 0 && column < this.columns && row >= 0 && row < this.rows) {
            child.parent = this.el;
            const index = row * this.columns + column;
            // Insert at specific position
            const children = this.el.children;
            children.splice(index, 0, child);
            this.layout();
        }
    }
    // Method to remove child
    removeChild(child) {
        child.detach();
        this.layout();
    }
    // Method to get child at position
    getChildAt(column, row) {
        if (column >= 0 && column < this.columns && row >= 0 && row < this.rows) {
            const index = row * this.columns + column;
            const children = this.el.children;
            return children[index];
        }
        return undefined;
    }
    // Method to reflow layout
    reflow() {
        this.layout();
    }
    // Static method to create grid with specific configuration
    static create(props) {
        return new Grid(props);
    }
}
exports.Grid = Grid;
//# sourceMappingURL=Grid.js.map