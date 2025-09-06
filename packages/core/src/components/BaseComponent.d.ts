import { Widgets } from "blessed";
import { ComponentSize, ComponentState, ComponentVariant } from "../theming/design-tokens";
import { StyleProps, Theme } from "../theming/theme";
export type Variant = 'default' | 'muted' | 'ghost' | 'destructive' | 'primary' | 'secondary' | 'outline' | 'link' | 'success' | 'warning' | 'error' | 'info';
export type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type Tone = 'neutral' | 'info' | 'success' | 'warning' | 'error';
export declare const COMPONENT_DEFAULTS: {
    variant: Variant;
    size: Size;
    tone: Tone;
    padding: number;
    radius: number;
    focus: boolean;
    disabled: boolean;
};
export type PositionProps = {
    top?: number | string;
    left?: number | string;
    right?: number | string;
    bottom?: number | string;
    width?: number | string;
    height?: number | string;
};
export type BaseProps = StyleProps & PositionProps & {
    parent?: Widgets.Node;
    label?: string;
    keys?: boolean;
    mouse?: boolean;
    scrollable?: boolean;
    focusable?: boolean;
    variant?: Variant;
    size?: Size;
    tone?: Tone;
    padding?: number | [number, number] | [number, number, number, number] | {
        top?: number;
        right?: number;
        bottom?: number;
        left?: number;
    };
    radius?: number;
    focus?: boolean;
    disabled?: boolean;
    state?: ComponentState;
    borderRadius?: string;
    shadow?: string;
    animation?: string;
    text?: string;
    responsive?: Record<string, Partial<BaseProps>>;
    blessedProps?: {
        style?: Record<string, any>;
        [key: string]: any;
    };
};
export type Component<T extends Widgets.BlessedElement = Widgets.BlessedElement> = {
    el: T;
    theme: Theme;
    destroy: () => void;
    setVariant: (variant: ComponentVariant) => void;
    setSize: (size: ComponentSize) => void;
    setState: (state: ComponentState) => void;
    getConfig: () => ComponentConfig;
    update: (props: Partial<BaseProps>) => void;
};
export type ComponentConfig = {
    variant: ComponentVariant;
    size: ComponentSize;
    state: ComponentState;
    theme: Theme;
    responsive?: Record<string, Partial<BaseProps>>;
};
export declare function computeBlessedStyle(theme: Theme, props: BaseProps, componentName?: string, variant?: ComponentVariant, size?: ComponentSize): any;
export declare function normalizePadding(p?: number | [number, number] | [number, number, number, number] | {
    top?: number;
    right?: number;
    bottom?: number;
    left?: number;
}): Widgets.Padding;
export declare function createBoxBase<T extends Widgets.BoxElement = Widgets.BoxElement>(props: BaseProps, componentName?: string): Component<T>;
export declare function updateBoxTheme(component: Component, themeOverrides?: StyleProps["theme"], variant?: ComponentVariant, size?: ComponentSize): void;
export declare function createResponsiveComponent<T extends Widgets.BlessedElement = Widgets.BlessedElement>(createFn: (props: BaseProps) => Component<T>, props: BaseProps, breakpoints: Record<string, Partial<BaseProps>>): Component<T>;
export declare function createCompoundComponent<T extends Widgets.BlessedElement = Widgets.BlessedElement>(components: Component<T>[], layout: "horizontal" | "vertical" | "grid", options?: {
    spacing?: number;
    alignment?: "start" | "center" | "end";
    distribution?: "start" | "center" | "end" | "space-between" | "space-around";
}): Component<T>[];
//# sourceMappingURL=BaseComponent.d.ts.map