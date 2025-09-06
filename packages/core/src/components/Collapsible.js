"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Collapsible = void 0;
const blessed_1 = __importDefault(require("blessed"));
const BaseComponent_1 = require("./BaseComponent");
class Collapsible {
    constructor(props) {
        // Implement required methods by delegating to base component
        this.setVariant = (variant) => this.baseComponent.setVariant(variant);
        this.setSize = (size) => this.baseComponent.setSize(size);
        this.setState = (state) => this.baseComponent.setState(state);
        this.getConfig = () => this.baseComponent.getConfig();
        this.update = (props) => this.baseComponent.update(props);
        this.props = props;
        this.open = props.defaultOpen ?? true;
        const comp = (0, BaseComponent_1.createBoxBase)({
            ...props,
            borderStyle: 'line',
            label: props.title,
        }, 'collapsible');
        this.el = comp.el;
        this.theme = comp.theme;
        this.destroy = () => {
            this.body.destroy();
            comp.destroy();
        };
        this.baseComponent = comp;
        // Create body content
        this.body = blessed_1.default.box({
            parent: this.el,
            top: 1,
            left: 1,
            right: 1,
            bottom: 1,
            content: props.content || ''
        });
        // Setup keyboard shortcuts
        this.el.key(['space', 'enter'], () => this.toggle());
    }
    toggle() {
        this.open = !this.open;
        this.body.hidden = !this.open;
        this.el.screen.render();
    }
    // Method to set content
    setContent(content) {
        this.props.content = content;
        this.body.setContent(content);
        this.el.screen.render();
    }
    // Method to set title
    setTitle(title) {
        this.props.title = title;
        this.el.setLabel(title);
        this.el.screen.render();
    }
    // Method to open/close programmatically
    setOpen(open) {
        this.open = open;
        this.body.hidden = !open;
        this.el.screen.render();
    }
    // Method to check if open
    isOpen() {
        return this.open;
    }
    // Static method to create collapsible with specific configuration
    static create(props) {
        return new Collapsible(props);
    }
}
exports.Collapsible = Collapsible;
//# sourceMappingURL=Collapsible.js.map