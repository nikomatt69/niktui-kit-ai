import { ComponentVariant, ComponentSize, ComponentState } from '../theming/design-tokens';
export type VariantProps<T extends Record<string, any>> = {
    variant?: ComponentVariant;
    size?: ComponentSize;
    state?: ComponentState;
} & T;
export type ComponentConfig = {
    base: string;
    variants: Record<string, Record<string, any>>;
    sizes: Record<string, Record<string, any>>;
    states: Record<string, Record<string, any>>;
    defaultVariants?: {
        variant?: ComponentVariant;
        size?: ComponentSize;
        state?: ComponentState;
    };
};
export declare function cn(...inputs: (string | undefined | null | false | Record<string, any>)[]): string;
export declare function createVariants<T extends ComponentConfig>(config: T): (props?: VariantProps<{}>) => {
    classes: string;
    variant: ComponentVariant;
    size: ComponentSize;
    state: ComponentState;
};
export declare function getComponentTokens(componentName: string, variant?: ComponentVariant, size?: ComponentSize): {};
export declare function mergeComponentStyles(baseStyles: Record<string, any>, variantStyles: Record<string, any>, sizeStyles: Record<string, any>, customStyles?: Record<string, any>): Record<string, any>;
export declare function createResponsiveVariants<T extends ComponentConfig>(config: T): (props?: VariantProps<{
    responsive?: Record<string, any>;
}>) => {
    classes: string;
    variant: ComponentVariant;
    size: ComponentSize;
    state: ComponentState;
} | {
    classes: string;
    responsive: Record<string, any>;
    variant: ComponentVariant;
    size: ComponentSize;
    state: ComponentState;
};
export declare function createCompoundVariants<T extends ComponentConfig>(config: T, compoundVariants: Array<{
    variants: Partial<Record<keyof T['variants'], string>>;
    className: string;
}>): (props?: VariantProps<{}>) => {
    classes: string;
    variant: ComponentVariant;
    size: ComponentSize;
    state: ComponentState;
};
export declare function createContextVariants<T extends ComponentConfig>(config: T, contextKey: string): (props?: VariantProps<{
    [key: string]: any;
}>, context?: Record<string, any>) => {
    classes: string;
    variant: ComponentVariant;
    size: ComponentSize;
    state: ComponentState;
} | {
    classes: string;
    context: any;
    variant: ComponentVariant;
    size: ComponentSize;
    state: ComponentState;
};
export declare const variants: {
    cn: typeof cn;
    createVariants: typeof createVariants;
    createResponsiveVariants: typeof createResponsiveVariants;
    createCompoundVariants: typeof createCompoundVariants;
    createContextVariants: typeof createContextVariants;
    getComponentTokens: typeof getComponentTokens;
    mergeComponentStyles: typeof mergeComponentStyles;
};
//# sourceMappingURL=variants.d.ts.map