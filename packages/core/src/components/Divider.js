"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Divider = void 0;
const BaseComponent_1 = require("./BaseComponent");
class Divider {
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
        }, 'divider');
        this.el = comp.el;
        this.theme = comp.theme;
        this.destroy = comp.destroy;
        this.baseComponent = comp;
        this.renderContent();
    }
    renderContent() {
        const width = this.el.width || 50;
        const height = this.el.height || 1;
        const orientation = this.getOrientation();
        const ch = this.props.char || (orientation === 'vertical' ? '│' : '─');
        const txt = this.props.text;
        if (orientation === 'vertical') {
            const lines = [];
            for (let i = 0; i < Math.max(1, height - 2); i++)
                lines.push(ch);
            this.el.setContent(lines.join('\n'));
        }
        else {
            let line = ch.repeat(Math.max(1, width - 2));
            if (txt) {
                const mid = Math.max(0, Math.floor((line.length - txt.length) / 2));
                line = line.slice(0, mid) + txt + line.slice(mid + txt.length);
            }
            this.el.setContent(line);
        }
        this.el.screen.render();
    }
    getOrientation() {
        if (this.props.orientation)
            return this.props.orientation;
        // default to horizontal
        return 'horizontal';
    }
    setChar(char) {
        this.props.char = char;
        this.renderContent();
    }
    // Static method to create divider with specific configuration
    static create(props) {
        return new Divider(props);
    }
}
exports.Divider = Divider;
//# sourceMappingURL=Divider.js.map