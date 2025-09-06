"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StatusIndicator = void 0;
const BaseComponent_1 = require("./BaseComponent");
function symbolFor(status) {
    switch (status) {
        case 'running': return '●';
        case 'success': return '✔';
        case 'warning': return '▲';
        case 'error': return '✖';
        case 'idle':
        default: return '○';
    }
}
class StatusIndicator {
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
        }, 'status-indicator');
        this.el = comp.el;
        this.theme = comp.theme;
        this.destroy = comp.destroy;
        this.baseComponent = comp;
        this.status = props.status;
        this.render(props.text);
    }
    setStatus(status, text) {
        this.status = status;
        this.render(text);
    }
    render(text) {
        this.el.setContent(`${symbolFor(this.status)} ${text || this.status}`);
        this.el.screen.render();
    }
    // Static method to create status indicator with specific configuration
    static create(props) {
        return new StatusIndicator(props);
    }
}
exports.StatusIndicator = StatusIndicator;
//# sourceMappingURL=StatusIndicator.js.map