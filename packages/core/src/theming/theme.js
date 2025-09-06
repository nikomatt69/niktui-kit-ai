"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.colorPalettes = exports.darkTheme = exports.lightTheme = void 0;
exports.resolveTheme = resolveTheme;
exports.lightTheme = {
    background: '#ffffff',
    foreground: '#1f2937',
    accent: '#4f46e5',
    success: '#16a34a',
    warning: '#f59e0b',
    error: '#dc2626',
    border: '#d1d5db',
    muted: '#6b7280',
    secondary: '#6b7280',
    surface: '#f9fafb',
    hover: '#f3f4f6',
    active: '#e5e7eb',
    disabled: '#9ca3af',
    borderFocus: '#3b82f6',
    glow: '#3b82f6',
    shadow: '#000000',
    info: '#0ea5e9',
};
exports.darkTheme = {
    background: '#0b1020',
    foreground: '#e5e7eb',
    accent: '#8b5cf6',
    success: '#22c55e',
    warning: '#fbbf24',
    error: '#ef4444',
    border: '#374151',
    muted: '#9ca3af',
    secondary: '#6b7280',
    surface: '#1f2937',
    hover: '#374151',
    active: '#4b5563',
    disabled: '#6b7280',
    borderFocus: '#8b5cf6',
    glow: '#8b5cf6',
    shadow: '#000000',
    info: '#0ea5e9',
};
function resolveTheme(overrides) {
    const base = overrides?.__base === 'light' ? exports.lightTheme : exports.darkTheme;
    const { __base, ...rest } = overrides || {};
    return { ...base, ...rest };
}
// Color palettes for advanced styling
exports.colorPalettes = {
    primary: {
        accent: '#4f46e5',
        glow: '#8b5cf6',
    },
    success: {
        accent: '#16a34a',
        glow: '#22c55e',
    },
    warning: {
        accent: '#f59e0b',
        glow: '#fbbf24',
    },
    error: {
        accent: '#dc2626',
        glow: '#ef4444',
    },
    info: {
        accent: '#0ea5e9',
        glow: '#38bdf8',
    },
};
//# sourceMappingURL=theme.js.map