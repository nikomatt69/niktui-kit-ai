export type ColorToken = {
    DEFAULT: string;
    50?: string;
    100?: string;
    200?: string;
    300?: string;
    400?: string;
    500?: string;
    600?: string;
    700?: string;
    800?: string;
    900?: string;
    950?: string;
    secondary?: string;
    muted?: string;
    input?: string;
    accent?: string;
    ring?: string;
};
export type SpacingToken = {
    px: string;
    0: string;
    0.5: string;
    1: string;
    1.5: string;
    2: string;
    2.5: string;
    3: string;
    3.5: string;
    4: string;
    5: string;
    6: string;
    7: string;
    8: string;
    9: string;
    10: string;
    11: string;
    12: string;
    14: string;
    16: string;
    20: string;
    24: string;
    28: string;
    32: string;
    36: string;
    40: string;
    44: string;
    48: string;
    52: string;
    56: string;
    60: string;
    64: string;
    72: string;
    80: string;
    96: string;
};
export type TypographyToken = {
    fontFamily: {
        sans: string;
        mono: string;
        serif: string;
    };
    fontSize: {
        xs: string;
        sm: string;
        base: string;
        lg: string;
        xl: string;
        '2xl': string;
        '3xl': string;
        '4xl': string;
        '5xl': string;
        '6xl': string;
        '7xl': string;
        '8xl': string;
        '9xl': string;
    };
    fontWeight: {
        thin: string;
        extralight: string;
        light: string;
        normal: string;
        medium: string;
        semibold: string;
        bold: string;
        extrabold: string;
        black: string;
    };
    lineHeight: {
        none: string;
        tight: string;
        snug: string;
        normal: string;
        relaxed: string;
        loose: string;
    };
};
export type BorderRadiusToken = {
    none: string;
    sm: string;
    DEFAULT: string;
    md: string;
    lg: string;
    xl: string;
    '2xl': string;
    '3xl': string;
    full: string;
};
export type ShadowToken = {
    sm: string;
    DEFAULT: string;
    md: string;
    lg: string;
    xl: string;
    '2xl': string;
    inner: string;
    none: string;
};
export type AnimationToken = {
    duration: {
        75: string;
        100: string;
        150: string;
        200: string;
        300: string;
        500: string;
        700: string;
        1000: string;
    };
    easing: {
        linear: string;
        in: string;
        out: string;
        'in-out': string;
    };
};
export type ComponentVariant = 'default' | 'primary' | 'secondary' | 'destructive' | 'outline' | 'ghost' | 'link' | 'success' | 'warning' | 'error' | 'info' | 'muted';
export type ComponentSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type ComponentState = 'default' | 'hover' | 'focus' | 'active' | 'disabled' | 'loading';
export declare const colors: Record<string, ColorToken>;
export declare const spacing: SpacingToken;
export declare const borderRadius: BorderRadiusToken;
export declare const typography: TypographyToken;
export declare const shadows: ShadowToken;
export declare const animations: AnimationToken;
export declare const componentTokens: {
    button: {
        variants: {
            default: {
                bg: string;
                fg: string;
                border: string;
            };
            primary: {
                bg: string;
                fg: string;
                border: string;
            };
            destructive: {
                bg: string;
                fg: string;
                border: string;
            };
            outline: {
                bg: string;
                fg: string;
                border: string;
            };
            secondary: {
                bg: string;
                fg: string;
                border: string;
            };
            ghost: {
                bg: string;
                fg: string;
                border: string;
            };
            link: {
                bg: string;
                fg: string;
                border: string;
            };
            success: {
                bg: string;
                fg: string;
                border: string;
            };
            warning: {
                bg: string;
                fg: string;
                border: string;
            };
            error: {
                bg: string;
                fg: string;
                border: string;
            };
            info: {
                bg: string;
                fg: string;
                border: string;
            };
        };
        sizes: {
            xs: {
                width: number;
                height: number;
                padding: number[];
            };
            sm: {
                width: number;
                height: number;
                padding: number[];
            };
            md: {
                width: number;
                height: number;
                padding: number[];
            };
            lg: {
                width: number;
                height: number;
                padding: number[];
            };
            xl: {
                width: number;
                height: number;
                padding: number[];
            };
        };
    };
    input: {
        variants: {
            default: {
                bg: string;
                fg: string;
                border: string;
            };
            error: {
                bg: string;
                fg: string;
                border: string;
            };
            success: {
                bg: string;
                fg: string;
                border: string;
            };
        };
        sizes: {
            xs: {
                height: number;
                padding: number[];
            };
            sm: {
                height: number;
                padding: number[];
            };
            md: {
                height: number;
                padding: number[];
            };
            lg: {
                height: number;
                padding: number[];
            };
            xl: {
                height: number;
                padding: number[];
            };
        };
    };
};
export declare const tokens: {
    space: number[];
    radius: number[];
    color: {
        fg: string;
        bg: string;
        muted: string;
        info: string;
        success: string;
        warning: string;
        error: string;
        border: string;
        focus: string;
    };
    typography: {
        bold: boolean;
        dim: boolean;
        underline: boolean;
    };
    colors: Record<string, ColorToken>;
    spacing: SpacingToken;
    borderRadius: BorderRadiusToken;
    shadows: ShadowToken;
    animations: AnimationToken;
    componentTokens: {
        button: {
            variants: {
                default: {
                    bg: string;
                    fg: string;
                    border: string;
                };
                primary: {
                    bg: string;
                    fg: string;
                    border: string;
                };
                destructive: {
                    bg: string;
                    fg: string;
                    border: string;
                };
                outline: {
                    bg: string;
                    fg: string;
                    border: string;
                };
                secondary: {
                    bg: string;
                    fg: string;
                    border: string;
                };
                ghost: {
                    bg: string;
                    fg: string;
                    border: string;
                };
                link: {
                    bg: string;
                    fg: string;
                    border: string;
                };
                success: {
                    bg: string;
                    fg: string;
                    border: string;
                };
                warning: {
                    bg: string;
                    fg: string;
                    border: string;
                };
                error: {
                    bg: string;
                    fg: string;
                    border: string;
                };
                info: {
                    bg: string;
                    fg: string;
                    border: string;
                };
            };
            sizes: {
                xs: {
                    width: number;
                    height: number;
                    padding: number[];
                };
                sm: {
                    width: number;
                    height: number;
                    padding: number[];
                };
                md: {
                    width: number;
                    height: number;
                    padding: number[];
                };
                lg: {
                    width: number;
                    height: number;
                    padding: number[];
                };
                xl: {
                    width: number;
                    height: number;
                    padding: number[];
                };
            };
        };
        input: {
            variants: {
                default: {
                    bg: string;
                    fg: string;
                    border: string;
                };
                error: {
                    bg: string;
                    fg: string;
                    border: string;
                };
                success: {
                    bg: string;
                    fg: string;
                    border: string;
                };
            };
            sizes: {
                xs: {
                    height: number;
                    padding: number[];
                };
                sm: {
                    height: number;
                    padding: number[];
                };
                md: {
                    height: number;
                    padding: number[];
                };
                lg: {
                    height: number;
                    padding: number[];
                };
                xl: {
                    height: number;
                    padding: number[];
                };
            };
        };
    };
};
export type Tokens = typeof tokens;
export declare function ensureContrast(fg: string, bg: string, minRatio?: number): {
    fg: string;
    bg: string;
};
export declare function log(level: 'error' | 'warn' | 'info' | 'debug', ...args: any[]): void;
export declare const CAP: {
    truecolor: boolean;
    unicode: boolean;
    width: number;
    height: number;
};
export declare function mapTo256Color(hex: string): number;
export declare const themes: {
    dark: {
        color: {
            fg: string;
            bg: string;
            muted: string;
            info: string;
            success: string;
            warning: string;
            error: string;
            border: string;
            focus: string;
        };
        space: number[];
        radius: number[];
        typography: {
            bold: boolean;
            dim: boolean;
            underline: boolean;
        };
        colors: Record<string, ColorToken>;
        spacing: SpacingToken;
        borderRadius: BorderRadiusToken;
        shadows: ShadowToken;
        animations: AnimationToken;
        componentTokens: {
            button: {
                variants: {
                    default: {
                        bg: string;
                        fg: string;
                        border: string;
                    };
                    primary: {
                        bg: string;
                        fg: string;
                        border: string;
                    };
                    destructive: {
                        bg: string;
                        fg: string;
                        border: string;
                    };
                    outline: {
                        bg: string;
                        fg: string;
                        border: string;
                    };
                    secondary: {
                        bg: string;
                        fg: string;
                        border: string;
                    };
                    ghost: {
                        bg: string;
                        fg: string;
                        border: string;
                    };
                    link: {
                        bg: string;
                        fg: string;
                        border: string;
                    };
                    success: {
                        bg: string;
                        fg: string;
                        border: string;
                    };
                    warning: {
                        bg: string;
                        fg: string;
                        border: string;
                    };
                    error: {
                        bg: string;
                        fg: string;
                        border: string;
                    };
                    info: {
                        bg: string;
                        fg: string;
                        border: string;
                    };
                };
                sizes: {
                    xs: {
                        width: number;
                        height: number;
                        padding: number[];
                    };
                    sm: {
                        width: number;
                        height: number;
                        padding: number[];
                    };
                    md: {
                        width: number;
                        height: number;
                        padding: number[];
                    };
                    lg: {
                        width: number;
                        height: number;
                        padding: number[];
                    };
                    xl: {
                        width: number;
                        height: number;
                        padding: number[];
                    };
                };
            };
            input: {
                variants: {
                    default: {
                        bg: string;
                        fg: string;
                        border: string;
                    };
                    error: {
                        bg: string;
                        fg: string;
                        border: string;
                    };
                    success: {
                        bg: string;
                        fg: string;
                        border: string;
                    };
                };
                sizes: {
                    xs: {
                        height: number;
                        padding: number[];
                    };
                    sm: {
                        height: number;
                        padding: number[];
                    };
                    md: {
                        height: number;
                        padding: number[];
                    };
                    lg: {
                        height: number;
                        padding: number[];
                    };
                    xl: {
                        height: number;
                        padding: number[];
                    };
                };
            };
        };
    };
    dim: {
        color: {
            fg: string;
            bg: string;
            muted: string;
            info: string;
            success: string;
            warning: string;
            error: string;
            border: string;
            focus: string;
        };
        space: number[];
        radius: number[];
        typography: {
            bold: boolean;
            dim: boolean;
            underline: boolean;
        };
        colors: Record<string, ColorToken>;
        spacing: SpacingToken;
        borderRadius: BorderRadiusToken;
        shadows: ShadowToken;
        animations: AnimationToken;
        componentTokens: {
            button: {
                variants: {
                    default: {
                        bg: string;
                        fg: string;
                        border: string;
                    };
                    primary: {
                        bg: string;
                        fg: string;
                        border: string;
                    };
                    destructive: {
                        bg: string;
                        fg: string;
                        border: string;
                    };
                    outline: {
                        bg: string;
                        fg: string;
                        border: string;
                    };
                    secondary: {
                        bg: string;
                        fg: string;
                        border: string;
                    };
                    ghost: {
                        bg: string;
                        fg: string;
                        border: string;
                    };
                    link: {
                        bg: string;
                        fg: string;
                        border: string;
                    };
                    success: {
                        bg: string;
                        fg: string;
                        border: string;
                    };
                    warning: {
                        bg: string;
                        fg: string;
                        border: string;
                    };
                    error: {
                        bg: string;
                        fg: string;
                        border: string;
                    };
                    info: {
                        bg: string;
                        fg: string;
                        border: string;
                    };
                };
                sizes: {
                    xs: {
                        width: number;
                        height: number;
                        padding: number[];
                    };
                    sm: {
                        width: number;
                        height: number;
                        padding: number[];
                    };
                    md: {
                        width: number;
                        height: number;
                        padding: number[];
                    };
                    lg: {
                        width: number;
                        height: number;
                        padding: number[];
                    };
                    xl: {
                        width: number;
                        height: number;
                        padding: number[];
                    };
                };
            };
            input: {
                variants: {
                    default: {
                        bg: string;
                        fg: string;
                        border: string;
                    };
                    error: {
                        bg: string;
                        fg: string;
                        border: string;
                    };
                    success: {
                        bg: string;
                        fg: string;
                        border: string;
                    };
                };
                sizes: {
                    xs: {
                        height: number;
                        padding: number[];
                    };
                    sm: {
                        height: number;
                        padding: number[];
                    };
                    md: {
                        height: number;
                        padding: number[];
                    };
                    lg: {
                        height: number;
                        padding: number[];
                    };
                    xl: {
                        height: number;
                        padding: number[];
                    };
                };
            };
        };
    };
};
//# sourceMappingURL=design-tokens.d.ts.map