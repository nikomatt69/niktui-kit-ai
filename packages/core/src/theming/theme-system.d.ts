/**
 * Type-safe theming system for TUI-Kit-AI
 * Inspired by shadcn/ui's CSS variables approach adapted for terminal
 */
import type { ColorValue, ComponentVariant, ComponentSize, ThemeMode } from '../types/core-types';
/**
 * Core color palette - semantic colors that adapt to theme mode
 */
export interface ColorTokens {
    readonly background: ColorValue;
    readonly foreground: ColorValue;
    readonly card: ColorValue;
    readonly cardForeground: ColorValue;
    readonly popover: ColorValue;
    readonly popoverForeground: ColorValue;
    readonly primary: ColorValue;
    readonly primaryForeground: ColorValue;
    readonly secondary: ColorValue;
    readonly secondaryForeground: ColorValue;
    readonly muted: ColorValue;
    readonly mutedForeground: ColorValue;
    readonly accent: ColorValue;
    readonly accentForeground: ColorValue;
    readonly destructive: ColorValue;
    readonly destructiveForeground: ColorValue;
    readonly border: ColorValue;
    readonly input: ColorValue;
    readonly ring: ColorValue;
    readonly success: ColorValue;
    readonly successForeground: ColorValue;
    readonly warning: ColorValue;
    readonly warningForeground: ColorValue;
    readonly info: ColorValue;
    readonly infoForeground: ColorValue;
}
/**
 * Extended color palette for richer theming
 */
export interface ExtendedColorTokens {
    readonly background: ColorValue;
    readonly foreground: ColorValue;
    readonly card: ColorValue;
    readonly cardForeground: ColorValue;
    readonly popover: ColorValue;
    readonly popoverForeground: ColorValue;
    readonly primary: ColorValue;
    readonly primaryForeground: ColorValue;
    readonly secondary: ColorValue;
    readonly secondaryForeground: ColorValue;
    readonly muted: ColorValue;
    readonly mutedForeground: ColorValue;
    readonly accent: ColorValue;
    readonly accentForeground: ColorValue;
    readonly destructive: ColorValue;
    readonly destructiveForeground: ColorValue;
    readonly border: ColorValue;
    readonly input: ColorValue;
    readonly ring: ColorValue;
    readonly success: ColorValue;
    readonly successForeground: ColorValue;
    readonly warning: ColorValue;
    readonly warningForeground: ColorValue;
    readonly info: ColorValue;
    readonly infoForeground: ColorValue;
    readonly neutral: Record<50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950, ColorValue>;
    readonly primaryScale: Record<50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950, ColorValue>;
    readonly secondaryScale: Record<50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950, ColorValue>;
    readonly accentScale: Record<50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950, ColorValue>;
    readonly destructiveScale: Record<50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950, ColorValue>;
    readonly successScale: Record<50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950, ColorValue>;
    readonly warningScale: Record<50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950, ColorValue>;
    readonly infoScale: Record<50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950, ColorValue>;
}
/**
 * Spacing tokens for consistent layout
 */
export interface SpacingTokens {
    readonly px: number;
    readonly 0: number;
    readonly 0.5: number;
    readonly 1: number;
    readonly 1.5: number;
    readonly 2: number;
    readonly 2.5: number;
    readonly 3: number;
    readonly 3.5: number;
    readonly 4: number;
    readonly 5: number;
    readonly 6: number;
    readonly 7: number;
    readonly 8: number;
    readonly 9: number;
    readonly 10: number;
    readonly 11: number;
    readonly 12: number;
    readonly 14: number;
    readonly 16: number;
    readonly 20: number;
    readonly 24: number;
    readonly 28: number;
    readonly 32: number;
    readonly 36: number;
    readonly 40: number;
    readonly 44: number;
    readonly 48: number;
    readonly 52: number;
    readonly 56: number;
    readonly 60: number;
    readonly 64: number;
    readonly 72: number;
    readonly 80: number;
    readonly 96: number;
}
/**
 * Border radius tokens
 */
export interface BorderRadiusTokens {
    readonly none: string;
    readonly sm: string;
    readonly md: string;
    readonly lg: string;
    readonly xl: string;
    readonly '2xl': string;
    readonly '3xl': string;
    readonly full: string;
}
/**
 * Typography tokens
 */
export interface TypographyTokens {
    readonly fontFamily: {
        readonly sans: readonly string[];
        readonly serif: readonly string[];
        readonly mono: readonly string[];
    };
    readonly fontSize: Record<ComponentSize, {
        size: number;
        lineHeight: number;
    }>;
    readonly fontWeight: {
        readonly thin: number;
        readonly extralight: number;
        readonly light: number;
        readonly normal: number;
        readonly medium: number;
        readonly semibold: number;
        readonly bold: number;
        readonly extrabold: number;
        readonly black: number;
    };
    readonly letterSpacing: {
        readonly tighter: string;
        readonly tight: string;
        readonly normal: string;
        readonly wide: string;
        readonly wider: string;
        readonly widest: string;
    };
}
/**
 * Animation tokens for consistent motion
 */
