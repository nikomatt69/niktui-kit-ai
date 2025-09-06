"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Heading = void 0;
const BaseComponent_1 = require("./BaseComponent");
class Heading {
    constructor(props) {
        // Implement required methods by delegating to base component
        this.setVariant = (variant) => this.baseComponent.setVariant(variant);
        this.setSize = (size) => this.baseComponent.setSize(size);
        this.setState = (state) => this.baseComponent.setState(state);
        this.getConfig = () => this.baseComponent.getConfig();
        this.update = (props) => this.baseComponent.update(props);
        this.props = props;
        const comp = (0, BaseComponent_1.createBoxBase)({
            ...props,
            borderStyle: 'none'
        }, 'heading');
        this.el = comp.el;
        this.theme = comp.theme;
        this.destroy = comp.destroy;
        this.baseComponent = comp;
        const level = props.level || 1;
        const prefix = level === 1 ? '## ' : level === 2 ? '# ' : '';
        this.el.setContent(prefix + props.text);
    }
    // Method to set heading text
    setText(text, level) {
        const headingLevel = level || this.props.level || 1;
        const prefix = headingLevel === 1 ? '## ' : headingLevel === 2 ? '# ' : '';
        this.el.setContent(prefix + text);
        this.el.screen.render();
    }
    // Method to set heading level
    setLevel(level) {
        const prefix = level === 1 ? '## ' : level === 2 ? '# ' : '';
        const text = this.props.text;
        this.el.setContent(prefix + text);
        this.el.screen.render();
    }
    // Static method to create heading with specific configuration
    static create(props) {
        return new Heading(props);
    }
}
exports.Heading = Heading;
//# sourceMappingURL=Heading.js.map