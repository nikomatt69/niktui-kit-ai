"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Gauge = void 0;
const blessed_1 = __importDefault(require("blessed"));
const BaseComponent_1 = require("./BaseComponent");
class Gauge {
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
            borderStyle: props.borderStyle && props.borderStyle !== 'none' ? 'line' : undefined,
        }, 'gauge');
        // Create gauge element
        const el = blessed_1.default.box({
            parent: comp.el,
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            width: props.width,
            height: props.height,
            label: props.label,
            tags: true,
        });
        if (props.value !== undefined) {
            this.setValueInternal(el, props.value, props.suffix);
        }
        this.el = el;
        this.theme = comp.theme;
        this.destroy = () => {
            el.destroy();
            comp.destroy();
        };
        this.baseComponent = comp;
    }
    setValue(value) {
        this.setValueInternal(this.el, value);
    }
    setValueInternal(el, value, suffix) {
        const v = Math.max(0, Math.min(100, value));
        const width = typeof el.width === 'number' ? el.width : 30;
        const barWidth = Math.max(1, width - 4);
        const filled = Math.round((v / 100) * barWidth);
        let text = '';
        if (this.props.showBar !== false) {
            text += `[${'█'.repeat(filled)}${' '.repeat(Math.max(0, barWidth - filled))}] `;
        }
        if (this.props.showPercentage !== false) {
            text += `${v}%`;
        }
        if (suffix) {
            text += ` ${suffix}`;
        }
        el.setContent(text);
        el.screen.render();
    }
    // Method to set suffix
    setSuffix(suffix) {
        this.props.suffix = suffix;
        if (this.props.value !== undefined) {
            this.setValueInternal(this.el, this.props.value, suffix);
        }
    }
    // Method to toggle percentage display
    setShowPercentage(show) {
        this.props.showPercentage = show;
        if (this.props.value !== undefined) {
            this.setValueInternal(this.el, this.props.value, this.props.suffix);
        }
    }
    // Method to toggle bar display
    setShowBar(show) {
        this.props.showBar = show;
        if (this.props.value !== undefined) {
            this.setValueInternal(this.el, this.props.value, this.props.suffix);
        }
    }
    // Method to get current value
    getValue() {
        return this.props.value || 0;
    }
    // Static method to create gauge with specific configuration
    static create(props) {
        return new Gauge(props);
    }
}
exports.Gauge = Gauge;
//# sourceMappingURL=Gauge.js.map