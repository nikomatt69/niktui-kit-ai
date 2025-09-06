export interface TuiTokens {
    colors: {
        neutral: Record<string, string>;
        accent: Record<string, string>;
        success: Record<string, string>;
        warning: Record<string, string>;
        danger: Record<string, string>;
    };
    bg: Record<string, string>;
    fg: Record<string, string>;
    border: Record<string, string>;
    borderStyle: Record<string, string>;
    radius: Record<string, string>;
    space: Record<string, number>;
    effects: Record<string, string>;
    transition: Record<string, string>;
}
export interface TuiVariants {
    button: {
        variant: Record<string, any>;
        size: Record<string, any>;
        tone: Record<string, any>;
    };
    input: {
        variant: Record<string, any>;
        size: Record<string, any>;
    };
    [component: string]: Record<string, Record<string, any>>;
}
export interface TuiConfig {
    renderer: 'blessed' | 'ink';
    tokens: TuiTokens;
    variants: TuiVariants;
}
/**
 * Helper function to define TUI configuration with type safety
 */
export declare function defineConfig(config: TuiConfig): TuiConfig;
/**
 * Default TUI configuration
 */
export declare const defaultConfig: TuiConfig;
//# sourceMappingURL=tui-config.d.ts.map