"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cn = cn;
exports.resolveBlessedColor = resolveBlessedColor;
exports.resolveVariants = resolveVariants;
const clsx_1 = require("clsx");
const tailwind_merge_1 = require("tailwind-merge");
function cn(...inputs) {
    return (0, tailwind_merge_1.twMerge)((0, clsx_1.clsx)(inputs));
}
/**
 * Resolve blessed color from design token
 */
function resolveBlessedColor(token, tokens) {
    const parts = token.split('.');
    let value = tokens;
    for (const part of parts) {
        value = value?.[part];
    }
    return typeof value === 'string' ? value : token;
}
/**
 * Merge variant props for blessed components
 */
function resolveVariants(props, config) {
    const { variant, size, tone, ...rest } = props;
    if (!config.variants)
        return props;
    const componentVariants = config.variants[props.component] || {};
    const variantStyles = {
        ...componentVariants.variant?.[variant],
        ...componentVariants.size?.[size],
        ...componentVariants.tone?.[tone]
    };
    return { ...rest, ...variantStyles };
}
//# sourceMappingURL=utils.js.map