"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TextInput = void 0;
const blessed_1 = __importDefault(require("blessed"));
const theme_1 = require("../theming/theme");
const BaseComponent_1 = require("./BaseComponent");
const useTerminal_1 = require("../terminal/useTerminal");
const design_tokens_1 = require("../theming/design-tokens");
class TextInput {
    constructor(props) {
        // Interactive component guards
        if (process.env.TUI_STRICT === '1' && typeof props.onChange !== 'function') {
            console.warn('[TextInput] onChange missing: component is read-only.');
        }
        const theme = (0, theme_1.resolveTheme)(props.theme);
        const style = (0, BaseComponent_1.computeBlessedStyle)(theme, props);
        // Apply unified focus styling
        if (props.focus) {
            style.border = { fg: design_tokens_1.tokens.color.focus, type: 'line' };
        }
        // Apply disabled styling
        if (props.disabled) {
            style.fg = design_tokens_1.tokens.color.muted;
            style.dim = true;
        }
        const el = blessed_1.default.textbox({
            parent: props.parent,
            inputOnFocus: props.inputOnFocus ?? false,
            value: props.value || "",
            focusable: props.focusable ?? true,
            secret: props.secret ?? props.password ?? false,
            style,
            border: props.borderStyle && props.borderStyle !== "none" ? "line" : undefined,
            top: props.top,
            left: props.left,
            right: props.right,
            bottom: props.bottom,
            width: props.width,
            height: props.height,
            keys: props.keys ?? true,
            mouse: props.mouse ?? true,
            padding: props.padding,
        });
        // Enhanced placeholder handling with unified styling
        if (props.placeholder && !props.value) {
            el.setValue(props.placeholder);
            el.style.fg = design_tokens_1.tokens.color.muted;
            el.on("focus", () => {
                if (el.getValue() === props.placeholder) {
                    el.setValue("");
                    el.style.fg = design_tokens_1.tokens.color.fg;
                    (0, useTerminal_1.safeRender)(el.screen);
                }
            });
            el.on("blur", () => {
                if (!el.getValue()) {
                    el.setValue(props.placeholder);
                    el.style.fg = design_tokens_1.tokens.color.muted;
                }
            });
        }
        // Standardized key handling
        el.key([useTerminal_1.KEY.enter], () => {
            if (props.onSubmit) {
                props.onSubmit(el.getValue() || "");
            }
        });
        el.key([useTerminal_1.KEY.esc], () => {
            el.focus();
        });
        if (props.onChange) {
            el.on("keypress", () => {
                props.onChange(el.getValue() || "");
                (0, useTerminal_1.safeRender)(el.screen);
            });
        }
        this.el = el;
        this.theme = theme;
        this.destroy = () => el.destroy();
    }
    // Required Component interface methods
    setVariant(variant) {
        // TextInput uses direct blessed.js, variant styling applied via computeBlessedStyle
        const newStyle = (0, BaseComponent_1.computeBlessedStyle)(this.theme, { variant });
        Object.assign(this.el.style, newStyle);
        (0, useTerminal_1.safeRender)(this.el.screen);
    }
    setSize(_size) {
        // TextInput uses direct blessed.js, size affects dimensions indirectly
        // Size tokens could be applied here if needed for consistent sizing
    }
    setState(state) {
        // Apply state-specific styling (focus, disabled, etc.)
        if (state === 'disabled') {
            this.el.style.fg = design_tokens_1.tokens.color.muted;
            this.el.style.dim = true;
        }
        else if (state === 'focus') {
            this.el.style.border = { fg: design_tokens_1.tokens.color.focus, type: 'line' };
        }
        (0, useTerminal_1.safeRender)(this.el.screen);
    }
    getConfig() {
        return {
            theme: this.theme,
        };
    }
    update(newProps) {
        // Update component properties
        if (newProps.width !== undefined)
            this.el.width = newProps.width;
        if (newProps.height !== undefined)
            this.el.height = newProps.height;
        if (newProps.top !== undefined)
            this.el.top = newProps.top;
        if (newProps.left !== undefined)
            this.el.left = newProps.left;
        if (newProps.right !== undefined)
            this.el.right = newProps.right;
        if (newProps.bottom !== undefined)
            this.el.bottom = newProps.bottom;
        if (newProps.label !== undefined)
            this.el.setLabel(newProps.label);
        (0, useTerminal_1.safeRender)(this.el.screen);
    }
    // Utility methods
    getValue() {
        return this.el.getValue();
    }
    setValue(value) {
        this.el.setValue(value);
        (0, useTerminal_1.safeRender)(this.el.screen);
    }
    focus() {
        this.el.focus();
    }
}
exports.TextInput = TextInput;
//# sourceMappingURL=TextInput.js.map