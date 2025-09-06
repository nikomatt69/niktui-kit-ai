"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Prompt = void 0;
const blessed_1 = __importDefault(require("blessed"));
const BaseComponent_1 = require("./BaseComponent");
class Prompt {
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
            width: props.width || '70%',
            height: props.height || 7,
            top: 'center',
            left: 'center',
            borderStyle: 'line',
            label: ' Prompt ',
        }, 'prompt');
        this.el = comp.el;
        this.theme = comp.theme;
        this.destroy = () => {
            this.input.destroy();
            comp.destroy();
        };
        this.baseComponent = comp;
        this.setupPromptContent();
    }
    setupPromptContent() {
        const { message, placeholder, defaultValue, onCancel } = this.props;
        // Add message text
        blessed_1.default.text({
            parent: this.el,
            content: message,
            top: 1,
            left: 2,
            style: { fg: this.theme.foreground },
        });
        // Create input field
        this.input = blessed_1.default.textbox({
            parent: this.el,
            top: 3,
            left: 2,
            right: 2,
            height: 3,
            // Default false to prevent Blessed double key interpretation
            inputOnFocus: this.props.inputOnFocus ?? false,
            border: { type: 'line' },
            value: defaultValue || '',
            placeholder: placeholder || '',
        });
        // Setup event handlers
        this.input.key(['enter'], () => {
            const value = this.input.getValue() || '';
            this.props.onSubmit(value);
            this.destroy();
        });
        if (onCancel) {
            this.input.key(['escape'], () => {
                onCancel();
                this.destroy();
            });
        }
        // Focus the input
        this.input.focus();
    }
    // Method to set prompt message
    setMessage(message) {
        this.props.message = message;
        const messageText = this.el.children?.[0];
        if (messageText) {
            messageText.setContent(message);
            this.el.screen.render();
        }
    }
    // Method to set input value
    setValue(value) {
        this.input.setValue(value);
        this.el.screen.render();
    }
    // Method to get input value
    getValue() {
        return this.input.getValue() || '';
    }
    // Method to set placeholder
    setPlaceholder(placeholder) {
        this.props.placeholder = placeholder;
        // Note: Blessed TextboxElement doesn't have a 'placeholder' property
        // Placeholder is handled through the initial value
        this.el.screen.render();
    }
    // Method to set default value
    setDefaultValue(value) {
        this.props.defaultValue = value;
        this.input.setValue(value);
        this.el.screen.render();
    }
    // Method to focus input
    focus() {
        this.input.focus();
    }
    // Method to blur input
    blur() {
        // Note: Blessed TextboxElement doesn't have a 'blur' method
        // Focus management is handled differently in Blessed
    }
    // Method to clear input
    clear() {
        this.input.setValue('');
        this.el.screen.render();
    }
    // Method to submit programmatically
    submit() {
        const value = this.getValue();
        this.props.onSubmit(value);
        this.destroy();
    }
    // Method to cancel programmatically
    cancel() {
        if (this.props.onCancel) {
            this.props.onCancel();
        }
        this.destroy();
    }
    // Method to set prompt dimensions
    setDimensions(width, height) {
        this.props.width = width;
        this.props.height = height;
        this.el.width = width;
        this.el.height = height;
        this.el.screen.render();
    }
    // Method to show prompt
    show() {
        this.el.show();
        this.focus();
        this.el.screen.render();
    }
    // Method to hide prompt
    hide() {
        this.el.hide();
        this.el.screen.render();
    }
    // Static method to create prompt with specific configuration
    static create(props) {
        return new Prompt(props);
    }
    // Static method to create simple text prompt
    static text(message, onSubmit) {
        return new Prompt({ message, onSubmit });
    }
    // Static method to create confirmation prompt
    static confirm(message, onConfirm, onCancel) {
        return new Prompt({
            message: `${message} (y/n)`,
            onSubmit: (value) => {
                if (value.toLowerCase() === 'y' || value.toLowerCase() === 'yes') {
                    onConfirm();
                }
                else if (onCancel) {
                    onCancel();
                }
            },
            onCancel,
        });
    }
}
exports.Prompt = Prompt;
//# sourceMappingURL=Prompt.js.map