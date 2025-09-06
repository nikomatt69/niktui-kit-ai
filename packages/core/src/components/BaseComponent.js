"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.COMPONENT_DEFAULTS = void 0;
exports.computeBlessedStyle = computeBlessedStyle;
exports.normalizePadding = normalizePadding;
exports.createBoxBase = createBoxBase;
exports.updateBoxTheme = updateBoxTheme;
exports.createResponsiveComponent = createResponsiveComponent;
exports.createCompoundComponent = createCompoundComponent;
const blessed_1 = __importDefault(require("blessed"));
const theme_1 = require("../theming/theme");
const variants_1 = require("../utils/variants");
// Default values for consistent behavior
exports.COMPONENT_DEFAULTS = {
    variant: 'default',
    size: 'md',
    tone: 'neutral',
    padding: 2,
    radius: 1,
    focus: false,
    disabled: false,
};
// Enhanced style computation with unified props API
function computeBlessedStyle(theme, props, componentName, variant, size) {
    // Import tokens for unified styling
    const { tokens } = require('../theming/design-tokens');
    const baseStyle = {
        bg: props.bg || theme.background,
        fg: props.fg || theme.foreground,
        border: {
            fg: props.borderColor || theme.border,
        },
    };
    // Apply unified variant mapping
    if (props.variant) {
        switch (props.variant) {
            case 'muted':
                baseStyle.fg = tokens.color.muted;
                baseStyle.bg = tokens.color.bg;
                break;
            case 'ghost':
                baseStyle.bg = 'transparent';
                baseStyle.fg = tokens.color.fg;
                break;
            case 'destructive':
                baseStyle.fg = tokens.color.error;
                baseStyle.bg = tokens.color.bg;
                break;
            case 'primary':
                baseStyle.fg = tokens.color.bg;
                baseStyle.bg = tokens.color.info;
                break;
            case 'secondary':
                baseStyle.fg = tokens.color.fg;
                baseStyle.bg = tokens.color.muted;
                break;
            case 'outline':
                baseStyle.bg = 'transparent';
                baseStyle.fg = tokens.color.info;
                baseStyle.border = { fg: tokens.color.info };
                break;
            case 'success':
                baseStyle.fg = tokens.color.bg;
                baseStyle.bg = tokens.color.success;
                break;
            case 'warning':
                baseStyle.fg = tokens.color.bg;
                baseStyle.bg = tokens.color.warning;
                break;
            case 'error':
                baseStyle.fg = tokens.color.bg;
                baseStyle.bg = tokens.color.error;
                break;
            case 'info':
                baseStyle.fg = tokens.color.bg;
                baseStyle.bg = tokens.color.info;
                break;
        }
    }
    // Apply tone-based styling
    if (props.tone) {
        switch (props.tone) {
            case 'info':
                baseStyle.fg = tokens.color.info;
                break;
            case 'success':
                baseStyle.fg = tokens.color.success;
                break;
            case 'warning':
                baseStyle.fg = tokens.color.warning;
                break;
            case 'error':
                baseStyle.fg = tokens.color.error;
                break;
        }
    }
    // Apply size-based padding
    if (props.size && tokens.space) {
        const sizeIndex = ['xs', 'sm', 'md', 'lg', 'xl'].indexOf(props.size);
        if (sizeIndex >= 0 && tokens.space[sizeIndex]) {
            baseStyle.padding = tokens.space[sizeIndex];
        }
    }
    // Apply custom padding
    if (props.padding !== undefined) {
        baseStyle.padding = props.padding;
    }
    // Apply radius
    if (props.radius !== undefined && tokens.radius) {
        const radiusIndex = Math.min(props.radius, tokens.radius.length - 1);
        baseStyle.borderRadius = tokens.radius[radiusIndex];
    }
    // Apply focus state
    if (props.focus) {
        baseStyle.border = { fg: tokens.color.focus, type: 'line' };
    }
    // Apply disabled state
    if (props.disabled) {
        baseStyle.fg = tokens.color.muted;
        baseStyle.dim = true;
    }
    // Apply component-specific tokens if available (legacy)
    if (componentName && variant && size) {
        const componentTokens = (0, variants_1.getComponentTokens)(componentName, variant, size);
        Object.assign(baseStyle, componentTokens);
    }
    // Apply custom styling props (legacy)
    if (props.borderRadius) {
        baseStyle.borderRadius = props.borderRadius;
    }
    if (props.shadow) {
        baseStyle.shadow = props.shadow;
    }
    if (props.animation) {
        baseStyle.animation = props.animation;
    }
    return baseStyle;
}
// Enhanced padding normalization
function normalizePadding(p) {
    if (!p && p !== 0)
        return undefined;
    if (Array.isArray(p)) {
        if (p.length === 2) {
            const [v, h] = p;
            return { top: v, bottom: v, left: h, right: h };
        }
        else if (p.length === 4) {
            const [top, right, bottom, left] = p;
            return { top, right, bottom, left };
        }
    }
    if (typeof p === "object" && !Array.isArray(p)) {
        return p;
    }
    return {
        top: p,
        bottom: p,
        left: p,
        right: p,
    };
}
// Enhanced box creation with variants
function createBoxBase(props, componentName) {
    // Handle deprecated props with soft deprecation warnings
    const processedProps = { ...props };
    // Deprecation warnings (only in debug mode)
    if (process.env.TUI_DEBUG === '1') {
        if ('rounded' in props && !('radius' in props)) {
            console.warn(`[core/${componentName || 'Component'}] "rounded" is deprecated: use "radius".`);
            processedProps.radius = props.rounded;
        }
        if ('p' in props && !('padding' in props)) {
            console.warn(`[core/${componentName || 'Component'}] "p" is deprecated: use "padding".`);
            processedProps.padding = props.p;
        }
        if ('color' in props && !('tone' in props)) {
            console.warn(`[core/${componentName || 'Component'}] "color" is deprecated: use "tone".`);
            processedProps.tone = props.color;
        }
    }
    // Apply defaults with proper precedence
    const opts = { ...exports.COMPONENT_DEFAULTS, ...processedProps };
    const theme = (0, theme_1.resolveTheme)(opts.theme);
    const variant = opts.variant;
    const size = opts.size;
    const state = opts.state || "default";
    // Get component-specific styling
    const componentTokens = componentName
        ? (0, variants_1.getComponentTokens)(componentName, variant, size)
        : {};
    const baseStyle = computeBlessedStyle(theme, opts, componentName, variant, size);
    // Merge styles
    const mergedStyle = (0, variants_1.mergeComponentStyles)(baseStyle, componentTokens, {}, opts.blessedProps?.style || {});
    const el = blessed_1.default.box({
        parent: opts.parent,
        label: opts.label,
        keys: opts.keys ?? true,
        mouse: opts.mouse ?? true,
        scrollable: opts.scrollable ?? false,
        focusable: opts.focusable ?? true,
        top: opts.top,
        left: opts.left,
        right: opts.right,
        bottom: opts.bottom,
        width: opts.width,
        height: opts.height,
        border: opts.border
            ? typeof opts.border === "string"
                ? opts.border
                : opts.border.type || "line"
            : opts.borderStyle && opts.borderStyle !== "none"
                ? "line"
                : undefined,
        padding: normalizePadding(opts.padding),
        style: mergedStyle,
    });
    // Memory cleanup utility
    const disposers = [];
    function onDispose(fn) { disposers.push(fn); }
    const component = {
        el,
        theme,
        destroy: () => {
            // Clean up all registered disposers
            disposers.splice(0).forEach(fn => fn());
            el.destroy();
        },
        setVariant: (newVariant) => {
            if (componentName) {
                const newTokens = (0, variants_1.getComponentTokens)(componentName, newVariant, size);
                const newStyle = (0, variants_1.mergeComponentStyles)(baseStyle, newTokens, {});
                el.style = newStyle;
                el.screen.render();
            }
        },
        setSize: (newSize) => {
            if (componentName) {
                const newTokens = (0, variants_1.getComponentTokens)(componentName, variant, newSize);
                const newStyle = (0, variants_1.mergeComponentStyles)(baseStyle, newTokens, {});
                el.style = newStyle;
                el.screen.render();
            }
        },
        setState: (newState) => {
            // Apply state-specific styling
            const stateStyle = getStateStyle(newState, theme);
            Object.assign(el.style, stateStyle);
            el.screen.render();
        },
        getConfig: () => ({
            variant,
            size,
            state,
            theme,
            responsive: props.responsive,
        }),
        update: (newProps) => {
            // Update component properties
            Object.assign(props, newProps);
            // Recompute styles if needed
            if (newProps.variant || newProps.size || newProps.state) {
                const newVariant = newProps.variant || variant;
                const newSize = newProps.size || size;
                const newState = newProps.state || state;
                if (componentName) {
                    const newTokens = (0, variants_1.getComponentTokens)(componentName, newVariant, newSize);
                    const newStyle = (0, variants_1.mergeComponentStyles)(baseStyle, newTokens, {});
                    el.style = newStyle;
                }
                // Apply state styling
                const stateStyle = getStateStyle(newState, theme);
                Object.assign(el.style, stateStyle);
            }
            // Update element properties
            if (newProps.width !== undefined)
                el.width = newProps.width;
            if (newProps.height !== undefined)
                el.height = newProps.height;
            if (newProps.top !== undefined)
                el.top = newProps.top;
            if (newProps.left !== undefined)
                el.left = newProps.left;
            if (newProps.right !== undefined)
                el.right = newProps.right;
            if (newProps.bottom !== undefined)
                el.bottom = newProps.bottom;
            if (newProps.label !== undefined)
                el.setLabel(newProps.label);
            el.screen.render();
        },
    };
    return component;
}
// State-specific styling
function getStateStyle(state, theme) {
    switch (state) {
        case "hover":
            return {
                bg: theme.accent,
                fg: theme.background,
            };
        case "focus":
            return {
                border: { fg: theme.accent, type: "line" },
            };
        case "active":
            return {
                bg: theme.accent, // Use accent instead of primary
                fg: theme.background,
            };
        case "disabled":
            return {
                bg: theme.muted,
                fg: theme.foreground,
            };
        case "loading":
            return {
                bg: theme.muted,
                fg: theme.foreground,
            };
        default:
            return {};
    }
}
// Enhanced theme update with variants
function updateBoxTheme(component, themeOverrides, variant, size) {
    const newTheme = (0, theme_1.resolveTheme)(themeOverrides);
    component.theme = newTheme;
    const config = component.getConfig();
    const newVariant = variant || config.variant;
    const newSize = size || config.size;
    // Recompute styles with new theme and variants
    const baseStyle = computeBlessedStyle(newTheme, {}, undefined, newVariant, newSize);
    component.el.style = baseStyle;
    component.el.screen.render();
}
// Utility function to create responsive components
function createResponsiveComponent(createFn, props, breakpoints) {
    const component = createFn(props);
    // Store responsive configuration
    const responsiveConfig = {
        breakpoints,
        currentBreakpoint: "default",
    };
    // Add responsive methods
    component.setBreakpoint = (breakpoint) => {
        if (breakpoints[breakpoint]) {
            responsiveConfig.currentBreakpoint = breakpoint;
            component.update(breakpoints[breakpoint]);
        }
    };
    component.getResponsiveConfig = () => responsiveConfig;
    return component;
}
// Utility function to create compound components
function createCompoundComponent(components, layout, options) {
    const { spacing = 1, alignment = "start", distribution = "start", } = options || {};
    // Layout logic based on type
    switch (layout) {
        case "horizontal":
            layoutComponentsHorizontally(components, spacing, alignment, distribution);
            break;
        case "vertical":
            layoutComponentsVertically(components, spacing, alignment, distribution);
            break;
        case "grid":
            layoutComponentsInGrid(components, spacing, alignment);
            break;
    }
    return components;
}
function layoutComponentsHorizontally(components, spacing, alignment, distribution) {
    let currentLeft = 0;
    components.forEach((component, index) => {
        component.el.left = currentLeft;
        if (distribution === "space-between" && index < components.length - 1) {
            currentLeft += component.el.width + spacing;
        }
        else if (distribution === "space-around") {
            currentLeft += component.el.width + spacing;
        }
        else {
            currentLeft += component.el.width + spacing;
        }
    });
}
function layoutComponentsVertically(components, spacing, alignment, distribution) {
    let currentTop = 0;
    components.forEach((component, index) => {
        component.el.top = currentTop;
        if (distribution === "space-between" && index < components.length - 1) {
            currentTop += component.el.height + spacing;
        }
        else if (distribution === "space-around") {
            currentTop += component.el.height + spacing;
        }
        else {
            currentTop += component.el.height + spacing;
        }
    });
}
function layoutComponentsInGrid(components, spacing, alignment) {
    // Simple grid layout - can be enhanced
    const cols = Math.ceil(Math.sqrt(components.length));
    const rows = Math.ceil(components.length / cols);
    components.forEach((component, index) => {
        const col = index % cols;
        const row = Math.floor(index / cols);
        component.el.left = col * (component.el.width + spacing);
        component.el.top = row * (component.el.height + spacing);
    });
}
//# sourceMappingURL=BaseComponent.js.map