"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProgressBar = void 0;
const blessed_1 = __importDefault(require("blessed"));
const BaseComponent_1 = require("./BaseComponent");
const theme_1 = require("../theming/theme");
const useTerminal_1 = require("../terminal/useTerminal");
class ProgressBar {
    constructor(props) {
        // Per-instance throttle timer to avoid cross-instance interference
        this.progressUpdateTimer = null;
        // Implement required methods by delegating to base component
        this.setVariant = (variant) => this.baseComponent.setVariant(variant);
        this.setSize = (size) => this.baseComponent.setSize(size);
        this.setState = (state) => this.baseComponent.setState(state);
        this.getConfig = () => this.baseComponent.getConfig();
        this.update = (props) => this.baseComponent.update(props);
        const theme = (0, theme_1.resolveTheme)(props.theme);
        const el = blessed_1.default.progressbar({
            parent: props.parent,
            orientation: props.orientation || 'horizontal',
            style: { bg: theme.background, fg: theme.foreground },
            border: props.borderStyle && props.borderStyle !== 'none' ? 'line' : undefined,
            top: props.top,
            left: props.left,
            right: props.right,
            bottom: props.bottom,
            width: props.width,
            height: props.height,
            keys: props.keys ?? true,
            mouse: props.mouse ?? true,
            label: props.label,
        });
        if (props.value !== undefined)
            el.setProgress(Math.max(0, Math.min(100, props.value)));
        this.el = el;
        this.theme = theme;
        this.destroy = () => {
            if (this.progressUpdateTimer) {
                clearTimeout(this.progressUpdateTimer);
                this.progressUpdateTimer = null;
            }
            el.destroy();
        };
        // Create base component for variants support
        this.baseComponent = (0, BaseComponent_1.createBoxBase)({
            ...props,
        }, 'progress-bar');
    }
    setValue(value) {
        const v = Math.max(0, Math.min(100, value));
        this.el.setProgress(v);
        // Throttled render updates (50-100ms)
        if (this.progressUpdateTimer) {
            clearTimeout(this.progressUpdateTimer);
        }
        this.progressUpdateTimer = setTimeout(() => {
            (0, useTerminal_1.safeRender)(this.el.screen);
            this.progressUpdateTimer = null;
        }, 100); // 100ms for smooth updates (80-120ms range)
    }
    // Static method to create progress bar with specific configuration
    static create(props) {
        return new ProgressBar(props);
    }
}
exports.ProgressBar = ProgressBar;
//# sourceMappingURL=ProgressBar.js.map