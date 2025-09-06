export type Theme = {
    background: string;
    foreground: string;
    accent: string;
    success: string;
    warning: string;
    error: string;
    border: string;
    muted: string;
    secondary: string;
    surface: string;
    hover: string;
    active: string;
    disabled: string;
    borderFocus: string;
    glow: string;
    shadow: string;
    info: string;
};
export declare const lightTheme: Theme;
export declare const darkTheme: Theme;
export type StyleProps = {
    theme?: Partial<Theme> & {
        __base?: 'light' | 'dark';
    };
    padding?: number | [number, number] | [number, number, number, number] | {
        top?: number;
        right?: number;
        bottom?: number;
        left?: number;
    };
    margin?: number | [number, number] | [number, number, number, number] | {
        top?: number;
        right?: number;
        bottom?: number;
        left?: number;
    };
    borderStyle?: 'line' | 'double' | 'round' | 'bold' | 'classic' | 'none';
    borderColor?: string | number;
    border?: any;
    bg?: string | number;
    fg?: string | number;
    align?: 'left' | 'center' | 'right';
    variant?: string;
    size?: string;
    palette?: string;
    glow?: boolean;
    shadow?: boolean;
    opacity?: number;
    gradient?: {
        from: string;
        to: string;
        direction?: string;
    };
    borderWidth?: number;
    style?: any;
    animation?: string;
};
export declare function resolveTheme(overrides?: StyleProps['theme']): Theme;
export declare const colorPalettes: {
    primary: {
        accent: string;
        glow: string;
    };
    success: {
        accent: string;
        glow: string;
    };
    warning: {
        accent: string;
        glow: string;
    };
    error: {
        accent: string;
        glow: string;
    };
    info: {
        accent: string;
        glow: string;
    };
};
//# sourceMappingURL=theme.d.ts.map