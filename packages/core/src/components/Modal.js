"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Modal = void 0;
const blessed_1 = __importDefault(require("blessed"));
const BaseComponent_1 = require("./BaseComponent");
class Modal {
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
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            bg: 'black',
        }, 'modal');
        this.overlay = comp.el;
        // Create modal content box
        const el = blessed_1.default.box({
            parent: this.overlay,
            width: props.width || '70%',
            height: props.height || '60%',
            top: 'center',
            left: 'center',
            border: 'line',
            label: props.title || ' Modal '
        });
        if (props.content) {
            el.setContent(props.content);
        }
        // Setup keyboard shortcuts if closable
        if (props.closable !== false) {
            this.overlay.key(['escape', 'q'], () => {
                props.onClose?.();
                this.destroy();
            });
        }
        this.el = el;
        this.theme = comp.theme;
        this.destroy = () => {
            el.destroy();
            comp.destroy();
        };
        this.baseComponent = comp;
    }
    // Method to set modal content
    setContent(content) {
        this.props.content = content;
        this.el.setContent(content);
        this.el.screen.render();
    }
    // Method to set modal title
    setTitle(title) {
        this.props.title = title;
        this.el.setLabel(` ${title} `);
        this.el.screen.render();
    }
    // Method to set modal dimensions
    setDimensions(width, height) {
        this.props.width = width;
        this.props.height = height;
        this.el.width = width;
        this.el.height = height;
        this.el.screen.render();
    }
    // Method to show modal
    show() {
        this.overlay.show();
        this.el.screen.render();
    }
    // Method to hide modal
    hide() {
        this.overlay.hide();
        this.el.screen.render();
    }
    // Method to close modal
    close() {
        this.props.onClose?.();
        this.destroy();
    }
    // Method to set closable state
    setClosable(closable) {
        this.props.closable = closable;
        if (closable) {
            this.overlay.key(['escape', 'q'], () => {
                this.props.onClose?.();
                this.destroy();
            });
        }
        else {
            this.overlay.unkey(['escape', 'q'], () => {
                this.props.onClose?.();
                this.destroy();
            });
        }
    }
    // Method to add custom key handler
    addKeyHandler(key, handler) {
        this.overlay.key(key, handler);
    }
    // Method to remove key handler
    removeKeyHandler(key) {
        this.overlay.unkey(key, () => {
            this.props.onClose?.();
            this.destroy();
        });
    }
    // Static method to create modal with specific configuration
    static create(props) {
        return new Modal(props);
    }
}
exports.Modal = Modal;
//# sourceMappingURL=Modal.js.map