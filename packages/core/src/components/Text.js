"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Text = void 0;
const BaseComponent_1 = require("./BaseComponent");
// Safe ANSI & Unicode helper
function sanitizeText(input) {
    // Strip unwanted ANSI sequences if not allowing markup
    return input.replace(/\x1B\[[0-9;]*[A-Za-z]/g, '');
}
class Text {
    constructor(props) {
        // Implement required methods by delegating to base component
        this.setVariant = (variant) => this.baseComponent.setVariant(variant);
        this.setSize = (size) => this.baseComponent.setSize(size);
        this.setState = (state) => this.baseComponent.setState(state);
        this.getConfig = () => this.baseComponent.getConfig();
        this.update = (props) => this.baseComponent.update(props);
        const comp = (0, BaseComponent_1.createBoxBase)({
            ...props,
            borderStyle: 'none'
        }, 'text');
        this.el = comp.el;
        this.theme = comp.theme;
        this.destroy = comp.destroy;
        this.baseComponent = comp;
        // Sanitize content for safe rendering
        const safeContent = sanitizeText(props.content);
        this.el.setContent(safeContent);
        // alignment and wrap are not enforced due to typings; content aligns via blessed defaults
    }
    // Method to set text content
    setText(text) {
        this.el.setContent(text);
        this.el.screen.render();
    }
    // Static method to create text with specific configuration
    static create(props) {
        return new Text(props);
    }
}
exports.Text = Text;
//# sourceMappingURL=Text.js.map