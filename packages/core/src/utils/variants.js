"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.variants = void 0;
exports.cn = cn;
exports.createVariants = createVariants;
exports.getComponentTokens = getComponentTokens;
exports.mergeComponentStyles = mergeComponentStyles;
exports.createResponsiveVariants = createResponsiveVariants;
exports.createCompoundVariants = createCompoundVariants;
exports.createContextVariants = createContextVariants;
// Utility functions for component variants and composition
const design_tokens_1 = require("../theming/design-tokens");
// Utility function to merge class names (similar to clsx/cva)
function cn(...inputs) {
    return inputs
        .filter(Boolean)
        .map(input => {
        if (typeof input === 'string')
            return input;
        if (typeof input === 'object') {
            return Object.entries(input)
                .filter(([, value]) => Boolean(value))
                .map(([key]) => key)
                .join(' ');
        }
        return '';
    })
        .join(' ')
        .trim();
}
// Utility function to create variants (similar to cva)
function createVariants(config) {
    return function getVariants(props = {}) {
        const { variant = config.defaultVariants?.variant || 'default', size = config.defaultVariants?.size || 'md', state = config.defaultVariants?.state || 'default', ...rest } = props;
        const variantClasses = config.variants[variant] || {};
        const sizeClasses = config.sizes[size] || {};
        const stateClasses = config.states[state] || {};
        return {
            classes: cn(config.base, variantClasses, sizeClasses, stateClasses),
            variant,
            size,
            state,
            ...rest,
        };
    };
}
// Utility function to get component tokens
function getComponentTokens(componentName, variant, size) {
    const componentConfig = design_tokens_1.tokens.componentTokens[componentName];
    if (!componentConfig)
        return {};
    const variantTokens = variant ? componentConfig.variants[variant] : {};
    const sizeTokens = size ? componentConfig.sizes[size] : {};
    return {
        ...variantTokens,
        ...sizeTokens,
    };
}
// Utility function to merge component styles
function mergeComponentStyles(baseStyles, variantStyles, sizeStyles, customStyles = {}) {
    return {
        ...baseStyles,
        ...variantStyles,
        ...sizeStyles,
        ...customStyles,
    };
}
// Utility function to create responsive variants
function createResponsiveVariants(config) {
    return function getResponsiveVariants(props = {}) {
        const { responsive, ...variantProps } = props;
        const baseVariants = createVariants(config)(variantProps);
        if (!responsive)
            return baseVariants;
        // Apply responsive overrides
        const responsiveClasses = Object.entries(responsive)
            .map(([breakpoint, overrides]) => {
            // In TUI, we can use different styling for different screen sizes
            // This is a simplified version - in practice you'd want more sophisticated logic
            return `${breakpoint}:${JSON.stringify(overrides)}`;
        })
            .join(' ');
        return {
            ...baseVariants,
            classes: cn(baseVariants.classes, responsiveClasses),
            responsive,
        };
    };
}
// Utility function to create compound variants
function createCompoundVariants(config, compoundVariants) {
    return function getCompoundVariants(props = {}) {
        const baseVariants = createVariants(config)(props);
        // Check for compound variants
        const compoundClass = compoundVariants
            .find(cv => Object.entries(cv.variants).every(([key, value]) => props[key] === value))?.className || '';
        return {
            ...baseVariants,
            classes: cn(baseVariants.classes, compoundClass),
        };
    };
}
// Utility function to create context-based variants
function createContextVariants(config, contextKey) {
    return function getContextVariants(props = {}, context = {}) {
        const baseVariants = createVariants(config)(props);
        const contextValue = context[contextKey];
        if (!contextValue)
            return baseVariants;
        // Apply context-based overrides
        const contextClasses = config.variants[contextValue] || {};
        return {
            ...baseVariants,
            classes: cn(baseVariants.classes, contextClasses),
            context: contextValue,
        };
    };
}
// Export all utilities
exports.variants = {
    cn,
    createVariants,
    createResponsiveVariants,
    createCompoundVariants,
    createContextVariants,
    getComponentTokens,
    mergeComponentStyles,
};
//# sourceMappingURL=variants.js.map