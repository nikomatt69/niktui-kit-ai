"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HelpOverlay = void 0;
const blessed_1 = __importDefault(require("blessed"));
const BaseComponent_1 = require("./BaseComponent");
class HelpOverlay {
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
        }, 'help-overlay');
        this.overlay = comp.el;
        // Create help content box
        const el = blessed_1.default.box({
            parent: this.overlay,
            width: props.width || '80%',
            height: props.height || '80%',
            top: 'center',
            left: 'center',
            border: { type: 'line' },
            content: props.content,
            scrollable: true,
            alwaysScroll: true,
            label: props.title || ' Help '
        });
        // Setup keyboard shortcuts
        this.overlay.key(['escape', 'q'], () => {
            props.onClose?.();
            this.destroy();
        });
        this.el = el;
        this.theme = comp.theme;
        this.destroy = () => {
            el.destroy();
            comp.destroy();
        };
        this.baseComponent = comp;
    }
    // Method to set help content
    setContent(content) {
        this.props.content = content;
        this.el.setContent(content);
        this.el.screen.render();
    }
    // Method to set help title
    setTitle(title) {
        this.props.title = title;
        this.el.setLabel(` ${title} `);
        this.el.screen.render();
    }
    // Method to show overlay
    show() {
        this.overlay.show();
        this.el.screen.render();
    }
    // Method to hide overlay
    hide() {
        this.overlay.hide();
        this.el.screen.render();
    }
    // Method to close overlay
    close() {
        this.props.onClose?.();
        this.destroy();
    }
    // Static method to create help overlay with specific configuration
    static create(props) {
        return new HelpOverlay(props);
    }
}
exports.HelpOverlay = HelpOverlay;
//# sourceMappingURL=HelpOverlay.js.map