export interface AnimationTokens {
    readonly duration: {
        readonly fastest: number;
        readonly faster: number;
        readonly fast: number;
        readonly normal: number;
        readonly slow: number;
        readonly slower: number;
        readonly slowest: number;
    };
    readonly easing: {
        readonly linear: string;
        readonly easeIn: string;
        readonly easeOut: string;
        readonly easeInOut: string;
        readonly bounce: string;
        readonly elastic: string;
    };
}
/**
 * Complete design token system
 */
export interface DesignTokens {
    readonly colors: ExtendedColorTokens;
    readonly spacing: SpacingTokens;
    readonly borderRadius: BorderRadiusTokens;
    readonly typography: TypographyTokens;
    readonly animation: AnimationTokens;
}
/**
 * Component style tokens
 */
export interface ComponentStyleTokens {
    readonly bg: ColorValue;
    readonly fg: ColorValue;
    readonly border: ColorValue;
    readonly borderRadius: keyof BorderRadiusTokens;
    readonly padding: {
        readonly x: keyof SpacingTokens;
        readonly y: keyof SpacingTokens;
    };
    readonly states: {
        readonly hover: Partial<ComponentStyleTokens>;
        readonly focus: Partial<ComponentStyleTokens>;
        readonly active: Partial<ComponentStyleTokens>;
        readonly disabled: Partial<ComponentStyleTokens>;
    };
}
/**
 * Component size tokens
 */
export interface ComponentSizeTokens {
    readonly height: number;
    readonly fontSize: keyof TypographyTokens['fontSize'];
    readonly padding: {
        readonly x: keyof SpacingTokens;
        readonly y: keyof SpacingTokens;
    };
}
/**
 * Variant configuration for components
 */
export interface ComponentVariantConfig {
    readonly variants: Record<ComponentVariant, ComponentStyleTokens>;
    readonly sizes: Record<ComponentSize, ComponentSizeTokens>;
    readonly defaultVariant: ComponentVariant;
    readonly defaultSize: ComponentSize;
}
/**
 * Component-specific theme configuration
 */
export interface ComponentThemeConfig {
    readonly button: ComponentVariantConfig;
    readonly input: ComponentVariantConfig;
    readonly badge: ComponentVariantConfig;
    readonly card: ComponentVariantConfig;
    readonly alert: ComponentVariantConfig;
}
/**
 * Theme configuration interface
 */
export interface ThemeSystemConfig {
    readonly name: string;
    readonly mode: ThemeMode;
    readonly tokens: DesignTokens;
    readonly components: ComponentThemeConfig;
}
/**
 * Default spacing tokens
 */
export declare const defaultSpacing: SpacingTokens;
/**
 * Default border radius tokens (adapted for terminal)
 */
export declare const defaultBorderRadius: BorderRadiusTokens;
/**
 * Default typography tokens
 */
export declare const defaultTypography: TypographyTokens;
/**
 * Default animation tokens
 */
export declare const defaultAnimation: AnimationTokens;
/**
 * Light theme color tokens
 */
export declare const lightColorTokens: ExtendedColorTokens;
/**
 * Dark theme color tokens
 */
export declare const darkColorTokens: ExtendedColorTokens;
/**
 * Create a complete theme configuration
 */
export declare function createTheme(config: {
    name: string;
    mode: ThemeMode;
    colors?: Partial<ExtendedColorTokens>;
    spacing?: Partial<SpacingTokens>;
    borderRadius?: Partial<BorderRadiusTokens>;
    typography?: Partial<TypographyTokens>;
    animation?: Partial<AnimationTokens>;
}): ThemeSystemConfig;
/**
 * Default light theme
 */
export declare const defaultLightTheme: ThemeSystemConfig;
/**
 * Default dark theme
 */
export declare const defaultDarkTheme: ThemeSystemConfig;
/**
 * Get theme based on mode preference
 */
export declare function getDefaultTheme(mode?: ThemeMode): ThemeSystemConfig;
/**
 * Resolve color value from theme tokens
 */
export declare function resolveColorToken(colorValue: ColorValue, tokens: ExtendedColorTokens): string;
/**
 * Get component theme configuration
 */
export declare function getComponentTheme<T extends keyof ComponentThemeConfig>(theme: ThemeSystemConfig, componentName: T): ComponentThemeConfig[T];
/**
 * Get component variant styles
 */
export declare function getComponentVariantStyles<T extends keyof ComponentThemeConfig>(theme: ThemeSystemConfig, componentName: T, variant: ComponentVariant, size: ComponentSize): {
    styles: ComponentStyleTokens;
    sizeTokens: ComponentSizeTokens;
};
/**
 * Create component styles with resolved colors
 */
export declare function createComponentStyles<T extends keyof ComponentThemeConfig>(theme: ThemeSystemConfig, componentName: T, variant?: ComponentVariant, size?: ComponentSize): {
    bg: string;
    fg: string;
    border: string;
    height: number;
    fontSize: keyof TypographyTokens['fontSize'];
    padding: {
        x: number;
        y: number;
    };
};
//# sourceMappingURL=theme-system.d.ts.map