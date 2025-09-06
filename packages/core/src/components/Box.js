"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Box = void 0;
const BaseComponent_1 = require("./BaseComponent");
const useTerminal_1 = require("../terminal/useTerminal");
// Stable width tracking for consistent layouts during streaming
let maxContentWidth = 0;
class Box {
    constructor(props) {
        // Implement required methods by delegating to base component
        this.setVariant = (variant) => this.baseComponent.setVariant(variant);
        this.setSize = (size) => this.baseComponent.setSize(size);
        this.setState = (state) => this.baseComponent.setState(state);
        this.getConfig = () => this.baseComponent.getConfig();
        this.update = (props) => this.baseComponent.update(props);
        const comp = (0, BaseComponent_1.createBoxBase)({
            ...props,
        }, "box");
        this.el = comp.el;
        this.theme = comp.theme;
        this.destroy = comp.destroy;
        this.baseComponent = comp;
        if (props.content)
            this.el.setContent(props.content);
    }
    // Method to set content with stable width
    setContent(content) {
        // Track maximum content width for stable layouts
        const contentWidth = content.length;
        if (contentWidth > maxContentWidth) {
            maxContentWidth = contentWidth;
        }
        // Set minimum width to prevent layout shifts during streaming
        if (!this.el.width || this.el.width === 'auto') {
            this.el.width = Math.max(maxContentWidth + 4, 20); // +4 for padding/borders
        }
        this.el.setContent(content);
        (0, useTerminal_1.safeRender)(this.el.screen);
    }
    // Static method to create box with specific configuration
    static create(props) {
        return new Box(props);
    }
}
exports.Box = Box;
//# sourceMappingURL=Box.js.map