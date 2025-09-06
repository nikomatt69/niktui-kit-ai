"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Flex = void 0;
const BaseComponent_1 = require("./BaseComponent");
class Flex {
    constructor(props) {
        // Implement required methods by delegating to base component
        this.setVariant = (variant) => this.baseComponent.setVariant(variant);
        this.setSize = (size) => this.baseComponent.setSize(size);
        this.setState = (state) => this.baseComponent.setState(state);
        this.getConfig = () => this.baseComponent.getConfig();
        this.update = (props) => this.baseComponent.update(props);
        this.props = props;
        this.direction = props.direction || 'row';
        this.gap = props.gap ?? 0;
        this.justify = props.justify || 'start';
        this.align = props.align || 'start';
        const comp = (0, BaseComponent_1.createBoxBase)({
            ...props,
            borderStyle: props.borderStyle && props.borderStyle !== 'none' ? 'line' : undefined,
        }, 'flex');
        this.el = comp.el;
        this.theme = comp.theme;
        this.destroy = comp.destroy;
        this.baseComponent = comp;
        this.layout();
    }
    layout() {
        const children = this.el.children;
        let offset = 0;
        children.forEach((ch) => {
            if (this.direction === 'row') {
                ch.left = offset;
                ch.top = 0;
                offset += (typeof ch.width === 'number' ? ch.width : 10) + this.gap;
            }
            else {
                ch.top = offset;
                ch.left = 0;
                offset += (typeof ch.height === 'number' ? ch.height : 1) + this.gap;
            }
        });
        this.el.screen.render();
    }
    // Method to set direction
    setDirection(direction) {
        this.direction = direction;
        this.layout();
    }
    // Method to set gap
    setGap(gap) {
        this.gap = gap;
        this.layout();
    }
    // Method to set justify
    setJustify(justify) {
        this.justify = justify;
        this.layout();
    }
    // Method to set align
    setAlign(align) {
        this.align = align;
        this.layout();
    }
    // Method to add child
    addChild(child) {
        child.parent = this.el;
        this.layout();
    }
    // Method to remove child
    removeChild(child) {
        child.detach();
        this.layout();
    }
    // Method to reflow layout
    reflow() {
        this.layout();
    }
    // Static method to create flex container with specific configuration
    static create(props) {
        return new Flex(props);
    }
}
exports.Flex = Flex;
//# sourceMappingURL=Flex.js.map