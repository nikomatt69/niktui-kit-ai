"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Checkbox = void 0;
const blessed_1 = __importDefault(require("blessed"));
const BaseComponent_1 = require("./BaseComponent");
class Checkbox {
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
        }, 'checkbox');
        // Create checkbox element
        const el = blessed_1.default.checkbox({
            parent: comp.el,
            content: props.text,
            checked: props.checked ?? false,
            mouse: props.mouse ?? true,
            keys: props.keys ?? true,
            focusable: props.focusable ?? true,
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            width: props.width,
            height: props.height,
            label: props.label,
            padding: props.padding,
        });
        if (props.onChange) {
            el.on('check', () => props.onChange(true));
            el.on('uncheck', () => props.onChange(false));
        }
        this.el = el;
        this.theme = comp.theme;
        this.destroy = () => {
            el.destroy();
            comp.destroy();
        };
        this.baseComponent = comp;
    }
    // Method to set checkbox text
    setText(text) {
        this.props.text = text;
        this.el.setContent(text);
        this.el.screen.render();
    }
    // Method to set checked state
    setChecked(checked) {
        this.props.checked = checked;
        this.el.checked = checked;
        this.el.screen.render();
    }
    // Method to toggle checkbox
    toggle() {
        const newChecked = !this.el.checked;
        this.setChecked(newChecked);
    }
    // Method to get current state
    isChecked() {
        return this.el.checked;
    }
    // Static method to create checkbox with specific configuration
    static create(props) {
        return new Checkbox(props);
    }
}
exports.Checkbox = Checkbox;
//# sourceMappingURL=Checkbox.js.map