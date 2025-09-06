"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.KeyHint = void 0;
const BaseComponent_1 = require("./BaseComponent");
class KeyHint {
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
            borderStyle: 'none',
            height: 1
        }, 'key-hint');
        this.el = comp.el;
        this.theme = comp.theme;
        this.destroy = comp.destroy;
        this.baseComponent = comp;
        this.renderHints();
    }
    renderHints() {
        const separator = this.props.separator || '   ';
        const showBrackets = this.props.showBrackets !== false;
        const content = this.props.hints.map(h => {
            const key = showBrackets ? `[${h.key}]` : h.key;
            return `${key} ${h.label}`;
        }).join(separator);
        this.el.setContent(content);
    }
    // Method to set hints
    setHints(hints) {
        this.props.hints = hints;
        this.renderHints();
        this.el.screen.render();
    }
    // Method to add hint
    addHint(hint) {
        this.props.hints.push(hint);
        this.renderHints();
        this.el.screen.render();
    }
    // Method to remove hint by key
    removeHint(key) {
        this.props.hints = this.props.hints.filter(h => h.key !== key);
        this.renderHints();
        this.el.screen.render();
    }
    // Method to clear all hints
    clearHints() {
        this.props.hints = [];
        this.renderHints();
        this.el.screen.render();
    }
    // Method to set separator
    setSeparator(separator) {
        this.props.separator = separator;
        this.renderHints();
        this.el.screen.render();
    }
    // Method to toggle brackets
    setShowBrackets(show) {
        this.props.showBrackets = show;
        this.renderHints();
        this.el.screen.render();
    }
    // Static method to create key hint with specific configuration
    static create(props) {
        return new KeyHint(props);
    }
}
exports.KeyHint = KeyHint;
//# sourceMappingURL=KeyHint.js.map