import { z } from "zod";
/**
 * Terminal measurement units
 */
export declare const TerminalUnitSchema: z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>;
/**
 * Position schema for terminal components
 */
export declare const PositionSchema: z.ZodObject<{
    top: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    left: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    right: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    bottom: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    width: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    height: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
}, "strict", z.ZodTypeAny, {
    left?: string | number | undefined;
    right?: string | number | undefined;
    top?: string | number | undefined;
    bottom?: string | number | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
}, {
    left?: string | number | undefined;
    right?: string | number | undefined;
    top?: string | number | undefined;
    bottom?: string | number | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
}>;
/**
 * Padding configuration schema
 */
export declare const PaddingSchema: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
    top: z.ZodOptional<z.ZodNumber>;
    right: z.ZodOptional<z.ZodNumber>;
    bottom: z.ZodOptional<z.ZodNumber>;
    left: z.ZodOptional<z.ZodNumber>;
}, "strict", z.ZodTypeAny, {
    left?: number | undefined;
    right?: number | undefined;
    top?: number | undefined;
    bottom?: number | undefined;
}, {
    left?: number | undefined;
    right?: number | undefined;
    top?: number | undefined;
    bottom?: number | undefined;
}>]>>;
/**
 * Terminal color schema with full type safety
 */
export declare const TerminalColorSchema: z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>;
/**
 * Design token color reference schema
 */
export declare const TokenColorReferenceSchema: z.ZodUnion<[z.ZodString, z.ZodString]>;
/**
 * Combined color schema
 */
export declare const ColorSchema: z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>;
/**
 * Border style schema with enhanced type safety
 */
export declare const BorderStyleSchema: z.ZodOptional<z.ZodUnion<[z.ZodEnum<["line", "bg", "none"]>, z.ZodObject<{
    type: z.ZodEnum<["line", "bg"]>;
    fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
}, "strict", z.ZodTypeAny, {
    type: "line" | "bg";
    fg?: string | number | undefined;
}, {
    type: "line" | "bg";
    fg?: string | number | undefined;
}>]>>;
/**
 * Text style schema
 */
export declare const TextStyleSchema: z.ZodOptional<z.ZodObject<{
    bold: z.ZodOptional<z.ZodBoolean>;
    underline: z.ZodOptional<z.ZodBoolean>;
    blink: z.ZodOptional<z.ZodBoolean>;
    inverse: z.ZodOptional<z.ZodBoolean>;
    invisible: z.ZodOptional<z.ZodBoolean>;
}, "strict", z.ZodTypeAny, {
    bold?: boolean | undefined;
    underline?: boolean | undefined;
    blink?: boolean | undefined;
    inverse?: boolean | undefined;
    invisible?: boolean | undefined;
}, {
    bold?: boolean | undefined;
    underline?: boolean | undefined;
    blink?: boolean | undefined;
    inverse?: boolean | undefined;
    invisible?: boolean | undefined;
}>>;
/**
 * Animation type schema
 */
export declare const AnimationTypeSchema: z.ZodOptional<z.ZodEnum<["none", "fade", "slide", "bounce", "pulse", "spin"]>>;
/**
 * Style properties schema
 */
export declare const StylePropsSchema: z.ZodObject<{
    bg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    border: z.ZodOptional<z.ZodUnion<[z.ZodEnum<["line", "bg", "none"]>, z.ZodObject<{
        type: z.ZodEnum<["line", "bg"]>;
        fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    }, "strict", z.ZodTypeAny, {
        type: "line" | "bg";
        fg?: string | number | undefined;
    }, {
        type: "line" | "bg";
        fg?: string | number | undefined;
    }>]>>;
    borderColor: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    borderStyle: z.ZodOptional<z.ZodEnum<["line", "double", "round", "bold", "classic", "none"]>>;
    style: z.ZodOptional<z.ZodObject<{
        bold: z.ZodOptional<z.ZodBoolean>;
        underline: z.ZodOptional<z.ZodBoolean>;
        blink: z.ZodOptional<z.ZodBoolean>;
        inverse: z.ZodOptional<z.ZodBoolean>;
        invisible: z.ZodOptional<z.ZodBoolean>;
    }, "strict", z.ZodTypeAny, {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    }, {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    }>>;
    animation: z.ZodOptional<z.ZodEnum<["none", "fade", "slide", "bounce", "pulse", "spin"]>>;
}, "strict", z.ZodTypeAny, {
    bg?: string | number | undefined;
    fg?: string | number | undefined;
    border?: "line" | "bg" | "none" | {
        type: "line" | "bg";
        fg?: string | number | undefined;
    } | undefined;
    borderColor?: string | number | undefined;
    style?: {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    } | undefined;
    animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
}, {
    bg?: string | number | undefined;
    fg?: string | number | undefined;
    border?: "line" | "bg" | "none" | {
        type: "line" | "bg";
        fg?: string | number | undefined;
    } | undefined;
    borderColor?: string | number | undefined;
    style?: {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    } | undefined;
    animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
}>;
/**
 * Component variant schema with comprehensive variants
 */
export declare const ComponentVariantSchema: z.ZodEnum<["default", "primary", "secondary", "destructive", "outline", "ghost", "link", "success", "warning", "error", "info"]>;
/**
 * Component size schema
 */
export declare const ComponentSizeSchema: z.ZodEnum<["xs", "sm", "md", "lg", "xl"]>;
/**
 * Component state schema
 */
export declare const ComponentStateSchema: z.ZodEnum<["default", "hover", "focus", "active", "disabled", "loading", "selected"]>;
/**
 * Event handler schema for functions with no parameters
 */
export declare const VoidEventHandlerSchema: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
/**
 * Keyboard event schema
 */
export declare const KeyboardEventSchema: z.ZodObject<{
    key: z.ZodString;
    sequence: z.ZodString;
    ctrl: z.ZodOptional<z.ZodBoolean>;
    shift: z.ZodOptional<z.ZodBoolean>;
    alt: z.ZodOptional<z.ZodBoolean>;
}, "strict", z.ZodTypeAny, {
    key: string;
    sequence: string;
    shift?: boolean | undefined;
    ctrl?: boolean | undefined;
    alt?: boolean | undefined;
}, {
    key: string;
    sequence: string;
    shift?: boolean | undefined;
    ctrl?: boolean | undefined;
    alt?: boolean | undefined;
}>;
/**
 * Mouse event schema
 */
export declare const MouseEventSchema: z.ZodObject<{
    button: z.ZodString;
    action: z.ZodString;
    x: z.ZodNumber;
    y: z.ZodNumber;
}, "strict", z.ZodTypeAny, {
    button: string;
    action: string;
    x: number;
    y: number;
}, {
    button: string;
    action: string;
    x: number;
    y: number;
}>;
/**
 * Event properties schema
 */
export declare const EventPropsSchema: z.ZodOptional<z.ZodObject<{
    onClick: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    onFocus: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    onBlur: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    onKeypress: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
        key: z.ZodString;
        sequence: z.ZodString;
        ctrl: z.ZodOptional<z.ZodBoolean>;
        shift: z.ZodOptional<z.ZodBoolean>;
        alt: z.ZodOptional<z.ZodBoolean>;
    }, "strict", z.ZodTypeAny, {
        key: string;
        sequence: string;
        shift?: boolean | undefined;
        ctrl?: boolean | undefined;
        alt?: boolean | undefined;
    }, {
        key: string;
        sequence: string;
        shift?: boolean | undefined;
        ctrl?: boolean | undefined;
        alt?: boolean | undefined;
    }>], z.ZodUnknown>, z.ZodVoid>>;
    onMouse: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
        button: z.ZodString;
        action: z.ZodString;
        x: z.ZodNumber;
        y: z.ZodNumber;
    }, "strict", z.ZodTypeAny, {
        button: string;
        action: string;
        x: number;
        y: number;
    }, {
        button: string;
        action: string;
        x: number;
        y: number;
    }>], z.ZodUnknown>, z.ZodVoid>>;
}, "strict", z.ZodTypeAny, {
    onClick?: ((...args: unknown[]) => void) | undefined;
    onFocus?: ((...args: unknown[]) => void) | undefined;
    onBlur?: ((...args: unknown[]) => void) | undefined;
    onKeypress?: ((args_0: {
        key: string;
        sequence: string;
        shift?: boolean | undefined;
        ctrl?: boolean | undefined;
        alt?: boolean | undefined;
    }, ...args: unknown[]) => void) | undefined;
    onMouse?: ((args_0: {
        button: string;
        action: string;
        x: number;
        y: number;
    }, ...args: unknown[]) => void) | undefined;
}, {
    onClick?: ((...args: unknown[]) => void) | undefined;
    onFocus?: ((...args: unknown[]) => void) | undefined;
    onBlur?: ((...args: unknown[]) => void) | undefined;
    onKeypress?: ((args_0: {
        key: string;
        sequence: string;
        shift?: boolean | undefined;
        ctrl?: boolean | undefined;
        alt?: boolean | undefined;
    }, ...args: unknown[]) => void) | undefined;
    onMouse?: ((args_0: {
        button: string;
        action: string;
        x: number;
        y: number;
    }, ...args: unknown[]) => void) | undefined;
}>>;
/**
 * ARIA role schema for terminal components
 */
export declare const AriaRoleSchema: z.ZodOptional<z.ZodEnum<["button", "textbox", "checkbox", "radio", "listbox", "option", "menu", "menuitem", "dialog", "alert", "status", "progressbar", "slider"]>>;
/**
 * Accessibility properties schema
 */
export declare const AccessibilityPropsSchema: z.ZodOptional<z.ZodObject<{
    role: z.ZodOptional<z.ZodEnum<["button", "textbox", "checkbox", "radio", "listbox", "option", "menu", "menuitem", "dialog", "alert", "status", "progressbar", "slider"]>>;
    label: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    keyboardShortcut: z.ZodOptional<z.ZodString>;
}, "strict", z.ZodTypeAny, {
    label?: string | undefined;
    role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
    description?: string | undefined;
    keyboardShortcut?: string | undefined;
}, {
    label?: string | undefined;
    role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
    description?: string | undefined;
    keyboardShortcut?: string | undefined;
}>>;
/**
 * Base component props schema - foundation for all components
 */
export declare const BasePropsSchema: z.ZodObject<{
    bg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    border: z.ZodOptional<z.ZodUnion<[z.ZodEnum<["line", "bg", "none"]>, z.ZodObject<{
        type: z.ZodEnum<["line", "bg"]>;
        fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    }, "strict", z.ZodTypeAny, {
        type: "line" | "bg";
        fg?: string | number | undefined;
    }, {
        type: "line" | "bg";
        fg?: string | number | undefined;
    }>]>>;
    borderColor: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    borderStyle: z.ZodOptional<z.ZodEnum<["line", "double", "round", "bold", "classic", "none"]>>;
    style: z.ZodOptional<z.ZodObject<{
        bold: z.ZodOptional<z.ZodBoolean>;
        underline: z.ZodOptional<z.ZodBoolean>;
        blink: z.ZodOptional<z.ZodBoolean>;
        inverse: z.ZodOptional<z.ZodBoolean>;
        invisible: z.ZodOptional<z.ZodBoolean>;
    }, "strict", z.ZodTypeAny, {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    }, {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    }>>;
    animation: z.ZodOptional<z.ZodEnum<["none", "fade", "slide", "bounce", "pulse", "spin"]>>;
} & {
    parent: z.ZodOptional<z.ZodAny>;
    className: z.ZodOptional<z.ZodString>;
    id: z.ZodOptional<z.ZodString>;
    padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
        top: z.ZodOptional<z.ZodNumber>;
        right: z.ZodOptional<z.ZodNumber>;
        bottom: z.ZodOptional<z.ZodNumber>;
        left: z.ZodOptional<z.ZodNumber>;
    }, "strict", z.ZodTypeAny, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }>]>>;
    margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
        top: z.ZodOptional<z.ZodNumber>;
        right: z.ZodOptional<z.ZodNumber>;
        bottom: z.ZodOptional<z.ZodNumber>;
        left: z.ZodOptional<z.ZodNumber>;
    }, "strict", z.ZodTypeAny, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }>]>>;
    variant: z.ZodOptional<z.ZodEnum<["default", "primary", "secondary", "destructive", "outline", "ghost", "link", "success", "warning", "error", "info"]>>;
    size: z.ZodOptional<z.ZodEnum<["xs", "sm", "md", "lg", "xl"]>>;
    disabled: z.ZodOptional<z.ZodBoolean>;
    hidden: z.ZodOptional<z.ZodBoolean>;
    focusable: z.ZodDefault<z.ZodBoolean>;
    scrollable: z.ZodDefault<z.ZodBoolean>;
    theme: z.ZodOptional<z.ZodAny>;
    responsive: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    keys: z.ZodOptional<z.ZodBoolean>;
    mouse: z.ZodOptional<z.ZodBoolean>;
    blessedProps: z.ZodOptional<z.ZodObject<{
        style: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    }, "strict", z.ZodTypeAny, {
        style?: Record<string, any> | undefined;
    }, {
        style?: Record<string, any> | undefined;
    }>>;
} & {
    top: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    left: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    right: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    bottom: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    width: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    height: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
}, "strict", z.ZodTypeAny, {
    focusable: boolean;
    scrollable: boolean;
    left?: string | number | undefined;
    right?: string | number | undefined;
    top?: string | number | undefined;
    bottom?: string | number | undefined;
    bg?: string | number | undefined;
    disabled?: boolean | undefined;
    className?: string | undefined;
    id?: string | undefined;
    parent?: any;
    variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
    size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
    hidden?: boolean | undefined;
    padding?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    margin?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    fg?: string | number | undefined;
    border?: "line" | "bg" | "none" | {
        type: "line" | "bg";
        fg?: string | number | undefined;
    } | undefined;
    borderColor?: string | number | undefined;
    style?: {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    } | undefined;
    animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
    theme?: any;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
}, {
    left?: string | number | undefined;
    right?: string | number | undefined;
    top?: string | number | undefined;
    bottom?: string | number | undefined;
    bg?: string | number | undefined;
    disabled?: boolean | undefined;
    className?: string | undefined;
    id?: string | undefined;
    parent?: any;
    variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
    size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
    hidden?: boolean | undefined;
    focusable?: boolean | undefined;
    scrollable?: boolean | undefined;
    padding?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    margin?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    fg?: string | number | undefined;
    border?: "line" | "bg" | "none" | {
        type: "line" | "bg";
        fg?: string | number | undefined;
    } | undefined;
    borderColor?: string | number | undefined;
    style?: {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    } | undefined;
    animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
    theme?: any;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
}>;
/**
 * Button component props schema
 */
export declare const ButtonPropsSchema: z.ZodObject<{
    bg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    border: z.ZodOptional<z.ZodUnion<[z.ZodEnum<["line", "bg", "none"]>, z.ZodObject<{
        type: z.ZodEnum<["line", "bg"]>;
        fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    }, "strict", z.ZodTypeAny, {
        type: "line" | "bg";
        fg?: string | number | undefined;
    }, {
        type: "line" | "bg";
        fg?: string | number | undefined;
    }>]>>;
    borderColor: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    borderStyle: z.ZodOptional<z.ZodEnum<["line", "double", "round", "bold", "classic", "none"]>>;
    style: z.ZodOptional<z.ZodObject<{
        bold: z.ZodOptional<z.ZodBoolean>;
        underline: z.ZodOptional<z.ZodBoolean>;
        blink: z.ZodOptional<z.ZodBoolean>;
        inverse: z.ZodOptional<z.ZodBoolean>;
        invisible: z.ZodOptional<z.ZodBoolean>;
    }, "strict", z.ZodTypeAny, {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    }, {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    }>>;
    animation: z.ZodOptional<z.ZodEnum<["none", "fade", "slide", "bounce", "pulse", "spin"]>>;
    parent: z.ZodOptional<z.ZodAny>;
    className: z.ZodOptional<z.ZodString>;
    id: z.ZodOptional<z.ZodString>;
    padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
        top: z.ZodOptional<z.ZodNumber>;
        right: z.ZodOptional<z.ZodNumber>;
        bottom: z.ZodOptional<z.ZodNumber>;
        left: z.ZodOptional<z.ZodNumber>;
    }, "strict", z.ZodTypeAny, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }>]>>;
    margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
        top: z.ZodOptional<z.ZodNumber>;
        right: z.ZodOptional<z.ZodNumber>;
        bottom: z.ZodOptional<z.ZodNumber>;
        left: z.ZodOptional<z.ZodNumber>;
    }, "strict", z.ZodTypeAny, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }>]>>;
    variant: z.ZodOptional<z.ZodEnum<["default", "primary", "secondary", "destructive", "outline", "ghost", "link", "success", "warning", "error", "info"]>>;
    size: z.ZodOptional<z.ZodEnum<["xs", "sm", "md", "lg", "xl"]>>;
    disabled: z.ZodOptional<z.ZodBoolean>;
    hidden: z.ZodOptional<z.ZodBoolean>;
    focusable: z.ZodDefault<z.ZodBoolean>;
    scrollable: z.ZodDefault<z.ZodBoolean>;
    theme: z.ZodOptional<z.ZodAny>;
    responsive: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    keys: z.ZodOptional<z.ZodBoolean>;
    mouse: z.ZodOptional<z.ZodBoolean>;
    blessedProps: z.ZodOptional<z.ZodObject<{
        style: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    }, "strict", z.ZodTypeAny, {
        style?: Record<string, any> | undefined;
    }, {
        style?: Record<string, any> | undefined;
    }>>;
    top: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    left: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    right: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    bottom: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    width: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    height: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    text: z.ZodString;
    children: z.ZodOptional<z.ZodString>;
    type: z.ZodDefault<z.ZodEnum<["button", "submit", "reset"]>>;
    loading: z.ZodDefault<z.ZodBoolean>;
    loadingText: z.ZodOptional<z.ZodString>;
    leftIcon: z.ZodOptional<z.ZodString>;
    rightIcon: z.ZodOptional<z.ZodString>;
    onPress: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
} & {
    onClick: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    onFocus: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    onBlur: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    onKeypress: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
        key: z.ZodString;
        sequence: z.ZodString;
        ctrl: z.ZodOptional<z.ZodBoolean>;
        shift: z.ZodOptional<z.ZodBoolean>;
        alt: z.ZodOptional<z.ZodBoolean>;
    }, "strict", z.ZodTypeAny, {
        key: string;
        sequence: string;
        shift?: boolean | undefined;
        ctrl?: boolean | undefined;
        alt?: boolean | undefined;
    }, {
        key: string;
        sequence: string;
        shift?: boolean | undefined;
        ctrl?: boolean | undefined;
        alt?: boolean | undefined;
    }>], z.ZodUnknown>, z.ZodVoid>>;
    onMouse: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
        button: z.ZodString;
        action: z.ZodString;
        x: z.ZodNumber;
        y: z.ZodNumber;
    }, "strict", z.ZodTypeAny, {
        button: string;
        action: string;
        x: number;
        y: number;
    }, {
        button: string;
        action: string;
        x: number;
        y: number;
    }>], z.ZodUnknown>, z.ZodVoid>>;
} & {
    role: z.ZodOptional<z.ZodEnum<["button", "textbox", "checkbox", "radio", "listbox", "option", "menu", "menuitem", "dialog", "alert", "status", "progressbar", "slider"]>>;
    label: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    keyboardShortcut: z.ZodOptional<z.ZodString>;
}, "strict", z.ZodTypeAny, {
    text: string;
    loading: boolean;
    focusable: boolean;
    scrollable: boolean;
    type: "button" | "submit" | "reset";
    left?: string | number | undefined;
    right?: string | number | undefined;
    top?: string | number | undefined;
    bottom?: string | number | undefined;
    bg?: string | number | undefined;
    disabled?: boolean | undefined;
    className?: string | undefined;
    id?: string | undefined;
    parent?: any;
    variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
    size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
    hidden?: boolean | undefined;
    padding?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    margin?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    fg?: string | number | undefined;
    border?: "line" | "bg" | "none" | {
        type: "line" | "bg";
        fg?: string | number | undefined;
    } | undefined;
    borderColor?: string | number | undefined;
    style?: {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    } | undefined;
    animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
    theme?: any;
    loadingText?: string | undefined;
    leftIcon?: string | undefined;
    rightIcon?: string | undefined;
    onClick?: ((...args: unknown[]) => void) | undefined;
    onFocus?: ((...args: unknown[]) => void) | undefined;
    onBlur?: ((...args: unknown[]) => void) | undefined;
    onKeypress?: ((args_0: {
        key: string;
        sequence: string;
        shift?: boolean | undefined;
        ctrl?: boolean | undefined;
        alt?: boolean | undefined;
    }, ...args: unknown[]) => void) | undefined;
    onMouse?: ((args_0: {
        button: string;
        action: string;
        x: number;
        y: number;
    }, ...args: unknown[]) => void) | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    label?: string | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
    description?: string | undefined;
    keyboardShortcut?: string | undefined;
    children?: string | undefined;
    onPress?: ((...args: unknown[]) => void) | undefined;
}, {
    text: string;
    loading?: boolean | undefined;
    left?: string | number | undefined;
    right?: string | number | undefined;
    top?: string | number | undefined;
    bottom?: string | number | undefined;
    bg?: string | number | undefined;
    disabled?: boolean | undefined;
    className?: string | undefined;
    id?: string | undefined;
    parent?: any;
    variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
    size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
    hidden?: boolean | undefined;
    focusable?: boolean | undefined;
    scrollable?: boolean | undefined;
    padding?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    margin?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    fg?: string | number | undefined;
    border?: "line" | "bg" | "none" | {
        type: "line" | "bg";
        fg?: string | number | undefined;
    } | undefined;
    borderColor?: string | number | undefined;
    style?: {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    } | undefined;
    animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
    theme?: any;
    type?: "button" | "submit" | "reset" | undefined;
    loadingText?: string | undefined;
    leftIcon?: string | undefined;
    rightIcon?: string | undefined;
    onClick?: ((...args: unknown[]) => void) | undefined;
    onFocus?: ((...args: unknown[]) => void) | undefined;
    onBlur?: ((...args: unknown[]) => void) | undefined;
    onKeypress?: ((args_0: {
        key: string;
        sequence: string;
        shift?: boolean | undefined;
        ctrl?: boolean | undefined;
        alt?: boolean | undefined;
    }, ...args: unknown[]) => void) | undefined;
    onMouse?: ((args_0: {
        button: string;
        action: string;
        x: number;
        y: number;
    }, ...args: unknown[]) => void) | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    label?: string | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
    description?: string | undefined;
    keyboardShortcut?: string | undefined;
    children?: string | undefined;
    onPress?: ((...args: unknown[]) => void) | undefined;
}>;
/**
 * Box component props schema - foundational container
 */
export declare const BoxPropsSchema: z.ZodObject<{
    bg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    border: z.ZodOptional<z.ZodUnion<[z.ZodEnum<["line", "bg", "none"]>, z.ZodObject<{
        type: z.ZodEnum<["line", "bg"]>;
        fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    }, "strict", z.ZodTypeAny, {
        type: "line" | "bg";
        fg?: string | number | undefined;
    }, {
        type: "line" | "bg";
        fg?: string | number | undefined;
    }>]>>;
    borderColor: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    borderStyle: z.ZodOptional<z.ZodEnum<["line", "double", "round", "bold", "classic", "none"]>>;
    style: z.ZodOptional<z.ZodObject<{
        bold: z.ZodOptional<z.ZodBoolean>;
        underline: z.ZodOptional<z.ZodBoolean>;
        blink: z.ZodOptional<z.ZodBoolean>;
        inverse: z.ZodOptional<z.ZodBoolean>;
        invisible: z.ZodOptional<z.ZodBoolean>;
    }, "strict", z.ZodTypeAny, {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    }, {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    }>>;
    animation: z.ZodOptional<z.ZodEnum<["none", "fade", "slide", "bounce", "pulse", "spin"]>>;
    parent: z.ZodOptional<z.ZodAny>;
    className: z.ZodOptional<z.ZodString>;
    id: z.ZodOptional<z.ZodString>;
    padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
        top: z.ZodOptional<z.ZodNumber>;
        right: z.ZodOptional<z.ZodNumber>;
        bottom: z.ZodOptional<z.ZodNumber>;
        left: z.ZodOptional<z.ZodNumber>;
    }, "strict", z.ZodTypeAny, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }>]>>;
    margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
        top: z.ZodOptional<z.ZodNumber>;
        right: z.ZodOptional<z.ZodNumber>;
        bottom: z.ZodOptional<z.ZodNumber>;
        left: z.ZodOptional<z.ZodNumber>;
    }, "strict", z.ZodTypeAny, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }>]>>;
    variant: z.ZodOptional<z.ZodEnum<["default", "primary", "secondary", "destructive", "outline", "ghost", "link", "success", "warning", "error", "info"]>>;
    size: z.ZodOptional<z.ZodEnum<["xs", "sm", "md", "lg", "xl"]>>;
    disabled: z.ZodOptional<z.ZodBoolean>;
    hidden: z.ZodOptional<z.ZodBoolean>;
    focusable: z.ZodDefault<z.ZodBoolean>;
    scrollable: z.ZodDefault<z.ZodBoolean>;
    theme: z.ZodOptional<z.ZodAny>;
    responsive: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    keys: z.ZodOptional<z.ZodBoolean>;
    mouse: z.ZodOptional<z.ZodBoolean>;
    blessedProps: z.ZodOptional<z.ZodObject<{
        style: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    }, "strict", z.ZodTypeAny, {
        style?: Record<string, any> | undefined;
    }, {
        style?: Record<string, any> | undefined;
    }>>;
    top: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    left: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    right: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    bottom: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    width: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    height: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    content: z.ZodOptional<z.ZodString>;
    children: z.ZodOptional<z.ZodArray<z.ZodAny, "many">>;
    onClick: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    onFocus: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    onBlur: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    onKeypress: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
        key: z.ZodString;
        sequence: z.ZodString;
        ctrl: z.ZodOptional<z.ZodBoolean>;
        shift: z.ZodOptional<z.ZodBoolean>;
        alt: z.ZodOptional<z.ZodBoolean>;
    }, "strict", z.ZodTypeAny, {
        key: string;
        sequence: string;
        shift?: boolean | undefined;
        ctrl?: boolean | undefined;
        alt?: boolean | undefined;
    }, {
        key: string;
        sequence: string;
        shift?: boolean | undefined;
        ctrl?: boolean | undefined;
        alt?: boolean | undefined;
    }>], z.ZodUnknown>, z.ZodVoid>>;
    onMouse: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
        button: z.ZodString;
        action: z.ZodString;
        x: z.ZodNumber;
        y: z.ZodNumber;
    }, "strict", z.ZodTypeAny, {
        button: string;
        action: string;
        x: number;
        y: number;
    }, {
        button: string;
        action: string;
        x: number;
        y: number;
    }>], z.ZodUnknown>, z.ZodVoid>>;
} & {
    role: z.ZodOptional<z.ZodEnum<["button", "textbox", "checkbox", "radio", "listbox", "option", "menu", "menuitem", "dialog", "alert", "status", "progressbar", "slider"]>>;
    label: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    keyboardShortcut: z.ZodOptional<z.ZodString>;
}, "strict", z.ZodTypeAny, {
    focusable: boolean;
    scrollable: boolean;
    left?: string | number | undefined;
    right?: string | number | undefined;
    top?: string | number | undefined;
    bottom?: string | number | undefined;
    bg?: string | number | undefined;
    disabled?: boolean | undefined;
    className?: string | undefined;
    id?: string | undefined;
    parent?: any;
    variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
    size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
    hidden?: boolean | undefined;
    padding?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    margin?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    fg?: string | number | undefined;
    border?: "line" | "bg" | "none" | {
        type: "line" | "bg";
        fg?: string | number | undefined;
    } | undefined;
    borderColor?: string | number | undefined;
    style?: {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    } | undefined;
    animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
    theme?: any;
    onClick?: ((...args: unknown[]) => void) | undefined;
    onFocus?: ((...args: unknown[]) => void) | undefined;
    onBlur?: ((...args: unknown[]) => void) | undefined;
    onKeypress?: ((args_0: {
        key: string;
        sequence: string;
        shift?: boolean | undefined;
        ctrl?: boolean | undefined;
        alt?: boolean | undefined;
    }, ...args: unknown[]) => void) | undefined;
    onMouse?: ((args_0: {
        button: string;
        action: string;
        x: number;
        y: number;
    }, ...args: unknown[]) => void) | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    label?: string | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
    description?: string | undefined;
    keyboardShortcut?: string | undefined;
    children?: any[] | undefined;
    content?: string | undefined;
}, {
    left?: string | number | undefined;
    right?: string | number | undefined;
    top?: string | number | undefined;
    bottom?: string | number | undefined;
    bg?: string | number | undefined;
    disabled?: boolean | undefined;
    className?: string | undefined;
    id?: string | undefined;
    parent?: any;
    variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
    size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
    hidden?: boolean | undefined;
    focusable?: boolean | undefined;
    scrollable?: boolean | undefined;
    padding?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    margin?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    fg?: string | number | undefined;
    border?: "line" | "bg" | "none" | {
        type: "line" | "bg";
        fg?: string | number | undefined;
    } | undefined;
    borderColor?: string | number | undefined;
    style?: {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    } | undefined;
    animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
    theme?: any;
    onClick?: ((...args: unknown[]) => void) | undefined;
    onFocus?: ((...args: unknown[]) => void) | undefined;
    onBlur?: ((...args: unknown[]) => void) | undefined;
    onKeypress?: ((args_0: {
        key: string;
        sequence: string;
        shift?: boolean | undefined;
        ctrl?: boolean | undefined;
        alt?: boolean | undefined;
    }, ...args: unknown[]) => void) | undefined;
    onMouse?: ((args_0: {
        button: string;
        action: string;
        x: number;
        y: number;
    }, ...args: unknown[]) => void) | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    label?: string | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
    description?: string | undefined;
    keyboardShortcut?: string | undefined;
    children?: any[] | undefined;
    content?: string | undefined;
}>;
/**
 * Text component props schema
 */
export declare const TextPropsSchema: z.ZodObject<{
    bg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    border: z.ZodOptional<z.ZodUnion<[z.ZodEnum<["line", "bg", "none"]>, z.ZodObject<{
        type: z.ZodEnum<["line", "bg"]>;
        fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    }, "strict", z.ZodTypeAny, {
        type: "line" | "bg";
        fg?: string | number | undefined;
    }, {
        type: "line" | "bg";
        fg?: string | number | undefined;
    }>]>>;
    borderColor: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    borderStyle: z.ZodOptional<z.ZodEnum<["line", "double", "round", "bold", "classic", "none"]>>;
    style: z.ZodOptional<z.ZodObject<{
        bold: z.ZodOptional<z.ZodBoolean>;
        underline: z.ZodOptional<z.ZodBoolean>;
        blink: z.ZodOptional<z.ZodBoolean>;
        inverse: z.ZodOptional<z.ZodBoolean>;
        invisible: z.ZodOptional<z.ZodBoolean>;
    }, "strict", z.ZodTypeAny, {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    }, {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    }>>;
    animation: z.ZodOptional<z.ZodEnum<["none", "fade", "slide", "bounce", "pulse", "spin"]>>;
} & {
    parent: z.ZodOptional<z.ZodAny>;
    className: z.ZodOptional<z.ZodString>;
    id: z.ZodOptional<z.ZodString>;
    padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
        top: z.ZodOptional<z.ZodNumber>;
        right: z.ZodOptional<z.ZodNumber>;
        bottom: z.ZodOptional<z.ZodNumber>;
        left: z.ZodOptional<z.ZodNumber>;
    }, "strict", z.ZodTypeAny, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }>]>>;
    margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
        top: z.ZodOptional<z.ZodNumber>;
        right: z.ZodOptional<z.ZodNumber>;
        bottom: z.ZodOptional<z.ZodNumber>;
        left: z.ZodOptional<z.ZodNumber>;
    }, "strict", z.ZodTypeAny, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }>]>>;
    variant: z.ZodOptional<z.ZodEnum<["default", "primary", "secondary", "destructive", "outline", "ghost", "link", "success", "warning", "error", "info"]>>;
    size: z.ZodOptional<z.ZodEnum<["xs", "sm", "md", "lg", "xl"]>>;
    disabled: z.ZodOptional<z.ZodBoolean>;
    hidden: z.ZodOptional<z.ZodBoolean>;
    focusable: z.ZodDefault<z.ZodBoolean>;
    scrollable: z.ZodDefault<z.ZodBoolean>;
    theme: z.ZodOptional<z.ZodAny>;
    responsive: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    keys: z.ZodOptional<z.ZodBoolean>;
    mouse: z.ZodOptional<z.ZodBoolean>;
    blessedProps: z.ZodOptional<z.ZodObject<{
        style: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    }, "strict", z.ZodTypeAny, {
        style?: Record<string, any> | undefined;
    }, {
        style?: Record<string, any> | undefined;
    }>>;
} & {
    top: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    left: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    right: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    bottom: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    width: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    height: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
} & {
    content: z.ZodString;
    align: z.ZodDefault<z.ZodEnum<["left", "center", "right"]>>;
    wrap: z.ZodDefault<z.ZodBoolean>;
    selectable: z.ZodDefault<z.ZodBoolean>;
    tags: z.ZodDefault<z.ZodBoolean>;
} & {
    role: z.ZodOptional<z.ZodEnum<["button", "textbox", "checkbox", "radio", "listbox", "option", "menu", "menuitem", "dialog", "alert", "status", "progressbar", "slider"]>>;
    label: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    keyboardShortcut: z.ZodOptional<z.ZodString>;
}, "strict", z.ZodTypeAny, {
    focusable: boolean;
    scrollable: boolean;
    align: "center" | "left" | "right";
    content: string;
    wrap: boolean;
    selectable: boolean;
    tags: boolean;
    left?: string | number | undefined;
    right?: string | number | undefined;
    top?: string | number | undefined;
    bottom?: string | number | undefined;
    bg?: string | number | undefined;
    disabled?: boolean | undefined;
    className?: string | undefined;
    id?: string | undefined;
    parent?: any;
    variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
    size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
    hidden?: boolean | undefined;
    padding?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    margin?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    fg?: string | number | undefined;
    border?: "line" | "bg" | "none" | {
        type: "line" | "bg";
        fg?: string | number | undefined;
    } | undefined;
    borderColor?: string | number | undefined;
    style?: {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    } | undefined;
    animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
    theme?: any;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    label?: string | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
    description?: string | undefined;
    keyboardShortcut?: string | undefined;
}, {
    content: string;
    left?: string | number | undefined;
    right?: string | number | undefined;
    top?: string | number | undefined;
    bottom?: string | number | undefined;
    bg?: string | number | undefined;
    disabled?: boolean | undefined;
    className?: string | undefined;
    id?: string | undefined;
    parent?: any;
    variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
    size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
    hidden?: boolean | undefined;
    focusable?: boolean | undefined;
    scrollable?: boolean | undefined;
    padding?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    margin?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    fg?: string | number | undefined;
    border?: "line" | "bg" | "none" | {
        type: "line" | "bg";
        fg?: string | number | undefined;
    } | undefined;
    borderColor?: string | number | undefined;
    style?: {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    } | undefined;
    animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
    theme?: any;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    label?: string | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    align?: "center" | "left" | "right" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
    description?: string | undefined;
    keyboardShortcut?: string | undefined;
    wrap?: boolean | undefined;
    selectable?: boolean | undefined;
    tags?: boolean | undefined;
}>;
/**
 * Validation result schema
 */
export declare const ValidationResultSchema: z.ZodObject<{
    isValid: z.ZodBoolean;
    errors: z.ZodArray<z.ZodString, "many">;
}, "strict", z.ZodTypeAny, {
    isValid: boolean;
    errors: string[];
}, {
    isValid: boolean;
    errors: string[];
}>;
/**
 * Input component props schema
 */
export declare const InputPropsSchema: z.ZodObject<{
    bg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    border: z.ZodOptional<z.ZodUnion<[z.ZodEnum<["line", "bg", "none"]>, z.ZodObject<{
        type: z.ZodEnum<["line", "bg"]>;
        fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    }, "strict", z.ZodTypeAny, {
        type: "line" | "bg";
        fg?: string | number | undefined;
    }, {
        type: "line" | "bg";
        fg?: string | number | undefined;
    }>]>>;
    borderColor: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    borderStyle: z.ZodOptional<z.ZodEnum<["line", "double", "round", "bold", "classic", "none"]>>;
    style: z.ZodOptional<z.ZodObject<{
        bold: z.ZodOptional<z.ZodBoolean>;
        underline: z.ZodOptional<z.ZodBoolean>;
        blink: z.ZodOptional<z.ZodBoolean>;
        inverse: z.ZodOptional<z.ZodBoolean>;
        invisible: z.ZodOptional<z.ZodBoolean>;
    }, "strict", z.ZodTypeAny, {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    }, {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    }>>;
    animation: z.ZodOptional<z.ZodEnum<["none", "fade", "slide", "bounce", "pulse", "spin"]>>;
} & {
    parent: z.ZodOptional<z.ZodAny>;
    className: z.ZodOptional<z.ZodString>;
    id: z.ZodOptional<z.ZodString>;
    padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
        top: z.ZodOptional<z.ZodNumber>;
        right: z.ZodOptional<z.ZodNumber>;
        bottom: z.ZodOptional<z.ZodNumber>;
        left: z.ZodOptional<z.ZodNumber>;
    }, "strict", z.ZodTypeAny, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }>]>>;
    margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
        top: z.ZodOptional<z.ZodNumber>;
        right: z.ZodOptional<z.ZodNumber>;
        bottom: z.ZodOptional<z.ZodNumber>;
        left: z.ZodOptional<z.ZodNumber>;
    }, "strict", z.ZodTypeAny, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }>]>>;
    variant: z.ZodOptional<z.ZodEnum<["default", "primary", "secondary", "destructive", "outline", "ghost", "link", "success", "warning", "error", "info"]>>;
    size: z.ZodOptional<z.ZodEnum<["xs", "sm", "md", "lg", "xl"]>>;
    disabled: z.ZodOptional<z.ZodBoolean>;
    hidden: z.ZodOptional<z.ZodBoolean>;
    focusable: z.ZodDefault<z.ZodBoolean>;
    scrollable: z.ZodDefault<z.ZodBoolean>;
    theme: z.ZodOptional<z.ZodAny>;
    responsive: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    keys: z.ZodOptional<z.ZodBoolean>;
    mouse: z.ZodOptional<z.ZodBoolean>;
    blessedProps: z.ZodOptional<z.ZodObject<{
        style: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    }, "strict", z.ZodTypeAny, {
        style?: Record<string, any> | undefined;
    }, {
        style?: Record<string, any> | undefined;
    }>>;
} & {
    top: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    left: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    right: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    bottom: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    width: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    height: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
} & {
    value: z.ZodOptional<z.ZodString>;
    defaultValue: z.ZodOptional<z.ZodString>;
    placeholder: z.ZodOptional<z.ZodString>;
    password: z.ZodDefault<z.ZodBoolean>;
    multiline: z.ZodDefault<z.ZodBoolean>;
    rows: z.ZodOptional<z.ZodNumber>;
    maxLength: z.ZodOptional<z.ZodNumber>;
    readonly: z.ZodDefault<z.ZodBoolean>;
    onChange: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodString], z.ZodUnknown>, z.ZodVoid>>;
    onSubmit: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodString], z.ZodUnknown>, z.ZodVoid>>;
    validate: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodString], z.ZodUnknown>, z.ZodObject<{
        isValid: z.ZodBoolean;
        errors: z.ZodArray<z.ZodString, "many">;
    }, "strict", z.ZodTypeAny, {
        isValid: boolean;
        errors: string[];
    }, {
        isValid: boolean;
        errors: string[];
    }>>>;
} & {
    onClick: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    onFocus: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    onBlur: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    onKeypress: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
        key: z.ZodString;
        sequence: z.ZodString;
        ctrl: z.ZodOptional<z.ZodBoolean>;
        shift: z.ZodOptional<z.ZodBoolean>;
        alt: z.ZodOptional<z.ZodBoolean>;
    }, "strict", z.ZodTypeAny, {
        key: string;
        sequence: string;
        shift?: boolean | undefined;
        ctrl?: boolean | undefined;
        alt?: boolean | undefined;
    }, {
        key: string;
        sequence: string;
        shift?: boolean | undefined;
        ctrl?: boolean | undefined;
        alt?: boolean | undefined;
    }>], z.ZodUnknown>, z.ZodVoid>>;
    onMouse: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
        button: z.ZodString;
        action: z.ZodString;
        x: z.ZodNumber;
        y: z.ZodNumber;
    }, "strict", z.ZodTypeAny, {
        button: string;
        action: string;
        x: number;
        y: number;
    }, {
        button: string;
        action: string;
        x: number;
        y: number;
    }>], z.ZodUnknown>, z.ZodVoid>>;
} & {
    role: z.ZodOptional<z.ZodEnum<["button", "textbox", "checkbox", "radio", "listbox", "option", "menu", "menuitem", "dialog", "alert", "status", "progressbar", "slider"]>>;
    label: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    keyboardShortcut: z.ZodOptional<z.ZodString>;
}, "strict", z.ZodTypeAny, {
    focusable: boolean;
    scrollable: boolean;
    password: boolean;
    readonly: boolean;
    multiline: boolean;
    left?: string | number | undefined;
    right?: string | number | undefined;
    top?: string | number | undefined;
    bottom?: string | number | undefined;
    bg?: string | number | undefined;
    disabled?: boolean | undefined;
    className?: string | undefined;
    id?: string | undefined;
    parent?: any;
    variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
    size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
    hidden?: boolean | undefined;
    padding?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    margin?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    fg?: string | number | undefined;
    border?: "line" | "bg" | "none" | {
        type: "line" | "bg";
        fg?: string | number | undefined;
    } | undefined;
    borderColor?: string | number | undefined;
    style?: {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    } | undefined;
    animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
    theme?: any;
    onClick?: ((...args: unknown[]) => void) | undefined;
    onFocus?: ((...args: unknown[]) => void) | undefined;
    onBlur?: ((...args: unknown[]) => void) | undefined;
    onKeypress?: ((args_0: {
        key: string;
        sequence: string;
        shift?: boolean | undefined;
        ctrl?: boolean | undefined;
        alt?: boolean | undefined;
    }, ...args: unknown[]) => void) | undefined;
    onMouse?: ((args_0: {
        button: string;
        action: string;
        x: number;
        y: number;
    }, ...args: unknown[]) => void) | undefined;
    value?: string | undefined;
    defaultValue?: string | undefined;
    placeholder?: string | undefined;
    maxLength?: number | undefined;
    rows?: number | undefined;
    onChange?: ((args_0: string, ...args: unknown[]) => void) | undefined;
    onSubmit?: ((args_0: string, ...args: unknown[]) => void) | undefined;
    validate?: ((args_0: string, ...args: unknown[]) => {
        isValid: boolean;
        errors: string[];
    }) | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    label?: string | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
    description?: string | undefined;
    keyboardShortcut?: string | undefined;
}, {
    left?: string | number | undefined;
    right?: string | number | undefined;
    top?: string | number | undefined;
    bottom?: string | number | undefined;
    bg?: string | number | undefined;
    disabled?: boolean | undefined;
    className?: string | undefined;
    id?: string | undefined;
    parent?: any;
    variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
    size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
    hidden?: boolean | undefined;
    focusable?: boolean | undefined;
    scrollable?: boolean | undefined;
    padding?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    margin?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    fg?: string | number | undefined;
    border?: "line" | "bg" | "none" | {
        type: "line" | "bg";
        fg?: string | number | undefined;
    } | undefined;
    borderColor?: string | number | undefined;
    style?: {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    } | undefined;
    animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
    theme?: any;
    password?: boolean | undefined;
    onClick?: ((...args: unknown[]) => void) | undefined;
    onFocus?: ((...args: unknown[]) => void) | undefined;
    onBlur?: ((...args: unknown[]) => void) | undefined;
    onKeypress?: ((args_0: {
        key: string;
        sequence: string;
        shift?: boolean | undefined;
        ctrl?: boolean | undefined;
        alt?: boolean | undefined;
    }, ...args: unknown[]) => void) | undefined;
    onMouse?: ((args_0: {
        button: string;
        action: string;
        x: number;
        y: number;
    }, ...args: unknown[]) => void) | undefined;
    value?: string | undefined;
    defaultValue?: string | undefined;
    placeholder?: string | undefined;
    maxLength?: number | undefined;
    readonly?: boolean | undefined;
    multiline?: boolean | undefined;
    rows?: number | undefined;
    onChange?: ((args_0: string, ...args: unknown[]) => void) | undefined;
    onSubmit?: ((args_0: string, ...args: unknown[]) => void) | undefined;
    validate?: ((args_0: string, ...args: unknown[]) => {
        isValid: boolean;
        errors: string[];
    }) | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    label?: string | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
    description?: string | undefined;
    keyboardShortcut?: string | undefined;
}>;
/**
 * Heading component props schema
 */
export declare const HeadingPropsSchema: z.ZodObject<{
    bg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    border: z.ZodOptional<z.ZodUnion<[z.ZodEnum<["line", "bg", "none"]>, z.ZodObject<{
        type: z.ZodEnum<["line", "bg"]>;
        fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    }, "strict", z.ZodTypeAny, {
        type: "line" | "bg";
        fg?: string | number | undefined;
    }, {
        type: "line" | "bg";
        fg?: string | number | undefined;
    }>]>>;
    borderColor: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    borderStyle: z.ZodOptional<z.ZodEnum<["line", "double", "round", "bold", "classic", "none"]>>;
    style: z.ZodOptional<z.ZodObject<{
        bold: z.ZodOptional<z.ZodBoolean>;
        underline: z.ZodOptional<z.ZodBoolean>;
        blink: z.ZodOptional<z.ZodBoolean>;
        inverse: z.ZodOptional<z.ZodBoolean>;
        invisible: z.ZodOptional<z.ZodBoolean>;
    }, "strict", z.ZodTypeAny, {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    }, {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    }>>;
    animation: z.ZodOptional<z.ZodEnum<["none", "fade", "slide", "bounce", "pulse", "spin"]>>;
} & {
    parent: z.ZodOptional<z.ZodAny>;
    className: z.ZodOptional<z.ZodString>;
    id: z.ZodOptional<z.ZodString>;
    padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
        top: z.ZodOptional<z.ZodNumber>;
        right: z.ZodOptional<z.ZodNumber>;
        bottom: z.ZodOptional<z.ZodNumber>;
        left: z.ZodOptional<z.ZodNumber>;
    }, "strict", z.ZodTypeAny, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }>]>>;
    margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
        top: z.ZodOptional<z.ZodNumber>;
        right: z.ZodOptional<z.ZodNumber>;
        bottom: z.ZodOptional<z.ZodNumber>;
        left: z.ZodOptional<z.ZodNumber>;
    }, "strict", z.ZodTypeAny, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }>]>>;
    variant: z.ZodOptional<z.ZodEnum<["default", "primary", "secondary", "destructive", "outline", "ghost", "link", "success", "warning", "error", "info"]>>;
    size: z.ZodOptional<z.ZodEnum<["xs", "sm", "md", "lg", "xl"]>>;
    disabled: z.ZodOptional<z.ZodBoolean>;
    hidden: z.ZodOptional<z.ZodBoolean>;
    focusable: z.ZodDefault<z.ZodBoolean>;
    scrollable: z.ZodDefault<z.ZodBoolean>;
    theme: z.ZodOptional<z.ZodAny>;
    responsive: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    keys: z.ZodOptional<z.ZodBoolean>;
    mouse: z.ZodOptional<z.ZodBoolean>;
    blessedProps: z.ZodOptional<z.ZodObject<{
        style: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    }, "strict", z.ZodTypeAny, {
        style?: Record<string, any> | undefined;
    }, {
        style?: Record<string, any> | undefined;
    }>>;
} & {
    top: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    left: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    right: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    bottom: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    width: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    height: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
} & {
    text: z.ZodString;
    level: z.ZodDefault<z.ZodEnum<["1", "2", "3", "4", "5", "6"]>>;
    align: z.ZodDefault<z.ZodEnum<["left", "center", "right"]>>;
} & {
    role: z.ZodOptional<z.ZodEnum<["button", "textbox", "checkbox", "radio", "listbox", "option", "menu", "menuitem", "dialog", "alert", "status", "progressbar", "slider"]>>;
    label: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    keyboardShortcut: z.ZodOptional<z.ZodString>;
}, "strict", z.ZodTypeAny, {
    text: string;
    focusable: boolean;
    scrollable: boolean;
    align: "center" | "left" | "right";
    level: "1" | "2" | "3" | "4" | "5" | "6";
    left?: string | number | undefined;
    right?: string | number | undefined;
    top?: string | number | undefined;
    bottom?: string | number | undefined;
    bg?: string | number | undefined;
    disabled?: boolean | undefined;
    className?: string | undefined;
    id?: string | undefined;
    parent?: any;
    variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
    size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
    hidden?: boolean | undefined;
    padding?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    margin?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    fg?: string | number | undefined;
    border?: "line" | "bg" | "none" | {
        type: "line" | "bg";
        fg?: string | number | undefined;
    } | undefined;
    borderColor?: string | number | undefined;
    style?: {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    } | undefined;
    animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
    theme?: any;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    label?: string | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
    description?: string | undefined;
    keyboardShortcut?: string | undefined;
}, {
    text: string;
    left?: string | number | undefined;
    right?: string | number | undefined;
    top?: string | number | undefined;
    bottom?: string | number | undefined;
    bg?: string | number | undefined;
    disabled?: boolean | undefined;
    className?: string | undefined;
    id?: string | undefined;
    parent?: any;
    variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
    size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
    hidden?: boolean | undefined;
    focusable?: boolean | undefined;
    scrollable?: boolean | undefined;
    padding?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    margin?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    fg?: string | number | undefined;
    border?: "line" | "bg" | "none" | {
        type: "line" | "bg";
        fg?: string | number | undefined;
    } | undefined;
    borderColor?: string | number | undefined;
    style?: {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    } | undefined;
    animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
    theme?: any;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    label?: string | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    align?: "center" | "left" | "right" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
    description?: string | undefined;
    keyboardShortcut?: string | undefined;
    level?: "1" | "2" | "3" | "4" | "5" | "6" | undefined;
}>;
/**
 * Progress bar component props schema
 */
export declare const ProgressBarPropsSchema: z.ZodObject<{
    bg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    border: z.ZodOptional<z.ZodUnion<[z.ZodEnum<["line", "bg", "none"]>, z.ZodObject<{
        type: z.ZodEnum<["line", "bg"]>;
        fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    }, "strict", z.ZodTypeAny, {
        type: "line" | "bg";
        fg?: string | number | undefined;
    }, {
        type: "line" | "bg";
        fg?: string | number | undefined;
    }>]>>;
    borderColor: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    borderStyle: z.ZodOptional<z.ZodEnum<["line", "double", "round", "bold", "classic", "none"]>>;
    style: z.ZodOptional<z.ZodObject<{
        bold: z.ZodOptional<z.ZodBoolean>;
        underline: z.ZodOptional<z.ZodBoolean>;
        blink: z.ZodOptional<z.ZodBoolean>;
        inverse: z.ZodOptional<z.ZodBoolean>;
        invisible: z.ZodOptional<z.ZodBoolean>;
    }, "strict", z.ZodTypeAny, {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    }, {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    }>>;
    animation: z.ZodOptional<z.ZodEnum<["none", "fade", "slide", "bounce", "pulse", "spin"]>>;
    parent: z.ZodOptional<z.ZodAny>;
    className: z.ZodOptional<z.ZodString>;
    id: z.ZodOptional<z.ZodString>;
    padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
        top: z.ZodOptional<z.ZodNumber>;
        right: z.ZodOptional<z.ZodNumber>;
        bottom: z.ZodOptional<z.ZodNumber>;
        left: z.ZodOptional<z.ZodNumber>;
    }, "strict", z.ZodTypeAny, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }>]>>;
    margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
        top: z.ZodOptional<z.ZodNumber>;
        right: z.ZodOptional<z.ZodNumber>;
        bottom: z.ZodOptional<z.ZodNumber>;
        left: z.ZodOptional<z.ZodNumber>;
    }, "strict", z.ZodTypeAny, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }>]>>;
    variant: z.ZodOptional<z.ZodEnum<["default", "primary", "secondary", "destructive", "outline", "ghost", "link", "success", "warning", "error", "info"]>>;
    size: z.ZodOptional<z.ZodEnum<["xs", "sm", "md", "lg", "xl"]>>;
    disabled: z.ZodOptional<z.ZodBoolean>;
    hidden: z.ZodOptional<z.ZodBoolean>;
    focusable: z.ZodDefault<z.ZodBoolean>;
    scrollable: z.ZodDefault<z.ZodBoolean>;
    theme: z.ZodOptional<z.ZodAny>;
    responsive: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    keys: z.ZodOptional<z.ZodBoolean>;
    mouse: z.ZodOptional<z.ZodBoolean>;
    blessedProps: z.ZodOptional<z.ZodObject<{
        style: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    }, "strict", z.ZodTypeAny, {
        style?: Record<string, any> | undefined;
    }, {
        style?: Record<string, any> | undefined;
    }>>;
    top: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    left: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    right: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    bottom: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    width: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    height: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    value: z.ZodNumber;
    max: z.ZodDefault<z.ZodNumber>;
    showPercentage: z.ZodDefault<z.ZodBoolean>;
    animated: z.ZodDefault<z.ZodBoolean>;
    orientation: z.ZodDefault<z.ZodEnum<["horizontal", "vertical"]>>;
} & {
    role: z.ZodOptional<z.ZodEnum<["button", "textbox", "checkbox", "radio", "listbox", "option", "menu", "menuitem", "dialog", "alert", "status", "progressbar", "slider"]>>;
    label: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    keyboardShortcut: z.ZodOptional<z.ZodString>;
}, "strict", z.ZodTypeAny, {
    focusable: boolean;
    scrollable: boolean;
    value: number;
    max: number;
    showPercentage: boolean;
    animated: boolean;
    orientation: "horizontal" | "vertical";
    left?: string | number | undefined;
    right?: string | number | undefined;
    top?: string | number | undefined;
    bottom?: string | number | undefined;
    bg?: string | number | undefined;
    disabled?: boolean | undefined;
    className?: string | undefined;
    id?: string | undefined;
    parent?: any;
    variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
    size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
    hidden?: boolean | undefined;
    padding?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    margin?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    fg?: string | number | undefined;
    border?: "line" | "bg" | "none" | {
        type: "line" | "bg";
        fg?: string | number | undefined;
    } | undefined;
    borderColor?: string | number | undefined;
    style?: {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    } | undefined;
    animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
    theme?: any;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    label?: string | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
    description?: string | undefined;
    keyboardShortcut?: string | undefined;
}, {
    value: number;
    left?: string | number | undefined;
    right?: string | number | undefined;
    top?: string | number | undefined;
    bottom?: string | number | undefined;
    bg?: string | number | undefined;
    disabled?: boolean | undefined;
    className?: string | undefined;
    id?: string | undefined;
    parent?: any;
    variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
    size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
    hidden?: boolean | undefined;
    focusable?: boolean | undefined;
    scrollable?: boolean | undefined;
    padding?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    margin?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    fg?: string | number | undefined;
    border?: "line" | "bg" | "none" | {
        type: "line" | "bg";
        fg?: string | number | undefined;
    } | undefined;
    borderColor?: string | number | undefined;
    style?: {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    } | undefined;
    animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
    theme?: any;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    label?: string | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
    description?: string | undefined;
    keyboardShortcut?: string | undefined;
    max?: number | undefined;
    showPercentage?: boolean | undefined;
    animated?: boolean | undefined;
    orientation?: "horizontal" | "vertical" | undefined;
}>;
/**
 * Badge component props schema
 */
export declare const BadgePropsSchema: z.ZodObject<{
    bg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    border: z.ZodOptional<z.ZodUnion<[z.ZodEnum<["line", "bg", "none"]>, z.ZodObject<{
        type: z.ZodEnum<["line", "bg"]>;
        fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    }, "strict", z.ZodTypeAny, {
        type: "line" | "bg";
        fg?: string | number | undefined;
    }, {
        type: "line" | "bg";
        fg?: string | number | undefined;
    }>]>>;
    borderColor: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    borderStyle: z.ZodOptional<z.ZodEnum<["line", "double", "round", "bold", "classic", "none"]>>;
    style: z.ZodOptional<z.ZodObject<{
        bold: z.ZodOptional<z.ZodBoolean>;
        underline: z.ZodOptional<z.ZodBoolean>;
        blink: z.ZodOptional<z.ZodBoolean>;
        inverse: z.ZodOptional<z.ZodBoolean>;
        invisible: z.ZodOptional<z.ZodBoolean>;
    }, "strict", z.ZodTypeAny, {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    }, {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    }>>;
    animation: z.ZodOptional<z.ZodEnum<["none", "fade", "slide", "bounce", "pulse", "spin"]>>;
} & {
    parent: z.ZodOptional<z.ZodAny>;
    className: z.ZodOptional<z.ZodString>;
    id: z.ZodOptional<z.ZodString>;
    padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
        top: z.ZodOptional<z.ZodNumber>;
        right: z.ZodOptional<z.ZodNumber>;
        bottom: z.ZodOptional<z.ZodNumber>;
        left: z.ZodOptional<z.ZodNumber>;
    }, "strict", z.ZodTypeAny, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }>]>>;
    margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
        top: z.ZodOptional<z.ZodNumber>;
        right: z.ZodOptional<z.ZodNumber>;
        bottom: z.ZodOptional<z.ZodNumber>;
        left: z.ZodOptional<z.ZodNumber>;
    }, "strict", z.ZodTypeAny, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }>]>>;
    variant: z.ZodOptional<z.ZodEnum<["default", "primary", "secondary", "destructive", "outline", "ghost", "link", "success", "warning", "error", "info"]>>;
    size: z.ZodOptional<z.ZodEnum<["xs", "sm", "md", "lg", "xl"]>>;
    disabled: z.ZodOptional<z.ZodBoolean>;
    hidden: z.ZodOptional<z.ZodBoolean>;
    focusable: z.ZodDefault<z.ZodBoolean>;
    scrollable: z.ZodDefault<z.ZodBoolean>;
    theme: z.ZodOptional<z.ZodAny>;
    responsive: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    keys: z.ZodOptional<z.ZodBoolean>;
    mouse: z.ZodOptional<z.ZodBoolean>;
    blessedProps: z.ZodOptional<z.ZodObject<{
        style: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    }, "strict", z.ZodTypeAny, {
        style?: Record<string, any> | undefined;
    }, {
        style?: Record<string, any> | undefined;
    }>>;
} & {
    top: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    left: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    right: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    bottom: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    width: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    height: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
} & {
    text: z.ZodString;
    dot: z.ZodDefault<z.ZodBoolean>;
    count: z.ZodOptional<z.ZodNumber>;
} & {
    role: z.ZodOptional<z.ZodEnum<["button", "textbox", "checkbox", "radio", "listbox", "option", "menu", "menuitem", "dialog", "alert", "status", "progressbar", "slider"]>>;
    label: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    keyboardShortcut: z.ZodOptional<z.ZodString>;
}, "strict", z.ZodTypeAny, {
    text: string;
    focusable: boolean;
    scrollable: boolean;
    dot: boolean;
    left?: string | number | undefined;
    right?: string | number | undefined;
    top?: string | number | undefined;
    bottom?: string | number | undefined;
    bg?: string | number | undefined;
    disabled?: boolean | undefined;
    className?: string | undefined;
    id?: string | undefined;
    parent?: any;
    variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
    size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
    hidden?: boolean | undefined;
    padding?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    margin?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    fg?: string | number | undefined;
    border?: "line" | "bg" | "none" | {
        type: "line" | "bg";
        fg?: string | number | undefined;
    } | undefined;
    borderColor?: string | number | undefined;
    style?: {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    } | undefined;
    animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
    theme?: any;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    label?: string | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
    description?: string | undefined;
    keyboardShortcut?: string | undefined;
    count?: number | undefined;
}, {
    text: string;
    left?: string | number | undefined;
    right?: string | number | undefined;
    top?: string | number | undefined;
    bottom?: string | number | undefined;
    bg?: string | number | undefined;
    disabled?: boolean | undefined;
    className?: string | undefined;
    id?: string | undefined;
    parent?: any;
    variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
    size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
    hidden?: boolean | undefined;
    focusable?: boolean | undefined;
    scrollable?: boolean | undefined;
    padding?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    margin?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    fg?: string | number | undefined;
    border?: "line" | "bg" | "none" | {
        type: "line" | "bg";
        fg?: string | number | undefined;
    } | undefined;
    borderColor?: string | number | undefined;
    style?: {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    } | undefined;
    animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
    theme?: any;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    label?: string | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
    description?: string | undefined;
    keyboardShortcut?: string | undefined;
    dot?: boolean | undefined;
    count?: number | undefined;
}>;
/**
 * Spinner component props schema
 */
export declare const SpinnerPropsSchema: z.ZodObject<{
    bg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    border: z.ZodOptional<z.ZodUnion<[z.ZodEnum<["line", "bg", "none"]>, z.ZodObject<{
        type: z.ZodEnum<["line", "bg"]>;
        fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    }, "strict", z.ZodTypeAny, {
        type: "line" | "bg";
        fg?: string | number | undefined;
    }, {
        type: "line" | "bg";
        fg?: string | number | undefined;
    }>]>>;
    borderColor: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    borderStyle: z.ZodOptional<z.ZodEnum<["line", "double", "round", "bold", "classic", "none"]>>;
    style: z.ZodOptional<z.ZodObject<{
        bold: z.ZodOptional<z.ZodBoolean>;
        underline: z.ZodOptional<z.ZodBoolean>;
        blink: z.ZodOptional<z.ZodBoolean>;
        inverse: z.ZodOptional<z.ZodBoolean>;
        invisible: z.ZodOptional<z.ZodBoolean>;
    }, "strict", z.ZodTypeAny, {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    }, {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    }>>;
    animation: z.ZodOptional<z.ZodEnum<["none", "fade", "slide", "bounce", "pulse", "spin"]>>;
} & {
    parent: z.ZodOptional<z.ZodAny>;
    className: z.ZodOptional<z.ZodString>;
    id: z.ZodOptional<z.ZodString>;
    padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
        top: z.ZodOptional<z.ZodNumber>;
        right: z.ZodOptional<z.ZodNumber>;
        bottom: z.ZodOptional<z.ZodNumber>;
        left: z.ZodOptional<z.ZodNumber>;
    }, "strict", z.ZodTypeAny, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }>]>>;
    margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
        top: z.ZodOptional<z.ZodNumber>;
        right: z.ZodOptional<z.ZodNumber>;
        bottom: z.ZodOptional<z.ZodNumber>;
        left: z.ZodOptional<z.ZodNumber>;
    }, "strict", z.ZodTypeAny, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }>]>>;
    variant: z.ZodOptional<z.ZodEnum<["default", "primary", "secondary", "destructive", "outline", "ghost", "link", "success", "warning", "error", "info"]>>;
    size: z.ZodOptional<z.ZodEnum<["xs", "sm", "md", "lg", "xl"]>>;
    disabled: z.ZodOptional<z.ZodBoolean>;
    hidden: z.ZodOptional<z.ZodBoolean>;
    focusable: z.ZodDefault<z.ZodBoolean>;
    scrollable: z.ZodDefault<z.ZodBoolean>;
    theme: z.ZodOptional<z.ZodAny>;
    responsive: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    keys: z.ZodOptional<z.ZodBoolean>;
    mouse: z.ZodOptional<z.ZodBoolean>;
    blessedProps: z.ZodOptional<z.ZodObject<{
        style: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    }, "strict", z.ZodTypeAny, {
        style?: Record<string, any> | undefined;
    }, {
        style?: Record<string, any> | undefined;
    }>>;
} & {
    top: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    left: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    right: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    bottom: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    width: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    height: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
} & {
    type: z.ZodDefault<z.ZodEnum<["dots", "bars", "spinner", "pulse", "bounce"]>>;
    speed: z.ZodDefault<z.ZodNumber>;
    text: z.ZodOptional<z.ZodString>;
    color: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
} & {
    role: z.ZodOptional<z.ZodEnum<["button", "textbox", "checkbox", "radio", "listbox", "option", "menu", "menuitem", "dialog", "alert", "status", "progressbar", "slider"]>>;
    label: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    keyboardShortcut: z.ZodOptional<z.ZodString>;
}, "strict", z.ZodTypeAny, {
    focusable: boolean;
    scrollable: boolean;
    type: "bounce" | "pulse" | "dots" | "bars" | "spinner";
    speed: number;
    text?: string | undefined;
    left?: string | number | undefined;
    right?: string | number | undefined;
    top?: string | number | undefined;
    bottom?: string | number | undefined;
    bg?: string | number | undefined;
    disabled?: boolean | undefined;
    className?: string | undefined;
    id?: string | undefined;
    parent?: any;
    variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
    size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
    hidden?: boolean | undefined;
    padding?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    margin?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    fg?: string | number | undefined;
    border?: "line" | "bg" | "none" | {
        type: "line" | "bg";
        fg?: string | number | undefined;
    } | undefined;
    borderColor?: string | number | undefined;
    style?: {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    } | undefined;
    animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
    theme?: any;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    color?: string | number | undefined;
    label?: string | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
    description?: string | undefined;
    keyboardShortcut?: string | undefined;
}, {
    text?: string | undefined;
    left?: string | number | undefined;
    right?: string | number | undefined;
    top?: string | number | undefined;
    bottom?: string | number | undefined;
    bg?: string | number | undefined;
    disabled?: boolean | undefined;
    className?: string | undefined;
    id?: string | undefined;
    parent?: any;
    variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
    size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
    hidden?: boolean | undefined;
    focusable?: boolean | undefined;
    scrollable?: boolean | undefined;
    padding?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    margin?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    fg?: string | number | undefined;
    border?: "line" | "bg" | "none" | {
        type: "line" | "bg";
        fg?: string | number | undefined;
    } | undefined;
    borderColor?: string | number | undefined;
    style?: {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    } | undefined;
    animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
    theme?: any;
    type?: "bounce" | "pulse" | "dots" | "bars" | "spinner" | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    color?: string | number | undefined;
    label?: string | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
    description?: string | undefined;
    keyboardShortcut?: string | undefined;
    speed?: number | undefined;
}>;
/**
 * Table column definition schema
 */
export declare const TableColumnSchema: z.ZodObject<{
    key: z.ZodString;
    title: z.ZodString;
    width: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    align: z.ZodDefault<z.ZodEnum<["left", "center", "right"]>>;
    sortable: z.ZodDefault<z.ZodBoolean>;
}, "strict", z.ZodTypeAny, {
    key: string;
    align: "center" | "left" | "right";
    title: string;
    sortable: boolean;
    width?: string | number | undefined;
}, {
    key: string;
    title: string;
    width?: string | number | undefined;
    align?: "center" | "left" | "right" | undefined;
    sortable?: boolean | undefined;
}>;
/**
 * Table component props schema
 */
export declare const TablePropsSchema: z.ZodObject<{
    bg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    border: z.ZodOptional<z.ZodUnion<[z.ZodEnum<["line", "bg", "none"]>, z.ZodObject<{
        type: z.ZodEnum<["line", "bg"]>;
        fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    }, "strict", z.ZodTypeAny, {
        type: "line" | "bg";
        fg?: string | number | undefined;
    }, {
        type: "line" | "bg";
        fg?: string | number | undefined;
    }>]>>;
    borderColor: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    borderStyle: z.ZodOptional<z.ZodEnum<["line", "double", "round", "bold", "classic", "none"]>>;
    style: z.ZodOptional<z.ZodObject<{
        bold: z.ZodOptional<z.ZodBoolean>;
        underline: z.ZodOptional<z.ZodBoolean>;
        blink: z.ZodOptional<z.ZodBoolean>;
        inverse: z.ZodOptional<z.ZodBoolean>;
        invisible: z.ZodOptional<z.ZodBoolean>;
    }, "strict", z.ZodTypeAny, {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    }, {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    }>>;
    animation: z.ZodOptional<z.ZodEnum<["none", "fade", "slide", "bounce", "pulse", "spin"]>>;
} & {
    parent: z.ZodOptional<z.ZodAny>;
    className: z.ZodOptional<z.ZodString>;
    id: z.ZodOptional<z.ZodString>;
    padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
        top: z.ZodOptional<z.ZodNumber>;
        right: z.ZodOptional<z.ZodNumber>;
        bottom: z.ZodOptional<z.ZodNumber>;
        left: z.ZodOptional<z.ZodNumber>;
    }, "strict", z.ZodTypeAny, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }>]>>;
    margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
        top: z.ZodOptional<z.ZodNumber>;
        right: z.ZodOptional<z.ZodNumber>;
        bottom: z.ZodOptional<z.ZodNumber>;
        left: z.ZodOptional<z.ZodNumber>;
    }, "strict", z.ZodTypeAny, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }>]>>;
    variant: z.ZodOptional<z.ZodEnum<["default", "primary", "secondary", "destructive", "outline", "ghost", "link", "success", "warning", "error", "info"]>>;
    size: z.ZodOptional<z.ZodEnum<["xs", "sm", "md", "lg", "xl"]>>;
    disabled: z.ZodOptional<z.ZodBoolean>;
    hidden: z.ZodOptional<z.ZodBoolean>;
    focusable: z.ZodDefault<z.ZodBoolean>;
    scrollable: z.ZodDefault<z.ZodBoolean>;
    theme: z.ZodOptional<z.ZodAny>;
    responsive: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    keys: z.ZodOptional<z.ZodBoolean>;
    mouse: z.ZodOptional<z.ZodBoolean>;
    blessedProps: z.ZodOptional<z.ZodObject<{
        style: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    }, "strict", z.ZodTypeAny, {
        style?: Record<string, any> | undefined;
    }, {
        style?: Record<string, any> | undefined;
    }>>;
} & {
    top: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    left: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    right: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    bottom: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    width: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    height: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
} & {
    columns: z.ZodArray<z.ZodObject<{
        key: z.ZodString;
        title: z.ZodString;
        width: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        align: z.ZodDefault<z.ZodEnum<["left", "center", "right"]>>;
        sortable: z.ZodDefault<z.ZodBoolean>;
    }, "strict", z.ZodTypeAny, {
        key: string;
        align: "center" | "left" | "right";
        title: string;
        sortable: boolean;
        width?: string | number | undefined;
    }, {
        key: string;
        title: string;
        width?: string | number | undefined;
        align?: "center" | "left" | "right" | undefined;
        sortable?: boolean | undefined;
    }>, "many">;
    data: z.ZodDefault<z.ZodArray<z.ZodRecord<z.ZodString, z.ZodAny>, "many">>;
    sortable: z.ZodDefault<z.ZodBoolean>;
    selectable: z.ZodDefault<z.ZodBoolean>;
    multiSelect: z.ZodDefault<z.ZodBoolean>;
    selectedRows: z.ZodDefault<z.ZodArray<z.ZodNumber, "many">>;
    onRowSelect: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
        row: z.ZodAny;
        index: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        index: number;
        row?: any;
    }, {
        index: number;
        row?: any;
    }>], z.ZodUnknown>, z.ZodVoid>>;
    onSort: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
        column: z.ZodString;
        direction: z.ZodEnum<["asc", "desc"]>;
    }, "strip", z.ZodTypeAny, {
        column: string;
        direction: "asc" | "desc";
    }, {
        column: string;
        direction: "asc" | "desc";
    }>], z.ZodUnknown>, z.ZodVoid>>;
} & {
    onClick: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    onFocus: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    onBlur: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    onKeypress: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
        key: z.ZodString;
        sequence: z.ZodString;
        ctrl: z.ZodOptional<z.ZodBoolean>;
        shift: z.ZodOptional<z.ZodBoolean>;
        alt: z.ZodOptional<z.ZodBoolean>;
    }, "strict", z.ZodTypeAny, {
        key: string;
        sequence: string;
        shift?: boolean | undefined;
        ctrl?: boolean | undefined;
        alt?: boolean | undefined;
    }, {
        key: string;
        sequence: string;
        shift?: boolean | undefined;
        ctrl?: boolean | undefined;
        alt?: boolean | undefined;
    }>], z.ZodUnknown>, z.ZodVoid>>;
    onMouse: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
        button: z.ZodString;
        action: z.ZodString;
        x: z.ZodNumber;
        y: z.ZodNumber;
    }, "strict", z.ZodTypeAny, {
        button: string;
        action: string;
        x: number;
        y: number;
    }, {
        button: string;
        action: string;
        x: number;
        y: number;
    }>], z.ZodUnknown>, z.ZodVoid>>;
} & {
    role: z.ZodOptional<z.ZodEnum<["button", "textbox", "checkbox", "radio", "listbox", "option", "menu", "menuitem", "dialog", "alert", "status", "progressbar", "slider"]>>;
    label: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    keyboardShortcut: z.ZodOptional<z.ZodString>;
}, "strict", z.ZodTypeAny, {
    focusable: boolean;
    scrollable: boolean;
    multiSelect: boolean;
    selectable: boolean;
    sortable: boolean;
    columns: {
        key: string;
        align: "center" | "left" | "right";
        title: string;
        sortable: boolean;
        width?: string | number | undefined;
    }[];
    data: Record<string, any>[];
    selectedRows: number[];
    left?: string | number | undefined;
    right?: string | number | undefined;
    top?: string | number | undefined;
    bottom?: string | number | undefined;
    bg?: string | number | undefined;
    disabled?: boolean | undefined;
    className?: string | undefined;
    id?: string | undefined;
    parent?: any;
    variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
    size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
    hidden?: boolean | undefined;
    padding?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    margin?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    fg?: string | number | undefined;
    border?: "line" | "bg" | "none" | {
        type: "line" | "bg";
        fg?: string | number | undefined;
    } | undefined;
    borderColor?: string | number | undefined;
    style?: {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    } | undefined;
    animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
    theme?: any;
    onClick?: ((...args: unknown[]) => void) | undefined;
    onFocus?: ((...args: unknown[]) => void) | undefined;
    onBlur?: ((...args: unknown[]) => void) | undefined;
    onKeypress?: ((args_0: {
        key: string;
        sequence: string;
        shift?: boolean | undefined;
        ctrl?: boolean | undefined;
        alt?: boolean | undefined;
    }, ...args: unknown[]) => void) | undefined;
    onMouse?: ((args_0: {
        button: string;
        action: string;
        x: number;
        y: number;
    }, ...args: unknown[]) => void) | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    label?: string | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
    description?: string | undefined;
    keyboardShortcut?: string | undefined;
    onRowSelect?: ((args_0: {
        index: number;
        row?: any;
    }, ...args: unknown[]) => void) | undefined;
    onSort?: ((args_0: {
        column: string;
        direction: "asc" | "desc";
    }, ...args: unknown[]) => void) | undefined;
}, {
    columns: {
        key: string;
        title: string;
        width?: string | number | undefined;
        align?: "center" | "left" | "right" | undefined;
        sortable?: boolean | undefined;
    }[];
    left?: string | number | undefined;
    right?: string | number | undefined;
    top?: string | number | undefined;
    bottom?: string | number | undefined;
    bg?: string | number | undefined;
    disabled?: boolean | undefined;
    className?: string | undefined;
    id?: string | undefined;
    parent?: any;
    variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
    size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
    hidden?: boolean | undefined;
    focusable?: boolean | undefined;
    scrollable?: boolean | undefined;
    padding?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    margin?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    fg?: string | number | undefined;
    border?: "line" | "bg" | "none" | {
        type: "line" | "bg";
        fg?: string | number | undefined;
    } | undefined;
    borderColor?: string | number | undefined;
    style?: {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    } | undefined;
    animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
    theme?: any;
    onClick?: ((...args: unknown[]) => void) | undefined;
    onFocus?: ((...args: unknown[]) => void) | undefined;
    onBlur?: ((...args: unknown[]) => void) | undefined;
    onKeypress?: ((args_0: {
        key: string;
        sequence: string;
        shift?: boolean | undefined;
        ctrl?: boolean | undefined;
        alt?: boolean | undefined;
    }, ...args: unknown[]) => void) | undefined;
    onMouse?: ((args_0: {
        button: string;
        action: string;
        x: number;
        y: number;
    }, ...args: unknown[]) => void) | undefined;
    multiSelect?: boolean | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    label?: string | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
    description?: string | undefined;
    keyboardShortcut?: string | undefined;
    selectable?: boolean | undefined;
    sortable?: boolean | undefined;
    data?: Record<string, any>[] | undefined;
    selectedRows?: number[] | undefined;
    onRowSelect?: ((args_0: {
        index: number;
        row?: any;
    }, ...args: unknown[]) => void) | undefined;
    onSort?: ((args_0: {
        column: string;
        direction: "asc" | "desc";
    }, ...args: unknown[]) => void) | undefined;
}>;
/**
 * Modal component props schema
 */
export declare const ModalPropsSchema: z.ZodObject<{
    bg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    border: z.ZodOptional<z.ZodUnion<[z.ZodEnum<["line", "bg", "none"]>, z.ZodObject<{
        type: z.ZodEnum<["line", "bg"]>;
        fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    }, "strict", z.ZodTypeAny, {
        type: "line" | "bg";
        fg?: string | number | undefined;
    }, {
        type: "line" | "bg";
        fg?: string | number | undefined;
    }>]>>;
    borderColor: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    borderStyle: z.ZodOptional<z.ZodEnum<["line", "double", "round", "bold", "classic", "none"]>>;
    style: z.ZodOptional<z.ZodObject<{
        bold: z.ZodOptional<z.ZodBoolean>;
        underline: z.ZodOptional<z.ZodBoolean>;
        blink: z.ZodOptional<z.ZodBoolean>;
        inverse: z.ZodOptional<z.ZodBoolean>;
        invisible: z.ZodOptional<z.ZodBoolean>;
    }, "strict", z.ZodTypeAny, {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    }, {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    }>>;
    animation: z.ZodOptional<z.ZodEnum<["none", "fade", "slide", "bounce", "pulse", "spin"]>>;
} & {
    parent: z.ZodOptional<z.ZodAny>;
    className: z.ZodOptional<z.ZodString>;
    id: z.ZodOptional<z.ZodString>;
    padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
        top: z.ZodOptional<z.ZodNumber>;
        right: z.ZodOptional<z.ZodNumber>;
        bottom: z.ZodOptional<z.ZodNumber>;
        left: z.ZodOptional<z.ZodNumber>;
    }, "strict", z.ZodTypeAny, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }>]>>;
    margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
        top: z.ZodOptional<z.ZodNumber>;
        right: z.ZodOptional<z.ZodNumber>;
        bottom: z.ZodOptional<z.ZodNumber>;
        left: z.ZodOptional<z.ZodNumber>;
    }, "strict", z.ZodTypeAny, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }>]>>;
    variant: z.ZodOptional<z.ZodEnum<["default", "primary", "secondary", "destructive", "outline", "ghost", "link", "success", "warning", "error", "info"]>>;
    size: z.ZodOptional<z.ZodEnum<["xs", "sm", "md", "lg", "xl"]>>;
    disabled: z.ZodOptional<z.ZodBoolean>;
    hidden: z.ZodOptional<z.ZodBoolean>;
    focusable: z.ZodDefault<z.ZodBoolean>;
    scrollable: z.ZodDefault<z.ZodBoolean>;
    theme: z.ZodOptional<z.ZodAny>;
    responsive: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    keys: z.ZodOptional<z.ZodBoolean>;
    mouse: z.ZodOptional<z.ZodBoolean>;
    blessedProps: z.ZodOptional<z.ZodObject<{
        style: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    }, "strict", z.ZodTypeAny, {
        style?: Record<string, any> | undefined;
    }, {
        style?: Record<string, any> | undefined;
    }>>;
} & {
    top: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    left: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    right: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    bottom: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    width: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    height: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
} & {
    title: z.ZodString;
    content: z.ZodOptional<z.ZodString>;
    show: z.ZodDefault<z.ZodBoolean>;
    closable: z.ZodDefault<z.ZodBoolean>;
    maskClosable: z.ZodDefault<z.ZodBoolean>;
    keyboard: z.ZodDefault<z.ZodBoolean>;
    centered: z.ZodDefault<z.ZodBoolean>;
    onClose: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    onConfirm: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    onCancel: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
} & {
    onClick: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    onFocus: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    onBlur: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    onKeypress: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
        key: z.ZodString;
        sequence: z.ZodString;
        ctrl: z.ZodOptional<z.ZodBoolean>;
        shift: z.ZodOptional<z.ZodBoolean>;
        alt: z.ZodOptional<z.ZodBoolean>;
    }, "strict", z.ZodTypeAny, {
        key: string;
        sequence: string;
        shift?: boolean | undefined;
        ctrl?: boolean | undefined;
        alt?: boolean | undefined;
    }, {
        key: string;
        sequence: string;
        shift?: boolean | undefined;
        ctrl?: boolean | undefined;
        alt?: boolean | undefined;
    }>], z.ZodUnknown>, z.ZodVoid>>;
    onMouse: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
        button: z.ZodString;
        action: z.ZodString;
        x: z.ZodNumber;
        y: z.ZodNumber;
    }, "strict", z.ZodTypeAny, {
        button: string;
        action: string;
        x: number;
        y: number;
    }, {
        button: string;
        action: string;
        x: number;
        y: number;
    }>], z.ZodUnknown>, z.ZodVoid>>;
} & {
    role: z.ZodOptional<z.ZodEnum<["button", "textbox", "checkbox", "radio", "listbox", "option", "menu", "menuitem", "dialog", "alert", "status", "progressbar", "slider"]>>;
    label: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    keyboardShortcut: z.ZodOptional<z.ZodString>;
}, "strict", z.ZodTypeAny, {
    focusable: boolean;
    scrollable: boolean;
    show: boolean;
    title: string;
    closable: boolean;
    maskClosable: boolean;
    keyboard: boolean;
    centered: boolean;
    left?: string | number | undefined;
    right?: string | number | undefined;
    top?: string | number | undefined;
    bottom?: string | number | undefined;
    bg?: string | number | undefined;
    disabled?: boolean | undefined;
    className?: string | undefined;
    id?: string | undefined;
    parent?: any;
    variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
    size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
    hidden?: boolean | undefined;
    padding?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    margin?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    fg?: string | number | undefined;
    border?: "line" | "bg" | "none" | {
        type: "line" | "bg";
        fg?: string | number | undefined;
    } | undefined;
    borderColor?: string | number | undefined;
    style?: {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    } | undefined;
    animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
    theme?: any;
    onClick?: ((...args: unknown[]) => void) | undefined;
    onFocus?: ((...args: unknown[]) => void) | undefined;
    onBlur?: ((...args: unknown[]) => void) | undefined;
    onKeypress?: ((args_0: {
        key: string;
        sequence: string;
        shift?: boolean | undefined;
        ctrl?: boolean | undefined;
        alt?: boolean | undefined;
    }, ...args: unknown[]) => void) | undefined;
    onMouse?: ((args_0: {
        button: string;
        action: string;
        x: number;
        y: number;
    }, ...args: unknown[]) => void) | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    label?: string | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
    description?: string | undefined;
    keyboardShortcut?: string | undefined;
    content?: string | undefined;
    onClose?: ((...args: unknown[]) => void) | undefined;
    onConfirm?: ((...args: unknown[]) => void) | undefined;
    onCancel?: ((...args: unknown[]) => void) | undefined;
}, {
    title: string;
    left?: string | number | undefined;
    right?: string | number | undefined;
    top?: string | number | undefined;
    bottom?: string | number | undefined;
    bg?: string | number | undefined;
    disabled?: boolean | undefined;
    className?: string | undefined;
    id?: string | undefined;
    parent?: any;
    variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
    size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
    hidden?: boolean | undefined;
    focusable?: boolean | undefined;
    scrollable?: boolean | undefined;
    padding?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    margin?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    fg?: string | number | undefined;
    border?: "line" | "bg" | "none" | {
        type: "line" | "bg";
        fg?: string | number | undefined;
    } | undefined;
    borderColor?: string | number | undefined;
    style?: {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    } | undefined;
    animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
    theme?: any;
    onClick?: ((...args: unknown[]) => void) | undefined;
    onFocus?: ((...args: unknown[]) => void) | undefined;
    onBlur?: ((...args: unknown[]) => void) | undefined;
    onKeypress?: ((args_0: {
        key: string;
        sequence: string;
        shift?: boolean | undefined;
        ctrl?: boolean | undefined;
        alt?: boolean | undefined;
    }, ...args: unknown[]) => void) | undefined;
    onMouse?: ((args_0: {
        button: string;
        action: string;
        x: number;
        y: number;
    }, ...args: unknown[]) => void) | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    show?: boolean | undefined;
    label?: string | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
    description?: string | undefined;
    keyboardShortcut?: string | undefined;
    content?: string | undefined;
    closable?: boolean | undefined;
    maskClosable?: boolean | undefined;
    keyboard?: boolean | undefined;
    centered?: boolean | undefined;
    onClose?: ((...args: unknown[]) => void) | undefined;
    onConfirm?: ((...args: unknown[]) => void) | undefined;
    onCancel?: ((...args: unknown[]) => void) | undefined;
}>;
/**
 * Form field schema
 */
export declare const FormFieldSchema: z.ZodObject<{
    name: z.ZodString;
    label: z.ZodOptional<z.ZodString>;
    type: z.ZodEnum<["text", "number", "email", "password", "textarea", "select", "checkbox", "radio"]>;
    required: z.ZodDefault<z.ZodBoolean>;
    placeholder: z.ZodOptional<z.ZodString>;
    defaultValue: z.ZodOptional<z.ZodAny>;
    options: z.ZodOptional<z.ZodArray<z.ZodObject<{
        label: z.ZodString;
        value: z.ZodAny;
    }, "strict", z.ZodTypeAny, {
        label: string;
        value?: any;
    }, {
        label: string;
        value?: any;
    }>, "many">>;
    validate: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodAny], z.ZodUnknown>, z.ZodObject<{
        isValid: z.ZodBoolean;
        errors: z.ZodArray<z.ZodString, "many">;
    }, "strict", z.ZodTypeAny, {
        isValid: boolean;
        errors: string[];
    }, {
        isValid: boolean;
        errors: string[];
    }>>>;
}, "strict", z.ZodTypeAny, {
    type: "number" | "text" | "textarea" | "checkbox" | "email" | "password" | "select" | "radio";
    name: string;
    required: boolean;
    defaultValue?: any;
    placeholder?: string | undefined;
    validate?: ((args_0: any, ...args: unknown[]) => {
        isValid: boolean;
        errors: string[];
    }) | undefined;
    label?: string | undefined;
    options?: {
        label: string;
        value?: any;
    }[] | undefined;
}, {
    type: "number" | "text" | "textarea" | "checkbox" | "email" | "password" | "select" | "radio";
    name: string;
    defaultValue?: any;
    placeholder?: string | undefined;
    validate?: ((args_0: any, ...args: unknown[]) => {
        isValid: boolean;
        errors: string[];
    }) | undefined;
    label?: string | undefined;
    options?: {
        label: string;
        value?: any;
    }[] | undefined;
    required?: boolean | undefined;
}>;
/**
 * Form component props schema
 */
export declare const FormPropsSchema: z.ZodObject<{
    bg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    border: z.ZodOptional<z.ZodUnion<[z.ZodEnum<["line", "bg", "none"]>, z.ZodObject<{
        type: z.ZodEnum<["line", "bg"]>;
        fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    }, "strict", z.ZodTypeAny, {
        type: "line" | "bg";
        fg?: string | number | undefined;
    }, {
        type: "line" | "bg";
        fg?: string | number | undefined;
    }>]>>;
    borderColor: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    borderStyle: z.ZodOptional<z.ZodEnum<["line", "double", "round", "bold", "classic", "none"]>>;
    style: z.ZodOptional<z.ZodObject<{
        bold: z.ZodOptional<z.ZodBoolean>;
        underline: z.ZodOptional<z.ZodBoolean>;
        blink: z.ZodOptional<z.ZodBoolean>;
        inverse: z.ZodOptional<z.ZodBoolean>;
        invisible: z.ZodOptional<z.ZodBoolean>;
    }, "strict", z.ZodTypeAny, {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    }, {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    }>>;
    animation: z.ZodOptional<z.ZodEnum<["none", "fade", "slide", "bounce", "pulse", "spin"]>>;
} & {
    parent: z.ZodOptional<z.ZodAny>;
    className: z.ZodOptional<z.ZodString>;
    id: z.ZodOptional<z.ZodString>;
    padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
        top: z.ZodOptional<z.ZodNumber>;
        right: z.ZodOptional<z.ZodNumber>;
        bottom: z.ZodOptional<z.ZodNumber>;
        left: z.ZodOptional<z.ZodNumber>;
    }, "strict", z.ZodTypeAny, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }>]>>;
    margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
        top: z.ZodOptional<z.ZodNumber>;
        right: z.ZodOptional<z.ZodNumber>;
        bottom: z.ZodOptional<z.ZodNumber>;
        left: z.ZodOptional<z.ZodNumber>;
    }, "strict", z.ZodTypeAny, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }>]>>;
    variant: z.ZodOptional<z.ZodEnum<["default", "primary", "secondary", "destructive", "outline", "ghost", "link", "success", "warning", "error", "info"]>>;
    size: z.ZodOptional<z.ZodEnum<["xs", "sm", "md", "lg", "xl"]>>;
    disabled: z.ZodOptional<z.ZodBoolean>;
    hidden: z.ZodOptional<z.ZodBoolean>;
    focusable: z.ZodDefault<z.ZodBoolean>;
    scrollable: z.ZodDefault<z.ZodBoolean>;
    theme: z.ZodOptional<z.ZodAny>;
    responsive: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    keys: z.ZodOptional<z.ZodBoolean>;
    mouse: z.ZodOptional<z.ZodBoolean>;
    blessedProps: z.ZodOptional<z.ZodObject<{
        style: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    }, "strict", z.ZodTypeAny, {
        style?: Record<string, any> | undefined;
    }, {
        style?: Record<string, any> | undefined;
    }>>;
} & {
    top: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    left: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    right: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    bottom: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    width: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    height: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
} & {
    fields: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        label: z.ZodOptional<z.ZodString>;
        type: z.ZodEnum<["text", "number", "email", "password", "textarea", "select", "checkbox", "radio"]>;
        required: z.ZodDefault<z.ZodBoolean>;
        placeholder: z.ZodOptional<z.ZodString>;
        defaultValue: z.ZodOptional<z.ZodAny>;
        options: z.ZodOptional<z.ZodArray<z.ZodObject<{
            label: z.ZodString;
            value: z.ZodAny;
        }, "strict", z.ZodTypeAny, {
            label: string;
            value?: any;
        }, {
            label: string;
            value?: any;
        }>, "many">>;
        validate: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodAny], z.ZodUnknown>, z.ZodObject<{
            isValid: z.ZodBoolean;
            errors: z.ZodArray<z.ZodString, "many">;
        }, "strict", z.ZodTypeAny, {
            isValid: boolean;
            errors: string[];
        }, {
            isValid: boolean;
            errors: string[];
        }>>>;
    }, "strict", z.ZodTypeAny, {
        type: "number" | "text" | "textarea" | "checkbox" | "email" | "password" | "select" | "radio";
        name: string;
        required: boolean;
        defaultValue?: any;
        placeholder?: string | undefined;
        validate?: ((args_0: any, ...args: unknown[]) => {
            isValid: boolean;
            errors: string[];
        }) | undefined;
        label?: string | undefined;
        options?: {
            label: string;
            value?: any;
        }[] | undefined;
    }, {
        type: "number" | "text" | "textarea" | "checkbox" | "email" | "password" | "select" | "radio";
        name: string;
        defaultValue?: any;
        placeholder?: string | undefined;
        validate?: ((args_0: any, ...args: unknown[]) => {
            isValid: boolean;
            errors: string[];
        }) | undefined;
        label?: string | undefined;
        options?: {
            label: string;
            value?: any;
        }[] | undefined;
        required?: boolean | undefined;
    }>, "many">;
    layout: z.ZodDefault<z.ZodEnum<["vertical", "horizontal", "inline"]>>;
    submitText: z.ZodDefault<z.ZodString>;
    cancelText: z.ZodDefault<z.ZodString>;
    showCancel: z.ZodDefault<z.ZodBoolean>;
    onSubmit: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodRecord<z.ZodString, z.ZodAny>], z.ZodUnknown>, z.ZodVoid>>;
    onCancel: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    onFieldChange: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
        name: z.ZodString;
        value: z.ZodAny;
    }, "strip", z.ZodTypeAny, {
        name: string;
        value?: any;
    }, {
        name: string;
        value?: any;
    }>], z.ZodUnknown>, z.ZodVoid>>;
} & {
    onClick: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    onFocus: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    onBlur: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    onKeypress: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
        key: z.ZodString;
        sequence: z.ZodString;
        ctrl: z.ZodOptional<z.ZodBoolean>;
        shift: z.ZodOptional<z.ZodBoolean>;
        alt: z.ZodOptional<z.ZodBoolean>;
    }, "strict", z.ZodTypeAny, {
        key: string;
        sequence: string;
        shift?: boolean | undefined;
        ctrl?: boolean | undefined;
        alt?: boolean | undefined;
    }, {
        key: string;
        sequence: string;
        shift?: boolean | undefined;
        ctrl?: boolean | undefined;
        alt?: boolean | undefined;
    }>], z.ZodUnknown>, z.ZodVoid>>;
    onMouse: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
        button: z.ZodString;
        action: z.ZodString;
        x: z.ZodNumber;
        y: z.ZodNumber;
    }, "strict", z.ZodTypeAny, {
        button: string;
        action: string;
        x: number;
        y: number;
    }, {
        button: string;
        action: string;
        x: number;
        y: number;
    }>], z.ZodUnknown>, z.ZodVoid>>;
} & {
    role: z.ZodOptional<z.ZodEnum<["button", "textbox", "checkbox", "radio", "listbox", "option", "menu", "menuitem", "dialog", "alert", "status", "progressbar", "slider"]>>;
    label: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    keyboardShortcut: z.ZodOptional<z.ZodString>;
}, "strict", z.ZodTypeAny, {
    layout: "horizontal" | "vertical" | "inline";
    focusable: boolean;
    scrollable: boolean;
    fields: {
        type: "number" | "text" | "textarea" | "checkbox" | "email" | "password" | "select" | "radio";
        name: string;
        required: boolean;
        defaultValue?: any;
        placeholder?: string | undefined;
        validate?: ((args_0: any, ...args: unknown[]) => {
            isValid: boolean;
            errors: string[];
        }) | undefined;
        label?: string | undefined;
        options?: {
            label: string;
            value?: any;
        }[] | undefined;
    }[];
    submitText: string;
    cancelText: string;
    showCancel: boolean;
    left?: string | number | undefined;
    right?: string | number | undefined;
    top?: string | number | undefined;
    bottom?: string | number | undefined;
    bg?: string | number | undefined;
    disabled?: boolean | undefined;
    className?: string | undefined;
    id?: string | undefined;
    parent?: any;
    variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
    size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
    hidden?: boolean | undefined;
    padding?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    margin?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    fg?: string | number | undefined;
    border?: "line" | "bg" | "none" | {
        type: "line" | "bg";
        fg?: string | number | undefined;
    } | undefined;
    borderColor?: string | number | undefined;
    style?: {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    } | undefined;
    animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
    theme?: any;
    onClick?: ((...args: unknown[]) => void) | undefined;
    onFocus?: ((...args: unknown[]) => void) | undefined;
    onBlur?: ((...args: unknown[]) => void) | undefined;
    onKeypress?: ((args_0: {
        key: string;
        sequence: string;
        shift?: boolean | undefined;
        ctrl?: boolean | undefined;
        alt?: boolean | undefined;
    }, ...args: unknown[]) => void) | undefined;
    onMouse?: ((args_0: {
        button: string;
        action: string;
        x: number;
        y: number;
    }, ...args: unknown[]) => void) | undefined;
    onSubmit?: ((args_0: Record<string, any>, ...args: unknown[]) => void) | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    label?: string | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
    description?: string | undefined;
    keyboardShortcut?: string | undefined;
    onCancel?: ((...args: unknown[]) => void) | undefined;
    onFieldChange?: ((args_0: {
        name: string;
        value?: any;
    }, ...args: unknown[]) => void) | undefined;
}, {
    fields: {
        type: "number" | "text" | "textarea" | "checkbox" | "email" | "password" | "select" | "radio";
        name: string;
        defaultValue?: any;
        placeholder?: string | undefined;
        validate?: ((args_0: any, ...args: unknown[]) => {
            isValid: boolean;
            errors: string[];
        }) | undefined;
        label?: string | undefined;
        options?: {
            label: string;
            value?: any;
        }[] | undefined;
        required?: boolean | undefined;
    }[];
    layout?: "horizontal" | "vertical" | "inline" | undefined;
    left?: string | number | undefined;
    right?: string | number | undefined;
    top?: string | number | undefined;
    bottom?: string | number | undefined;
    bg?: string | number | undefined;
    disabled?: boolean | undefined;
    className?: string | undefined;
    id?: string | undefined;
    parent?: any;
    variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
    size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
    hidden?: boolean | undefined;
    focusable?: boolean | undefined;
    scrollable?: boolean | undefined;
    padding?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    margin?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    fg?: string | number | undefined;
    border?: "line" | "bg" | "none" | {
        type: "line" | "bg";
        fg?: string | number | undefined;
    } | undefined;
    borderColor?: string | number | undefined;
    style?: {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    } | undefined;
    animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
    theme?: any;
    onClick?: ((...args: unknown[]) => void) | undefined;
    onFocus?: ((...args: unknown[]) => void) | undefined;
    onBlur?: ((...args: unknown[]) => void) | undefined;
    onKeypress?: ((args_0: {
        key: string;
        sequence: string;
        shift?: boolean | undefined;
        ctrl?: boolean | undefined;
        alt?: boolean | undefined;
    }, ...args: unknown[]) => void) | undefined;
    onMouse?: ((args_0: {
        button: string;
        action: string;
        x: number;
        y: number;
    }, ...args: unknown[]) => void) | undefined;
    onSubmit?: ((args_0: Record<string, any>, ...args: unknown[]) => void) | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    label?: string | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
    description?: string | undefined;
    keyboardShortcut?: string | undefined;
    onCancel?: ((...args: unknown[]) => void) | undefined;
    submitText?: string | undefined;
    cancelText?: string | undefined;
    showCancel?: boolean | undefined;
    onFieldChange?: ((args_0: {
        name: string;
        value?: any;
    }, ...args: unknown[]) => void) | undefined;
}>;
/**
 * List component props schema
 */
export declare const ListPropsSchema: z.ZodObject<{
    bg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    border: z.ZodOptional<z.ZodUnion<[z.ZodEnum<["line", "bg", "none"]>, z.ZodObject<{
        type: z.ZodEnum<["line", "bg"]>;
        fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    }, "strict", z.ZodTypeAny, {
        type: "line" | "bg";
        fg?: string | number | undefined;
    }, {
        type: "line" | "bg";
        fg?: string | number | undefined;
    }>]>>;
    borderColor: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    borderStyle: z.ZodOptional<z.ZodEnum<["line", "double", "round", "bold", "classic", "none"]>>;
    style: z.ZodOptional<z.ZodObject<{
        bold: z.ZodOptional<z.ZodBoolean>;
        underline: z.ZodOptional<z.ZodBoolean>;
        blink: z.ZodOptional<z.ZodBoolean>;
        inverse: z.ZodOptional<z.ZodBoolean>;
        invisible: z.ZodOptional<z.ZodBoolean>;
    }, "strict", z.ZodTypeAny, {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    }, {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    }>>;
    animation: z.ZodOptional<z.ZodEnum<["none", "fade", "slide", "bounce", "pulse", "spin"]>>;
} & {
    parent: z.ZodOptional<z.ZodAny>;
    className: z.ZodOptional<z.ZodString>;
    id: z.ZodOptional<z.ZodString>;
    padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
        top: z.ZodOptional<z.ZodNumber>;
        right: z.ZodOptional<z.ZodNumber>;
        bottom: z.ZodOptional<z.ZodNumber>;
        left: z.ZodOptional<z.ZodNumber>;
    }, "strict", z.ZodTypeAny, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }>]>>;
    margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
        top: z.ZodOptional<z.ZodNumber>;
        right: z.ZodOptional<z.ZodNumber>;
        bottom: z.ZodOptional<z.ZodNumber>;
        left: z.ZodOptional<z.ZodNumber>;
    }, "strict", z.ZodTypeAny, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }>]>>;
    variant: z.ZodOptional<z.ZodEnum<["default", "primary", "secondary", "destructive", "outline", "ghost", "link", "success", "warning", "error", "info"]>>;
    size: z.ZodOptional<z.ZodEnum<["xs", "sm", "md", "lg", "xl"]>>;
    disabled: z.ZodOptional<z.ZodBoolean>;
    hidden: z.ZodOptional<z.ZodBoolean>;
    focusable: z.ZodDefault<z.ZodBoolean>;
    scrollable: z.ZodDefault<z.ZodBoolean>;
    theme: z.ZodOptional<z.ZodAny>;
    responsive: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    keys: z.ZodOptional<z.ZodBoolean>;
    mouse: z.ZodOptional<z.ZodBoolean>;
    blessedProps: z.ZodOptional<z.ZodObject<{
        style: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    }, "strict", z.ZodTypeAny, {
        style?: Record<string, any> | undefined;
    }, {
        style?: Record<string, any> | undefined;
    }>>;
} & {
    top: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    left: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    right: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    bottom: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    width: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    height: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
} & {
    items: z.ZodDefault<z.ZodArray<z.ZodAny, "many">>;
    selectedIndex: z.ZodOptional<z.ZodNumber>;
    multiSelect: z.ZodDefault<z.ZodBoolean>;
    selectedIndices: z.ZodDefault<z.ZodArray<z.ZodNumber, "many">>;
    search: z.ZodDefault<z.ZodBoolean>;
    searchPlaceholder: z.ZodDefault<z.ZodString>;
    emptyText: z.ZodDefault<z.ZodString>;
    renderItem: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodAny, z.ZodNumber, z.ZodBoolean], z.ZodUnknown>, z.ZodString>>;
    onSelect: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
        item: z.ZodAny;
        index: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        index: number;
        item?: any;
    }, {
        index: number;
        item?: any;
    }>], z.ZodUnknown>, z.ZodVoid>>;
    onSelectionChange: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
        items: z.ZodArray<z.ZodAny, "many">;
        indices: z.ZodArray<z.ZodNumber, "many">;
    }, "strip", z.ZodTypeAny, {
        items: any[];
        indices: number[];
    }, {
        items: any[];
        indices: number[];
    }>], z.ZodUnknown>, z.ZodVoid>>;
} & {
    onClick: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    onFocus: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    onBlur: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    onKeypress: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
        key: z.ZodString;
        sequence: z.ZodString;
        ctrl: z.ZodOptional<z.ZodBoolean>;
        shift: z.ZodOptional<z.ZodBoolean>;
        alt: z.ZodOptional<z.ZodBoolean>;
    }, "strict", z.ZodTypeAny, {
        key: string;
        sequence: string;
        shift?: boolean | undefined;
        ctrl?: boolean | undefined;
        alt?: boolean | undefined;
    }, {
        key: string;
        sequence: string;
        shift?: boolean | undefined;
        ctrl?: boolean | undefined;
        alt?: boolean | undefined;
    }>], z.ZodUnknown>, z.ZodVoid>>;
    onMouse: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
        button: z.ZodString;
        action: z.ZodString;
        x: z.ZodNumber;
        y: z.ZodNumber;
    }, "strict", z.ZodTypeAny, {
        button: string;
        action: string;
        x: number;
        y: number;
    }, {
        button: string;
        action: string;
        x: number;
        y: number;
    }>], z.ZodUnknown>, z.ZodVoid>>;
} & {
    role: z.ZodOptional<z.ZodEnum<["button", "textbox", "checkbox", "radio", "listbox", "option", "menu", "menuitem", "dialog", "alert", "status", "progressbar", "slider"]>>;
    label: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    keyboardShortcut: z.ZodOptional<z.ZodString>;
}, "strict", z.ZodTypeAny, {
    focusable: boolean;
    scrollable: boolean;
    items: any[];
    multiSelect: boolean;
    selectedIndices: number[];
    search: boolean;
    searchPlaceholder: string;
    emptyText: string;
    left?: string | number | undefined;
    right?: string | number | undefined;
    top?: string | number | undefined;
    bottom?: string | number | undefined;
    bg?: string | number | undefined;
    disabled?: boolean | undefined;
    className?: string | undefined;
    id?: string | undefined;
    parent?: any;
    variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
    size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
    hidden?: boolean | undefined;
    padding?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    margin?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    fg?: string | number | undefined;
    border?: "line" | "bg" | "none" | {
        type: "line" | "bg";
        fg?: string | number | undefined;
    } | undefined;
    borderColor?: string | number | undefined;
    style?: {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    } | undefined;
    animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
    theme?: any;
    onClick?: ((...args: unknown[]) => void) | undefined;
    onFocus?: ((...args: unknown[]) => void) | undefined;
    onBlur?: ((...args: unknown[]) => void) | undefined;
    onKeypress?: ((args_0: {
        key: string;
        sequence: string;
        shift?: boolean | undefined;
        ctrl?: boolean | undefined;
        alt?: boolean | undefined;
    }, ...args: unknown[]) => void) | undefined;
    onMouse?: ((args_0: {
        button: string;
        action: string;
        x: number;
        y: number;
    }, ...args: unknown[]) => void) | undefined;
    selectedIndex?: number | undefined;
    renderItem?: ((args_0: any, args_1: number, args_2: boolean, ...args: unknown[]) => string) | undefined;
    onSelect?: ((args_0: {
        index: number;
        item?: any;
    }, ...args: unknown[]) => void) | undefined;
    onSelectionChange?: ((args_0: {
        items: any[];
        indices: number[];
    }, ...args: unknown[]) => void) | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    label?: string | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
    description?: string | undefined;
    keyboardShortcut?: string | undefined;
}, {
    left?: string | number | undefined;
    right?: string | number | undefined;
    top?: string | number | undefined;
    bottom?: string | number | undefined;
    bg?: string | number | undefined;
    disabled?: boolean | undefined;
    className?: string | undefined;
    id?: string | undefined;
    parent?: any;
    variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
    size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
    hidden?: boolean | undefined;
    focusable?: boolean | undefined;
    scrollable?: boolean | undefined;
    padding?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    margin?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    fg?: string | number | undefined;
    border?: "line" | "bg" | "none" | {
        type: "line" | "bg";
        fg?: string | number | undefined;
    } | undefined;
    borderColor?: string | number | undefined;
    style?: {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    } | undefined;
    animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
    theme?: any;
    onClick?: ((...args: unknown[]) => void) | undefined;
    onFocus?: ((...args: unknown[]) => void) | undefined;
    onBlur?: ((...args: unknown[]) => void) | undefined;
    onKeypress?: ((args_0: {
        key: string;
        sequence: string;
        shift?: boolean | undefined;
        ctrl?: boolean | undefined;
        alt?: boolean | undefined;
    }, ...args: unknown[]) => void) | undefined;
    onMouse?: ((args_0: {
        button: string;
        action: string;
        x: number;
        y: number;
    }, ...args: unknown[]) => void) | undefined;
    items?: any[] | undefined;
    selectedIndex?: number | undefined;
    multiSelect?: boolean | undefined;
    selectedIndices?: number[] | undefined;
    renderItem?: ((args_0: any, args_1: number, args_2: boolean, ...args: unknown[]) => string) | undefined;
    onSelect?: ((args_0: {
        index: number;
        item?: any;
    }, ...args: unknown[]) => void) | undefined;
    onSelectionChange?: ((args_0: {
        items: any[];
        indices: number[];
    }, ...args: unknown[]) => void) | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    label?: string | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
    description?: string | undefined;
    keyboardShortcut?: string | undefined;
    search?: boolean | undefined;
    searchPlaceholder?: string | undefined;
    emptyText?: string | undefined;
}>;
/**
 * Stepper step schema
 */
export declare const StepSchema: z.ZodObject<{
    label: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    icon: z.ZodOptional<z.ZodString>;
    completed: z.ZodDefault<z.ZodBoolean>;
}, "strict", z.ZodTypeAny, {
    label: string;
    completed: boolean;
    description?: string | undefined;
    icon?: string | undefined;
}, {
    label: string;
    description?: string | undefined;
    icon?: string | undefined;
    completed?: boolean | undefined;
}>;
/**
 * Stepper component props schema
 */
export declare const StepperPropsSchema: z.ZodObject<{
    bg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    border: z.ZodOptional<z.ZodUnion<[z.ZodEnum<["line", "bg", "none"]>, z.ZodObject<{
        type: z.ZodEnum<["line", "bg"]>;
        fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    }, "strict", z.ZodTypeAny, {
        type: "line" | "bg";
        fg?: string | number | undefined;
    }, {
        type: "line" | "bg";
        fg?: string | number | undefined;
    }>]>>;
    borderColor: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    borderStyle: z.ZodOptional<z.ZodEnum<["line", "double", "round", "bold", "classic", "none"]>>;
    style: z.ZodOptional<z.ZodObject<{
        bold: z.ZodOptional<z.ZodBoolean>;
        underline: z.ZodOptional<z.ZodBoolean>;
        blink: z.ZodOptional<z.ZodBoolean>;
        inverse: z.ZodOptional<z.ZodBoolean>;
        invisible: z.ZodOptional<z.ZodBoolean>;
    }, "strict", z.ZodTypeAny, {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    }, {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    }>>;
    animation: z.ZodOptional<z.ZodEnum<["none", "fade", "slide", "bounce", "pulse", "spin"]>>;
} & {
    parent: z.ZodOptional<z.ZodAny>;
    className: z.ZodOptional<z.ZodString>;
    id: z.ZodOptional<z.ZodString>;
    padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
        top: z.ZodOptional<z.ZodNumber>;
        right: z.ZodOptional<z.ZodNumber>;
        bottom: z.ZodOptional<z.ZodNumber>;
        left: z.ZodOptional<z.ZodNumber>;
    }, "strict", z.ZodTypeAny, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }>]>>;
    margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
        top: z.ZodOptional<z.ZodNumber>;
        right: z.ZodOptional<z.ZodNumber>;
        bottom: z.ZodOptional<z.ZodNumber>;
        left: z.ZodOptional<z.ZodNumber>;
    }, "strict", z.ZodTypeAny, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }, {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    }>]>>;
    variant: z.ZodOptional<z.ZodEnum<["default", "primary", "secondary", "destructive", "outline", "ghost", "link", "success", "warning", "error", "info"]>>;
    size: z.ZodOptional<z.ZodEnum<["xs", "sm", "md", "lg", "xl"]>>;
    disabled: z.ZodOptional<z.ZodBoolean>;
    hidden: z.ZodOptional<z.ZodBoolean>;
    focusable: z.ZodDefault<z.ZodBoolean>;
    scrollable: z.ZodDefault<z.ZodBoolean>;
    theme: z.ZodOptional<z.ZodAny>;
    responsive: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    keys: z.ZodOptional<z.ZodBoolean>;
    mouse: z.ZodOptional<z.ZodBoolean>;
    blessedProps: z.ZodOptional<z.ZodObject<{
        style: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    }, "strict", z.ZodTypeAny, {
        style?: Record<string, any> | undefined;
    }, {
        style?: Record<string, any> | undefined;
    }>>;
} & {
    top: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    left: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    right: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    bottom: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    width: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    height: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
} & {
    steps: z.ZodArray<z.ZodObject<{
        label: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        icon: z.ZodOptional<z.ZodString>;
        completed: z.ZodDefault<z.ZodBoolean>;
    }, "strict", z.ZodTypeAny, {
        label: string;
        completed: boolean;
        description?: string | undefined;
        icon?: string | undefined;
    }, {
        label: string;
        description?: string | undefined;
        icon?: string | undefined;
        completed?: boolean | undefined;
    }>, "many">;
    activeIndex: z.ZodDefault<z.ZodNumber>;
    orientation: z.ZodDefault<z.ZodEnum<["horizontal", "vertical"]>>;
    showDescriptions: z.ZodDefault<z.ZodBoolean>;
    clickable: z.ZodDefault<z.ZodBoolean>;
    onStepClick: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodNumber], z.ZodUnknown>, z.ZodVoid>>;
} & {
    onClick: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    onFocus: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    onBlur: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    onKeypress: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
        key: z.ZodString;
        sequence: z.ZodString;
        ctrl: z.ZodOptional<z.ZodBoolean>;
        shift: z.ZodOptional<z.ZodBoolean>;
        alt: z.ZodOptional<z.ZodBoolean>;
    }, "strict", z.ZodTypeAny, {
        key: string;
        sequence: string;
        shift?: boolean | undefined;
        ctrl?: boolean | undefined;
        alt?: boolean | undefined;
    }, {
        key: string;
        sequence: string;
        shift?: boolean | undefined;
        ctrl?: boolean | undefined;
        alt?: boolean | undefined;
    }>], z.ZodUnknown>, z.ZodVoid>>;
    onMouse: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
        button: z.ZodString;
        action: z.ZodString;
        x: z.ZodNumber;
        y: z.ZodNumber;
    }, "strict", z.ZodTypeAny, {
        button: string;
        action: string;
        x: number;
        y: number;
    }, {
        button: string;
        action: string;
        x: number;
        y: number;
    }>], z.ZodUnknown>, z.ZodVoid>>;
} & {
    role: z.ZodOptional<z.ZodEnum<["button", "textbox", "checkbox", "radio", "listbox", "option", "menu", "menuitem", "dialog", "alert", "status", "progressbar", "slider"]>>;
    label: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    keyboardShortcut: z.ZodOptional<z.ZodString>;
}, "strict", z.ZodTypeAny, {
    focusable: boolean;
    scrollable: boolean;
    orientation: "horizontal" | "vertical";
    steps: {
        label: string;
        completed: boolean;
        description?: string | undefined;
        icon?: string | undefined;
    }[];
    activeIndex: number;
    showDescriptions: boolean;
    clickable: boolean;
    left?: string | number | undefined;
    right?: string | number | undefined;
    top?: string | number | undefined;
    bottom?: string | number | undefined;
    bg?: string | number | undefined;
    disabled?: boolean | undefined;
    className?: string | undefined;
    id?: string | undefined;
    parent?: any;
    variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
    size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
    hidden?: boolean | undefined;
    padding?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    margin?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    fg?: string | number | undefined;
    border?: "line" | "bg" | "none" | {
        type: "line" | "bg";
        fg?: string | number | undefined;
    } | undefined;
    borderColor?: string | number | undefined;
    style?: {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    } | undefined;
    animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
    theme?: any;
    onClick?: ((...args: unknown[]) => void) | undefined;
    onFocus?: ((...args: unknown[]) => void) | undefined;
    onBlur?: ((...args: unknown[]) => void) | undefined;
    onKeypress?: ((args_0: {
        key: string;
        sequence: string;
        shift?: boolean | undefined;
        ctrl?: boolean | undefined;
        alt?: boolean | undefined;
    }, ...args: unknown[]) => void) | undefined;
    onMouse?: ((args_0: {
        button: string;
        action: string;
        x: number;
        y: number;
    }, ...args: unknown[]) => void) | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    label?: string | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
    description?: string | undefined;
    keyboardShortcut?: string | undefined;
    onStepClick?: ((args_0: number, ...args: unknown[]) => void) | undefined;
}, {
    steps: {
        label: string;
        description?: string | undefined;
        icon?: string | undefined;
        completed?: boolean | undefined;
    }[];
    left?: string | number | undefined;
    right?: string | number | undefined;
    top?: string | number | undefined;
    bottom?: string | number | undefined;
    bg?: string | number | undefined;
    disabled?: boolean | undefined;
    className?: string | undefined;
    id?: string | undefined;
    parent?: any;
    variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
    size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
    hidden?: boolean | undefined;
    focusable?: boolean | undefined;
    scrollable?: boolean | undefined;
    padding?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    margin?: number | [number, number] | [number, number, number, number] | {
        left?: number | undefined;
        right?: number | undefined;
        top?: number | undefined;
        bottom?: number | undefined;
    } | undefined;
    fg?: string | number | undefined;
    border?: "line" | "bg" | "none" | {
        type: "line" | "bg";
        fg?: string | number | undefined;
    } | undefined;
    borderColor?: string | number | undefined;
    style?: {
        bold?: boolean | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        inverse?: boolean | undefined;
        invisible?: boolean | undefined;
    } | undefined;
    animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
    theme?: any;
    onClick?: ((...args: unknown[]) => void) | undefined;
    onFocus?: ((...args: unknown[]) => void) | undefined;
    onBlur?: ((...args: unknown[]) => void) | undefined;
    onKeypress?: ((args_0: {
        key: string;
        sequence: string;
        shift?: boolean | undefined;
        ctrl?: boolean | undefined;
        alt?: boolean | undefined;
    }, ...args: unknown[]) => void) | undefined;
    onMouse?: ((args_0: {
        button: string;
        action: string;
        x: number;
        y: number;
    }, ...args: unknown[]) => void) | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    label?: string | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
    description?: string | undefined;
    keyboardShortcut?: string | undefined;
    orientation?: "horizontal" | "vertical" | undefined;
    activeIndex?: number | undefined;
    showDescriptions?: boolean | undefined;
    clickable?: boolean | undefined;
    onStepClick?: ((args_0: number, ...args: unknown[]) => void) | undefined;
}>;
/**
 * Complete registry of all component schemas
 */
export declare const BaseSchemas: {
    readonly base: z.ZodObject<{
        bg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        border: z.ZodOptional<z.ZodUnion<[z.ZodEnum<["line", "bg", "none"]>, z.ZodObject<{
            type: z.ZodEnum<["line", "bg"]>;
            fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        }, "strict", z.ZodTypeAny, {
            type: "line" | "bg";
            fg?: string | number | undefined;
        }, {
            type: "line" | "bg";
            fg?: string | number | undefined;
        }>]>>;
        borderColor: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        borderStyle: z.ZodOptional<z.ZodEnum<["line", "double", "round", "bold", "classic", "none"]>>;
        style: z.ZodOptional<z.ZodObject<{
            bold: z.ZodOptional<z.ZodBoolean>;
            underline: z.ZodOptional<z.ZodBoolean>;
            blink: z.ZodOptional<z.ZodBoolean>;
            inverse: z.ZodOptional<z.ZodBoolean>;
            invisible: z.ZodOptional<z.ZodBoolean>;
        }, "strict", z.ZodTypeAny, {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        }, {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        }>>;
        animation: z.ZodOptional<z.ZodEnum<["none", "fade", "slide", "bounce", "pulse", "spin"]>>;
    } & {
        parent: z.ZodOptional<z.ZodAny>;
        className: z.ZodOptional<z.ZodString>;
        id: z.ZodOptional<z.ZodString>;
        padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
            top: z.ZodOptional<z.ZodNumber>;
            right: z.ZodOptional<z.ZodNumber>;
            bottom: z.ZodOptional<z.ZodNumber>;
            left: z.ZodOptional<z.ZodNumber>;
        }, "strict", z.ZodTypeAny, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }>]>>;
        margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
            top: z.ZodOptional<z.ZodNumber>;
            right: z.ZodOptional<z.ZodNumber>;
            bottom: z.ZodOptional<z.ZodNumber>;
            left: z.ZodOptional<z.ZodNumber>;
        }, "strict", z.ZodTypeAny, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }>]>>;
        variant: z.ZodOptional<z.ZodEnum<["default", "primary", "secondary", "destructive", "outline", "ghost", "link", "success", "warning", "error", "info"]>>;
        size: z.ZodOptional<z.ZodEnum<["xs", "sm", "md", "lg", "xl"]>>;
        disabled: z.ZodOptional<z.ZodBoolean>;
        hidden: z.ZodOptional<z.ZodBoolean>;
        focusable: z.ZodDefault<z.ZodBoolean>;
        scrollable: z.ZodDefault<z.ZodBoolean>;
        theme: z.ZodOptional<z.ZodAny>;
        responsive: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        keys: z.ZodOptional<z.ZodBoolean>;
        mouse: z.ZodOptional<z.ZodBoolean>;
        blessedProps: z.ZodOptional<z.ZodObject<{
            style: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        }, "strict", z.ZodTypeAny, {
            style?: Record<string, any> | undefined;
        }, {
            style?: Record<string, any> | undefined;
        }>>;
    } & {
        top: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        left: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        right: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        bottom: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        width: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        height: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    }, "strict", z.ZodTypeAny, {
        focusable: boolean;
        scrollable: boolean;
        left?: string | number | undefined;
        right?: string | number | undefined;
        top?: string | number | undefined;
        bottom?: string | number | undefined;
        bg?: string | number | undefined;
        disabled?: boolean | undefined;
        className?: string | undefined;
        id?: string | undefined;
        parent?: any;
        variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
        size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
        hidden?: boolean | undefined;
        padding?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        margin?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        fg?: string | number | undefined;
        border?: "line" | "bg" | "none" | {
            type: "line" | "bg";
            fg?: string | number | undefined;
        } | undefined;
        borderColor?: string | number | undefined;
        style?: {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        } | undefined;
        animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
        theme?: any;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
    }, {
        left?: string | number | undefined;
        right?: string | number | undefined;
        top?: string | number | undefined;
        bottom?: string | number | undefined;
        bg?: string | number | undefined;
        disabled?: boolean | undefined;
        className?: string | undefined;
        id?: string | undefined;
        parent?: any;
        variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
        size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
        hidden?: boolean | undefined;
        focusable?: boolean | undefined;
        scrollable?: boolean | undefined;
        padding?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        margin?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        fg?: string | number | undefined;
        border?: "line" | "bg" | "none" | {
            type: "line" | "bg";
            fg?: string | number | undefined;
        } | undefined;
        borderColor?: string | number | undefined;
        style?: {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        } | undefined;
        animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
        theme?: any;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
    }>;
    readonly button: z.ZodObject<{
        bg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        border: z.ZodOptional<z.ZodUnion<[z.ZodEnum<["line", "bg", "none"]>, z.ZodObject<{
            type: z.ZodEnum<["line", "bg"]>;
            fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        }, "strict", z.ZodTypeAny, {
            type: "line" | "bg";
            fg?: string | number | undefined;
        }, {
            type: "line" | "bg";
            fg?: string | number | undefined;
        }>]>>;
        borderColor: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        borderStyle: z.ZodOptional<z.ZodEnum<["line", "double", "round", "bold", "classic", "none"]>>;
        style: z.ZodOptional<z.ZodObject<{
            bold: z.ZodOptional<z.ZodBoolean>;
            underline: z.ZodOptional<z.ZodBoolean>;
            blink: z.ZodOptional<z.ZodBoolean>;
            inverse: z.ZodOptional<z.ZodBoolean>;
            invisible: z.ZodOptional<z.ZodBoolean>;
        }, "strict", z.ZodTypeAny, {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        }, {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        }>>;
        animation: z.ZodOptional<z.ZodEnum<["none", "fade", "slide", "bounce", "pulse", "spin"]>>;
        parent: z.ZodOptional<z.ZodAny>;
        className: z.ZodOptional<z.ZodString>;
        id: z.ZodOptional<z.ZodString>;
        padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
            top: z.ZodOptional<z.ZodNumber>;
            right: z.ZodOptional<z.ZodNumber>;
            bottom: z.ZodOptional<z.ZodNumber>;
            left: z.ZodOptional<z.ZodNumber>;
        }, "strict", z.ZodTypeAny, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }>]>>;
        margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
            top: z.ZodOptional<z.ZodNumber>;
            right: z.ZodOptional<z.ZodNumber>;
            bottom: z.ZodOptional<z.ZodNumber>;
            left: z.ZodOptional<z.ZodNumber>;
        }, "strict", z.ZodTypeAny, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }>]>>;
        variant: z.ZodOptional<z.ZodEnum<["default", "primary", "secondary", "destructive", "outline", "ghost", "link", "success", "warning", "error", "info"]>>;
        size: z.ZodOptional<z.ZodEnum<["xs", "sm", "md", "lg", "xl"]>>;
        disabled: z.ZodOptional<z.ZodBoolean>;
        hidden: z.ZodOptional<z.ZodBoolean>;
        focusable: z.ZodDefault<z.ZodBoolean>;
        scrollable: z.ZodDefault<z.ZodBoolean>;
        theme: z.ZodOptional<z.ZodAny>;
        responsive: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        keys: z.ZodOptional<z.ZodBoolean>;
        mouse: z.ZodOptional<z.ZodBoolean>;
        blessedProps: z.ZodOptional<z.ZodObject<{
            style: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        }, "strict", z.ZodTypeAny, {
            style?: Record<string, any> | undefined;
        }, {
            style?: Record<string, any> | undefined;
        }>>;
        top: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        left: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        right: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        bottom: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        width: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        height: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        text: z.ZodString;
        children: z.ZodOptional<z.ZodString>;
        type: z.ZodDefault<z.ZodEnum<["button", "submit", "reset"]>>;
        loading: z.ZodDefault<z.ZodBoolean>;
        loadingText: z.ZodOptional<z.ZodString>;
        leftIcon: z.ZodOptional<z.ZodString>;
        rightIcon: z.ZodOptional<z.ZodString>;
        onPress: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    } & {
        onClick: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
        onFocus: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
        onBlur: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
        onKeypress: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
            key: z.ZodString;
            sequence: z.ZodString;
            ctrl: z.ZodOptional<z.ZodBoolean>;
            shift: z.ZodOptional<z.ZodBoolean>;
            alt: z.ZodOptional<z.ZodBoolean>;
        }, "strict", z.ZodTypeAny, {
            key: string;
            sequence: string;
            shift?: boolean | undefined;
            ctrl?: boolean | undefined;
            alt?: boolean | undefined;
        }, {
            key: string;
            sequence: string;
            shift?: boolean | undefined;
            ctrl?: boolean | undefined;
            alt?: boolean | undefined;
        }>], z.ZodUnknown>, z.ZodVoid>>;
        onMouse: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
            button: z.ZodString;
            action: z.ZodString;
            x: z.ZodNumber;
            y: z.ZodNumber;
        }, "strict", z.ZodTypeAny, {
            button: string;
            action: string;
            x: number;
            y: number;
        }, {
            button: string;
            action: string;
            x: number;
            y: number;
        }>], z.ZodUnknown>, z.ZodVoid>>;
    } & {
        role: z.ZodOptional<z.ZodEnum<["button", "textbox", "checkbox", "radio", "listbox", "option", "menu", "menuitem", "dialog", "alert", "status", "progressbar", "slider"]>>;
        label: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        keyboardShortcut: z.ZodOptional<z.ZodString>;
    }, "strict", z.ZodTypeAny, {
        text: string;
        loading: boolean;
        focusable: boolean;
        scrollable: boolean;
        type: "button" | "submit" | "reset";
        left?: string | number | undefined;
        right?: string | number | undefined;
        top?: string | number | undefined;
        bottom?: string | number | undefined;
        bg?: string | number | undefined;
        disabled?: boolean | undefined;
        className?: string | undefined;
        id?: string | undefined;
        parent?: any;
        variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
        size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
        hidden?: boolean | undefined;
        padding?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        margin?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        fg?: string | number | undefined;
        border?: "line" | "bg" | "none" | {
            type: "line" | "bg";
            fg?: string | number | undefined;
        } | undefined;
        borderColor?: string | number | undefined;
        style?: {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        } | undefined;
        animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
        theme?: any;
        loadingText?: string | undefined;
        leftIcon?: string | undefined;
        rightIcon?: string | undefined;
        onClick?: ((...args: unknown[]) => void) | undefined;
        onFocus?: ((...args: unknown[]) => void) | undefined;
        onBlur?: ((...args: unknown[]) => void) | undefined;
        onKeypress?: ((args_0: {
            key: string;
            sequence: string;
            shift?: boolean | undefined;
            ctrl?: boolean | undefined;
            alt?: boolean | undefined;
        }, ...args: unknown[]) => void) | undefined;
        onMouse?: ((args_0: {
            button: string;
            action: string;
            x: number;
            y: number;
        }, ...args: unknown[]) => void) | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        label?: string | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
        description?: string | undefined;
        keyboardShortcut?: string | undefined;
        children?: string | undefined;
        onPress?: ((...args: unknown[]) => void) | undefined;
    }, {
        text: string;
        loading?: boolean | undefined;
        left?: string | number | undefined;
        right?: string | number | undefined;
        top?: string | number | undefined;
        bottom?: string | number | undefined;
        bg?: string | number | undefined;
        disabled?: boolean | undefined;
        className?: string | undefined;
        id?: string | undefined;
        parent?: any;
        variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
        size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
        hidden?: boolean | undefined;
        focusable?: boolean | undefined;
        scrollable?: boolean | undefined;
        padding?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        margin?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        fg?: string | number | undefined;
        border?: "line" | "bg" | "none" | {
            type: "line" | "bg";
            fg?: string | number | undefined;
        } | undefined;
        borderColor?: string | number | undefined;
        style?: {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        } | undefined;
        animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
        theme?: any;
        type?: "button" | "submit" | "reset" | undefined;
        loadingText?: string | undefined;
        leftIcon?: string | undefined;
        rightIcon?: string | undefined;
        onClick?: ((...args: unknown[]) => void) | undefined;
        onFocus?: ((...args: unknown[]) => void) | undefined;
        onBlur?: ((...args: unknown[]) => void) | undefined;
        onKeypress?: ((args_0: {
            key: string;
            sequence: string;
            shift?: boolean | undefined;
            ctrl?: boolean | undefined;
            alt?: boolean | undefined;
        }, ...args: unknown[]) => void) | undefined;
        onMouse?: ((args_0: {
            button: string;
            action: string;
            x: number;
            y: number;
        }, ...args: unknown[]) => void) | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        label?: string | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
        description?: string | undefined;
        keyboardShortcut?: string | undefined;
        children?: string | undefined;
        onPress?: ((...args: unknown[]) => void) | undefined;
    }>;
    readonly box: z.ZodObject<{
        bg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        border: z.ZodOptional<z.ZodUnion<[z.ZodEnum<["line", "bg", "none"]>, z.ZodObject<{
            type: z.ZodEnum<["line", "bg"]>;
            fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        }, "strict", z.ZodTypeAny, {
            type: "line" | "bg";
            fg?: string | number | undefined;
        }, {
            type: "line" | "bg";
            fg?: string | number | undefined;
        }>]>>;
        borderColor: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        borderStyle: z.ZodOptional<z.ZodEnum<["line", "double", "round", "bold", "classic", "none"]>>;
        style: z.ZodOptional<z.ZodObject<{
            bold: z.ZodOptional<z.ZodBoolean>;
            underline: z.ZodOptional<z.ZodBoolean>;
            blink: z.ZodOptional<z.ZodBoolean>;
            inverse: z.ZodOptional<z.ZodBoolean>;
            invisible: z.ZodOptional<z.ZodBoolean>;
        }, "strict", z.ZodTypeAny, {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        }, {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        }>>;
        animation: z.ZodOptional<z.ZodEnum<["none", "fade", "slide", "bounce", "pulse", "spin"]>>;
        parent: z.ZodOptional<z.ZodAny>;
        className: z.ZodOptional<z.ZodString>;
        id: z.ZodOptional<z.ZodString>;
        padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
            top: z.ZodOptional<z.ZodNumber>;
            right: z.ZodOptional<z.ZodNumber>;
            bottom: z.ZodOptional<z.ZodNumber>;
            left: z.ZodOptional<z.ZodNumber>;
        }, "strict", z.ZodTypeAny, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }>]>>;
        margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
            top: z.ZodOptional<z.ZodNumber>;
            right: z.ZodOptional<z.ZodNumber>;
            bottom: z.ZodOptional<z.ZodNumber>;
            left: z.ZodOptional<z.ZodNumber>;
        }, "strict", z.ZodTypeAny, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }>]>>;
        variant: z.ZodOptional<z.ZodEnum<["default", "primary", "secondary", "destructive", "outline", "ghost", "link", "success", "warning", "error", "info"]>>;
        size: z.ZodOptional<z.ZodEnum<["xs", "sm", "md", "lg", "xl"]>>;
        disabled: z.ZodOptional<z.ZodBoolean>;
        hidden: z.ZodOptional<z.ZodBoolean>;
        focusable: z.ZodDefault<z.ZodBoolean>;
        scrollable: z.ZodDefault<z.ZodBoolean>;
        theme: z.ZodOptional<z.ZodAny>;
        responsive: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        keys: z.ZodOptional<z.ZodBoolean>;
        mouse: z.ZodOptional<z.ZodBoolean>;
        blessedProps: z.ZodOptional<z.ZodObject<{
            style: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        }, "strict", z.ZodTypeAny, {
            style?: Record<string, any> | undefined;
        }, {
            style?: Record<string, any> | undefined;
        }>>;
        top: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        left: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        right: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        bottom: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        width: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        height: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        content: z.ZodOptional<z.ZodString>;
        children: z.ZodOptional<z.ZodArray<z.ZodAny, "many">>;
        onClick: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
        onFocus: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
        onBlur: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
        onKeypress: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
            key: z.ZodString;
            sequence: z.ZodString;
            ctrl: z.ZodOptional<z.ZodBoolean>;
            shift: z.ZodOptional<z.ZodBoolean>;
            alt: z.ZodOptional<z.ZodBoolean>;
        }, "strict", z.ZodTypeAny, {
            key: string;
            sequence: string;
            shift?: boolean | undefined;
            ctrl?: boolean | undefined;
            alt?: boolean | undefined;
        }, {
            key: string;
            sequence: string;
            shift?: boolean | undefined;
            ctrl?: boolean | undefined;
            alt?: boolean | undefined;
        }>], z.ZodUnknown>, z.ZodVoid>>;
        onMouse: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
            button: z.ZodString;
            action: z.ZodString;
            x: z.ZodNumber;
            y: z.ZodNumber;
        }, "strict", z.ZodTypeAny, {
            button: string;
            action: string;
            x: number;
            y: number;
        }, {
            button: string;
            action: string;
            x: number;
            y: number;
        }>], z.ZodUnknown>, z.ZodVoid>>;
    } & {
        role: z.ZodOptional<z.ZodEnum<["button", "textbox", "checkbox", "radio", "listbox", "option", "menu", "menuitem", "dialog", "alert", "status", "progressbar", "slider"]>>;
        label: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        keyboardShortcut: z.ZodOptional<z.ZodString>;
    }, "strict", z.ZodTypeAny, {
        focusable: boolean;
        scrollable: boolean;
        left?: string | number | undefined;
        right?: string | number | undefined;
        top?: string | number | undefined;
        bottom?: string | number | undefined;
        bg?: string | number | undefined;
        disabled?: boolean | undefined;
        className?: string | undefined;
        id?: string | undefined;
        parent?: any;
        variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
        size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
        hidden?: boolean | undefined;
        padding?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        margin?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        fg?: string | number | undefined;
        border?: "line" | "bg" | "none" | {
            type: "line" | "bg";
            fg?: string | number | undefined;
        } | undefined;
        borderColor?: string | number | undefined;
        style?: {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        } | undefined;
        animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
        theme?: any;
        onClick?: ((...args: unknown[]) => void) | undefined;
        onFocus?: ((...args: unknown[]) => void) | undefined;
        onBlur?: ((...args: unknown[]) => void) | undefined;
        onKeypress?: ((args_0: {
            key: string;
            sequence: string;
            shift?: boolean | undefined;
            ctrl?: boolean | undefined;
            alt?: boolean | undefined;
        }, ...args: unknown[]) => void) | undefined;
        onMouse?: ((args_0: {
            button: string;
            action: string;
            x: number;
            y: number;
        }, ...args: unknown[]) => void) | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        label?: string | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
        description?: string | undefined;
        keyboardShortcut?: string | undefined;
        children?: any[] | undefined;
        content?: string | undefined;
    }, {
        left?: string | number | undefined;
        right?: string | number | undefined;
        top?: string | number | undefined;
        bottom?: string | number | undefined;
        bg?: string | number | undefined;
        disabled?: boolean | undefined;
        className?: string | undefined;
        id?: string | undefined;
        parent?: any;
        variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
        size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
        hidden?: boolean | undefined;
        focusable?: boolean | undefined;
        scrollable?: boolean | undefined;
        padding?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        margin?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        fg?: string | number | undefined;
        border?: "line" | "bg" | "none" | {
            type: "line" | "bg";
            fg?: string | number | undefined;
        } | undefined;
        borderColor?: string | number | undefined;
        style?: {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        } | undefined;
        animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
        theme?: any;
        onClick?: ((...args: unknown[]) => void) | undefined;
        onFocus?: ((...args: unknown[]) => void) | undefined;
        onBlur?: ((...args: unknown[]) => void) | undefined;
        onKeypress?: ((args_0: {
            key: string;
            sequence: string;
            shift?: boolean | undefined;
            ctrl?: boolean | undefined;
            alt?: boolean | undefined;
        }, ...args: unknown[]) => void) | undefined;
        onMouse?: ((args_0: {
            button: string;
            action: string;
            x: number;
            y: number;
        }, ...args: unknown[]) => void) | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        label?: string | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
        description?: string | undefined;
        keyboardShortcut?: string | undefined;
        children?: any[] | undefined;
        content?: string | undefined;
    }>;
    readonly text: z.ZodObject<{
        bg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        border: z.ZodOptional<z.ZodUnion<[z.ZodEnum<["line", "bg", "none"]>, z.ZodObject<{
            type: z.ZodEnum<["line", "bg"]>;
            fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        }, "strict", z.ZodTypeAny, {
            type: "line" | "bg";
            fg?: string | number | undefined;
        }, {
            type: "line" | "bg";
            fg?: string | number | undefined;
        }>]>>;
        borderColor: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        borderStyle: z.ZodOptional<z.ZodEnum<["line", "double", "round", "bold", "classic", "none"]>>;
        style: z.ZodOptional<z.ZodObject<{
            bold: z.ZodOptional<z.ZodBoolean>;
            underline: z.ZodOptional<z.ZodBoolean>;
            blink: z.ZodOptional<z.ZodBoolean>;
            inverse: z.ZodOptional<z.ZodBoolean>;
            invisible: z.ZodOptional<z.ZodBoolean>;
        }, "strict", z.ZodTypeAny, {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        }, {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        }>>;
        animation: z.ZodOptional<z.ZodEnum<["none", "fade", "slide", "bounce", "pulse", "spin"]>>;
    } & {
        parent: z.ZodOptional<z.ZodAny>;
        className: z.ZodOptional<z.ZodString>;
        id: z.ZodOptional<z.ZodString>;
        padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
            top: z.ZodOptional<z.ZodNumber>;
            right: z.ZodOptional<z.ZodNumber>;
            bottom: z.ZodOptional<z.ZodNumber>;
            left: z.ZodOptional<z.ZodNumber>;
        }, "strict", z.ZodTypeAny, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }>]>>;
        margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
            top: z.ZodOptional<z.ZodNumber>;
            right: z.ZodOptional<z.ZodNumber>;
            bottom: z.ZodOptional<z.ZodNumber>;
            left: z.ZodOptional<z.ZodNumber>;
        }, "strict", z.ZodTypeAny, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }>]>>;
        variant: z.ZodOptional<z.ZodEnum<["default", "primary", "secondary", "destructive", "outline", "ghost", "link", "success", "warning", "error", "info"]>>;
        size: z.ZodOptional<z.ZodEnum<["xs", "sm", "md", "lg", "xl"]>>;
        disabled: z.ZodOptional<z.ZodBoolean>;
        hidden: z.ZodOptional<z.ZodBoolean>;
        focusable: z.ZodDefault<z.ZodBoolean>;
        scrollable: z.ZodDefault<z.ZodBoolean>;
        theme: z.ZodOptional<z.ZodAny>;
        responsive: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        keys: z.ZodOptional<z.ZodBoolean>;
        mouse: z.ZodOptional<z.ZodBoolean>;
        blessedProps: z.ZodOptional<z.ZodObject<{
            style: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        }, "strict", z.ZodTypeAny, {
            style?: Record<string, any> | undefined;
        }, {
            style?: Record<string, any> | undefined;
        }>>;
    } & {
        top: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        left: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        right: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        bottom: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        width: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        height: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    } & {
        content: z.ZodString;
        align: z.ZodDefault<z.ZodEnum<["left", "center", "right"]>>;
        wrap: z.ZodDefault<z.ZodBoolean>;
        selectable: z.ZodDefault<z.ZodBoolean>;
        tags: z.ZodDefault<z.ZodBoolean>;
    } & {
        role: z.ZodOptional<z.ZodEnum<["button", "textbox", "checkbox", "radio", "listbox", "option", "menu", "menuitem", "dialog", "alert", "status", "progressbar", "slider"]>>;
        label: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        keyboardShortcut: z.ZodOptional<z.ZodString>;
    }, "strict", z.ZodTypeAny, {
        focusable: boolean;
        scrollable: boolean;
        align: "center" | "left" | "right";
        content: string;
        wrap: boolean;
        selectable: boolean;
        tags: boolean;
        left?: string | number | undefined;
        right?: string | number | undefined;
        top?: string | number | undefined;
        bottom?: string | number | undefined;
        bg?: string | number | undefined;
        disabled?: boolean | undefined;
        className?: string | undefined;
        id?: string | undefined;
        parent?: any;
        variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
        size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
        hidden?: boolean | undefined;
        padding?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        margin?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        fg?: string | number | undefined;
        border?: "line" | "bg" | "none" | {
            type: "line" | "bg";
            fg?: string | number | undefined;
        } | undefined;
        borderColor?: string | number | undefined;
        style?: {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        } | undefined;
        animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
        theme?: any;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        label?: string | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
        description?: string | undefined;
        keyboardShortcut?: string | undefined;
    }, {
        content: string;
        left?: string | number | undefined;
        right?: string | number | undefined;
        top?: string | number | undefined;
        bottom?: string | number | undefined;
        bg?: string | number | undefined;
        disabled?: boolean | undefined;
        className?: string | undefined;
        id?: string | undefined;
        parent?: any;
        variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
        size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
        hidden?: boolean | undefined;
        focusable?: boolean | undefined;
        scrollable?: boolean | undefined;
        padding?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        margin?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        fg?: string | number | undefined;
        border?: "line" | "bg" | "none" | {
            type: "line" | "bg";
            fg?: string | number | undefined;
        } | undefined;
        borderColor?: string | number | undefined;
        style?: {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        } | undefined;
        animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
        theme?: any;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        label?: string | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        align?: "center" | "left" | "right" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
        description?: string | undefined;
        keyboardShortcut?: string | undefined;
        wrap?: boolean | undefined;
        selectable?: boolean | undefined;
        tags?: boolean | undefined;
    }>;
    readonly input: z.ZodObject<{
        bg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        border: z.ZodOptional<z.ZodUnion<[z.ZodEnum<["line", "bg", "none"]>, z.ZodObject<{
            type: z.ZodEnum<["line", "bg"]>;
            fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        }, "strict", z.ZodTypeAny, {
            type: "line" | "bg";
            fg?: string | number | undefined;
        }, {
            type: "line" | "bg";
            fg?: string | number | undefined;
        }>]>>;
        borderColor: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        borderStyle: z.ZodOptional<z.ZodEnum<["line", "double", "round", "bold", "classic", "none"]>>;
        style: z.ZodOptional<z.ZodObject<{
            bold: z.ZodOptional<z.ZodBoolean>;
            underline: z.ZodOptional<z.ZodBoolean>;
            blink: z.ZodOptional<z.ZodBoolean>;
            inverse: z.ZodOptional<z.ZodBoolean>;
            invisible: z.ZodOptional<z.ZodBoolean>;
        }, "strict", z.ZodTypeAny, {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        }, {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        }>>;
        animation: z.ZodOptional<z.ZodEnum<["none", "fade", "slide", "bounce", "pulse", "spin"]>>;
    } & {
        parent: z.ZodOptional<z.ZodAny>;
        className: z.ZodOptional<z.ZodString>;
        id: z.ZodOptional<z.ZodString>;
        padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
            top: z.ZodOptional<z.ZodNumber>;
            right: z.ZodOptional<z.ZodNumber>;
            bottom: z.ZodOptional<z.ZodNumber>;
            left: z.ZodOptional<z.ZodNumber>;
        }, "strict", z.ZodTypeAny, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }>]>>;
        margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
            top: z.ZodOptional<z.ZodNumber>;
            right: z.ZodOptional<z.ZodNumber>;
            bottom: z.ZodOptional<z.ZodNumber>;
            left: z.ZodOptional<z.ZodNumber>;
        }, "strict", z.ZodTypeAny, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }>]>>;
        variant: z.ZodOptional<z.ZodEnum<["default", "primary", "secondary", "destructive", "outline", "ghost", "link", "success", "warning", "error", "info"]>>;
        size: z.ZodOptional<z.ZodEnum<["xs", "sm", "md", "lg", "xl"]>>;
        disabled: z.ZodOptional<z.ZodBoolean>;
        hidden: z.ZodOptional<z.ZodBoolean>;
        focusable: z.ZodDefault<z.ZodBoolean>;
        scrollable: z.ZodDefault<z.ZodBoolean>;
        theme: z.ZodOptional<z.ZodAny>;
        responsive: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        keys: z.ZodOptional<z.ZodBoolean>;
        mouse: z.ZodOptional<z.ZodBoolean>;
        blessedProps: z.ZodOptional<z.ZodObject<{
            style: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        }, "strict", z.ZodTypeAny, {
            style?: Record<string, any> | undefined;
        }, {
            style?: Record<string, any> | undefined;
        }>>;
    } & {
        top: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        left: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        right: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        bottom: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        width: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        height: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    } & {
        value: z.ZodOptional<z.ZodString>;
        defaultValue: z.ZodOptional<z.ZodString>;
        placeholder: z.ZodOptional<z.ZodString>;
        password: z.ZodDefault<z.ZodBoolean>;
        multiline: z.ZodDefault<z.ZodBoolean>;
        rows: z.ZodOptional<z.ZodNumber>;
        maxLength: z.ZodOptional<z.ZodNumber>;
        readonly: z.ZodDefault<z.ZodBoolean>;
        onChange: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodString], z.ZodUnknown>, z.ZodVoid>>;
        onSubmit: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodString], z.ZodUnknown>, z.ZodVoid>>;
        validate: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodString], z.ZodUnknown>, z.ZodObject<{
            isValid: z.ZodBoolean;
            errors: z.ZodArray<z.ZodString, "many">;
        }, "strict", z.ZodTypeAny, {
            isValid: boolean;
            errors: string[];
        }, {
            isValid: boolean;
            errors: string[];
        }>>>;
    } & {
        onClick: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
        onFocus: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
        onBlur: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
        onKeypress: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
            key: z.ZodString;
            sequence: z.ZodString;
            ctrl: z.ZodOptional<z.ZodBoolean>;
            shift: z.ZodOptional<z.ZodBoolean>;
            alt: z.ZodOptional<z.ZodBoolean>;
        }, "strict", z.ZodTypeAny, {
            key: string;
            sequence: string;
            shift?: boolean | undefined;
            ctrl?: boolean | undefined;
            alt?: boolean | undefined;
        }, {
            key: string;
            sequence: string;
            shift?: boolean | undefined;
            ctrl?: boolean | undefined;
            alt?: boolean | undefined;
        }>], z.ZodUnknown>, z.ZodVoid>>;
        onMouse: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
            button: z.ZodString;
            action: z.ZodString;
            x: z.ZodNumber;
            y: z.ZodNumber;
        }, "strict", z.ZodTypeAny, {
            button: string;
            action: string;
            x: number;
            y: number;
        }, {
            button: string;
            action: string;
            x: number;
            y: number;
        }>], z.ZodUnknown>, z.ZodVoid>>;
    } & {
        role: z.ZodOptional<z.ZodEnum<["button", "textbox", "checkbox", "radio", "listbox", "option", "menu", "menuitem", "dialog", "alert", "status", "progressbar", "slider"]>>;
        label: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        keyboardShortcut: z.ZodOptional<z.ZodString>;
    }, "strict", z.ZodTypeAny, {
        focusable: boolean;
        scrollable: boolean;
        password: boolean;
        readonly: boolean;
        multiline: boolean;
        left?: string | number | undefined;
        right?: string | number | undefined;
        top?: string | number | undefined;
        bottom?: string | number | undefined;
        bg?: string | number | undefined;
        disabled?: boolean | undefined;
        className?: string | undefined;
        id?: string | undefined;
        parent?: any;
        variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
        size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
        hidden?: boolean | undefined;
        padding?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        margin?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        fg?: string | number | undefined;
        border?: "line" | "bg" | "none" | {
            type: "line" | "bg";
            fg?: string | number | undefined;
        } | undefined;
        borderColor?: string | number | undefined;
        style?: {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        } | undefined;
        animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
        theme?: any;
        onClick?: ((...args: unknown[]) => void) | undefined;
        onFocus?: ((...args: unknown[]) => void) | undefined;
        onBlur?: ((...args: unknown[]) => void) | undefined;
        onKeypress?: ((args_0: {
            key: string;
            sequence: string;
            shift?: boolean | undefined;
            ctrl?: boolean | undefined;
            alt?: boolean | undefined;
        }, ...args: unknown[]) => void) | undefined;
        onMouse?: ((args_0: {
            button: string;
            action: string;
            x: number;
            y: number;
        }, ...args: unknown[]) => void) | undefined;
        value?: string | undefined;
        defaultValue?: string | undefined;
        placeholder?: string | undefined;
        maxLength?: number | undefined;
        rows?: number | undefined;
        onChange?: ((args_0: string, ...args: unknown[]) => void) | undefined;
        onSubmit?: ((args_0: string, ...args: unknown[]) => void) | undefined;
        validate?: ((args_0: string, ...args: unknown[]) => {
            isValid: boolean;
            errors: string[];
        }) | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        label?: string | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
        description?: string | undefined;
        keyboardShortcut?: string | undefined;
    }, {
        left?: string | number | undefined;
        right?: string | number | undefined;
        top?: string | number | undefined;
        bottom?: string | number | undefined;
        bg?: string | number | undefined;
        disabled?: boolean | undefined;
        className?: string | undefined;
        id?: string | undefined;
        parent?: any;
        variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
        size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
        hidden?: boolean | undefined;
        focusable?: boolean | undefined;
        scrollable?: boolean | undefined;
        padding?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        margin?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        fg?: string | number | undefined;
        border?: "line" | "bg" | "none" | {
            type: "line" | "bg";
            fg?: string | number | undefined;
        } | undefined;
        borderColor?: string | number | undefined;
        style?: {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        } | undefined;
        animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
        theme?: any;
        password?: boolean | undefined;
        onClick?: ((...args: unknown[]) => void) | undefined;
        onFocus?: ((...args: unknown[]) => void) | undefined;
        onBlur?: ((...args: unknown[]) => void) | undefined;
        onKeypress?: ((args_0: {
            key: string;
            sequence: string;
            shift?: boolean | undefined;
            ctrl?: boolean | undefined;
            alt?: boolean | undefined;
        }, ...args: unknown[]) => void) | undefined;
        onMouse?: ((args_0: {
            button: string;
            action: string;
            x: number;
            y: number;
        }, ...args: unknown[]) => void) | undefined;
        value?: string | undefined;
        defaultValue?: string | undefined;
        placeholder?: string | undefined;
        maxLength?: number | undefined;
        readonly?: boolean | undefined;
        multiline?: boolean | undefined;
        rows?: number | undefined;
        onChange?: ((args_0: string, ...args: unknown[]) => void) | undefined;
        onSubmit?: ((args_0: string, ...args: unknown[]) => void) | undefined;
        validate?: ((args_0: string, ...args: unknown[]) => {
            isValid: boolean;
            errors: string[];
        }) | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        label?: string | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
        description?: string | undefined;
        keyboardShortcut?: string | undefined;
    }>;
    readonly heading: z.ZodObject<{
        bg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        border: z.ZodOptional<z.ZodUnion<[z.ZodEnum<["line", "bg", "none"]>, z.ZodObject<{
            type: z.ZodEnum<["line", "bg"]>;
            fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        }, "strict", z.ZodTypeAny, {
            type: "line" | "bg";
            fg?: string | number | undefined;
        }, {
            type: "line" | "bg";
            fg?: string | number | undefined;
        }>]>>;
        borderColor: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        borderStyle: z.ZodOptional<z.ZodEnum<["line", "double", "round", "bold", "classic", "none"]>>;
        style: z.ZodOptional<z.ZodObject<{
            bold: z.ZodOptional<z.ZodBoolean>;
            underline: z.ZodOptional<z.ZodBoolean>;
            blink: z.ZodOptional<z.ZodBoolean>;
            inverse: z.ZodOptional<z.ZodBoolean>;
            invisible: z.ZodOptional<z.ZodBoolean>;
        }, "strict", z.ZodTypeAny, {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        }, {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        }>>;
        animation: z.ZodOptional<z.ZodEnum<["none", "fade", "slide", "bounce", "pulse", "spin"]>>;
    } & {
        parent: z.ZodOptional<z.ZodAny>;
        className: z.ZodOptional<z.ZodString>;
        id: z.ZodOptional<z.ZodString>;
        padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
            top: z.ZodOptional<z.ZodNumber>;
            right: z.ZodOptional<z.ZodNumber>;
            bottom: z.ZodOptional<z.ZodNumber>;
            left: z.ZodOptional<z.ZodNumber>;
        }, "strict", z.ZodTypeAny, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }>]>>;
        margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
            top: z.ZodOptional<z.ZodNumber>;
            right: z.ZodOptional<z.ZodNumber>;
            bottom: z.ZodOptional<z.ZodNumber>;
            left: z.ZodOptional<z.ZodNumber>;
        }, "strict", z.ZodTypeAny, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }>]>>;
        variant: z.ZodOptional<z.ZodEnum<["default", "primary", "secondary", "destructive", "outline", "ghost", "link", "success", "warning", "error", "info"]>>;
        size: z.ZodOptional<z.ZodEnum<["xs", "sm", "md", "lg", "xl"]>>;
        disabled: z.ZodOptional<z.ZodBoolean>;
        hidden: z.ZodOptional<z.ZodBoolean>;
        focusable: z.ZodDefault<z.ZodBoolean>;
        scrollable: z.ZodDefault<z.ZodBoolean>;
        theme: z.ZodOptional<z.ZodAny>;
        responsive: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        keys: z.ZodOptional<z.ZodBoolean>;
        mouse: z.ZodOptional<z.ZodBoolean>;
        blessedProps: z.ZodOptional<z.ZodObject<{
            style: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        }, "strict", z.ZodTypeAny, {
            style?: Record<string, any> | undefined;
        }, {
            style?: Record<string, any> | undefined;
        }>>;
    } & {
        top: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        left: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        right: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        bottom: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        width: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        height: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    } & {
        text: z.ZodString;
        level: z.ZodDefault<z.ZodEnum<["1", "2", "3", "4", "5", "6"]>>;
        align: z.ZodDefault<z.ZodEnum<["left", "center", "right"]>>;
    } & {
        role: z.ZodOptional<z.ZodEnum<["button", "textbox", "checkbox", "radio", "listbox", "option", "menu", "menuitem", "dialog", "alert", "status", "progressbar", "slider"]>>;
        label: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        keyboardShortcut: z.ZodOptional<z.ZodString>;
    }, "strict", z.ZodTypeAny, {
        text: string;
        focusable: boolean;
        scrollable: boolean;
        align: "center" | "left" | "right";
        level: "1" | "2" | "3" | "4" | "5" | "6";
        left?: string | number | undefined;
        right?: string | number | undefined;
        top?: string | number | undefined;
        bottom?: string | number | undefined;
        bg?: string | number | undefined;
        disabled?: boolean | undefined;
        className?: string | undefined;
        id?: string | undefined;
        parent?: any;
        variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
        size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
        hidden?: boolean | undefined;
        padding?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        margin?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        fg?: string | number | undefined;
        border?: "line" | "bg" | "none" | {
            type: "line" | "bg";
            fg?: string | number | undefined;
        } | undefined;
        borderColor?: string | number | undefined;
        style?: {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        } | undefined;
        animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
        theme?: any;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        label?: string | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
        description?: string | undefined;
        keyboardShortcut?: string | undefined;
    }, {
        text: string;
        left?: string | number | undefined;
        right?: string | number | undefined;
        top?: string | number | undefined;
        bottom?: string | number | undefined;
        bg?: string | number | undefined;
        disabled?: boolean | undefined;
        className?: string | undefined;
        id?: string | undefined;
        parent?: any;
        variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
        size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
        hidden?: boolean | undefined;
        focusable?: boolean | undefined;
        scrollable?: boolean | undefined;
        padding?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        margin?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        fg?: string | number | undefined;
        border?: "line" | "bg" | "none" | {
            type: "line" | "bg";
            fg?: string | number | undefined;
        } | undefined;
        borderColor?: string | number | undefined;
        style?: {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        } | undefined;
        animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
        theme?: any;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        label?: string | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        align?: "center" | "left" | "right" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
        description?: string | undefined;
        keyboardShortcut?: string | undefined;
        level?: "1" | "2" | "3" | "4" | "5" | "6" | undefined;
    }>;
    readonly progressBar: z.ZodObject<{
        bg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        border: z.ZodOptional<z.ZodUnion<[z.ZodEnum<["line", "bg", "none"]>, z.ZodObject<{
            type: z.ZodEnum<["line", "bg"]>;
            fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        }, "strict", z.ZodTypeAny, {
            type: "line" | "bg";
            fg?: string | number | undefined;
        }, {
            type: "line" | "bg";
            fg?: string | number | undefined;
        }>]>>;
        borderColor: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        borderStyle: z.ZodOptional<z.ZodEnum<["line", "double", "round", "bold", "classic", "none"]>>;
        style: z.ZodOptional<z.ZodObject<{
            bold: z.ZodOptional<z.ZodBoolean>;
            underline: z.ZodOptional<z.ZodBoolean>;
            blink: z.ZodOptional<z.ZodBoolean>;
            inverse: z.ZodOptional<z.ZodBoolean>;
            invisible: z.ZodOptional<z.ZodBoolean>;
        }, "strict", z.ZodTypeAny, {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        }, {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        }>>;
        animation: z.ZodOptional<z.ZodEnum<["none", "fade", "slide", "bounce", "pulse", "spin"]>>;
        parent: z.ZodOptional<z.ZodAny>;
        className: z.ZodOptional<z.ZodString>;
        id: z.ZodOptional<z.ZodString>;
        padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
            top: z.ZodOptional<z.ZodNumber>;
            right: z.ZodOptional<z.ZodNumber>;
            bottom: z.ZodOptional<z.ZodNumber>;
            left: z.ZodOptional<z.ZodNumber>;
        }, "strict", z.ZodTypeAny, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }>]>>;
        margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
            top: z.ZodOptional<z.ZodNumber>;
            right: z.ZodOptional<z.ZodNumber>;
            bottom: z.ZodOptional<z.ZodNumber>;
            left: z.ZodOptional<z.ZodNumber>;
        }, "strict", z.ZodTypeAny, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }>]>>;
        variant: z.ZodOptional<z.ZodEnum<["default", "primary", "secondary", "destructive", "outline", "ghost", "link", "success", "warning", "error", "info"]>>;
        size: z.ZodOptional<z.ZodEnum<["xs", "sm", "md", "lg", "xl"]>>;
        disabled: z.ZodOptional<z.ZodBoolean>;
        hidden: z.ZodOptional<z.ZodBoolean>;
        focusable: z.ZodDefault<z.ZodBoolean>;
        scrollable: z.ZodDefault<z.ZodBoolean>;
        theme: z.ZodOptional<z.ZodAny>;
        responsive: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        keys: z.ZodOptional<z.ZodBoolean>;
        mouse: z.ZodOptional<z.ZodBoolean>;
        blessedProps: z.ZodOptional<z.ZodObject<{
            style: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        }, "strict", z.ZodTypeAny, {
            style?: Record<string, any> | undefined;
        }, {
            style?: Record<string, any> | undefined;
        }>>;
        top: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        left: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        right: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        bottom: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        width: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        height: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        value: z.ZodNumber;
        max: z.ZodDefault<z.ZodNumber>;
        showPercentage: z.ZodDefault<z.ZodBoolean>;
        animated: z.ZodDefault<z.ZodBoolean>;
        orientation: z.ZodDefault<z.ZodEnum<["horizontal", "vertical"]>>;
    } & {
        role: z.ZodOptional<z.ZodEnum<["button", "textbox", "checkbox", "radio", "listbox", "option", "menu", "menuitem", "dialog", "alert", "status", "progressbar", "slider"]>>;
        label: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        keyboardShortcut: z.ZodOptional<z.ZodString>;
    }, "strict", z.ZodTypeAny, {
        focusable: boolean;
        scrollable: boolean;
        value: number;
        max: number;
        showPercentage: boolean;
        animated: boolean;
        orientation: "horizontal" | "vertical";
        left?: string | number | undefined;
        right?: string | number | undefined;
        top?: string | number | undefined;
        bottom?: string | number | undefined;
        bg?: string | number | undefined;
        disabled?: boolean | undefined;
        className?: string | undefined;
        id?: string | undefined;
        parent?: any;
        variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
        size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
        hidden?: boolean | undefined;
        padding?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        margin?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        fg?: string | number | undefined;
        border?: "line" | "bg" | "none" | {
            type: "line" | "bg";
            fg?: string | number | undefined;
        } | undefined;
        borderColor?: string | number | undefined;
        style?: {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        } | undefined;
        animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
        theme?: any;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        label?: string | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
        description?: string | undefined;
        keyboardShortcut?: string | undefined;
    }, {
        value: number;
        left?: string | number | undefined;
        right?: string | number | undefined;
        top?: string | number | undefined;
        bottom?: string | number | undefined;
        bg?: string | number | undefined;
        disabled?: boolean | undefined;
        className?: string | undefined;
        id?: string | undefined;
        parent?: any;
        variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
        size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
        hidden?: boolean | undefined;
        focusable?: boolean | undefined;
        scrollable?: boolean | undefined;
        padding?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        margin?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        fg?: string | number | undefined;
        border?: "line" | "bg" | "none" | {
            type: "line" | "bg";
            fg?: string | number | undefined;
        } | undefined;
        borderColor?: string | number | undefined;
        style?: {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        } | undefined;
        animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
        theme?: any;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        label?: string | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
        description?: string | undefined;
        keyboardShortcut?: string | undefined;
        max?: number | undefined;
        showPercentage?: boolean | undefined;
        animated?: boolean | undefined;
        orientation?: "horizontal" | "vertical" | undefined;
    }>;
    readonly badge: z.ZodObject<{
        bg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        border: z.ZodOptional<z.ZodUnion<[z.ZodEnum<["line", "bg", "none"]>, z.ZodObject<{
            type: z.ZodEnum<["line", "bg"]>;
            fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        }, "strict", z.ZodTypeAny, {
            type: "line" | "bg";
            fg?: string | number | undefined;
        }, {
            type: "line" | "bg";
            fg?: string | number | undefined;
        }>]>>;
        borderColor: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        borderStyle: z.ZodOptional<z.ZodEnum<["line", "double", "round", "bold", "classic", "none"]>>;
        style: z.ZodOptional<z.ZodObject<{
            bold: z.ZodOptional<z.ZodBoolean>;
            underline: z.ZodOptional<z.ZodBoolean>;
            blink: z.ZodOptional<z.ZodBoolean>;
            inverse: z.ZodOptional<z.ZodBoolean>;
            invisible: z.ZodOptional<z.ZodBoolean>;
        }, "strict", z.ZodTypeAny, {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        }, {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        }>>;
        animation: z.ZodOptional<z.ZodEnum<["none", "fade", "slide", "bounce", "pulse", "spin"]>>;
    } & {
        parent: z.ZodOptional<z.ZodAny>;
        className: z.ZodOptional<z.ZodString>;
        id: z.ZodOptional<z.ZodString>;
        padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
            top: z.ZodOptional<z.ZodNumber>;
            right: z.ZodOptional<z.ZodNumber>;
            bottom: z.ZodOptional<z.ZodNumber>;
            left: z.ZodOptional<z.ZodNumber>;
        }, "strict", z.ZodTypeAny, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }>]>>;
        margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
            top: z.ZodOptional<z.ZodNumber>;
            right: z.ZodOptional<z.ZodNumber>;
            bottom: z.ZodOptional<z.ZodNumber>;
            left: z.ZodOptional<z.ZodNumber>;
        }, "strict", z.ZodTypeAny, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }>]>>;
        variant: z.ZodOptional<z.ZodEnum<["default", "primary", "secondary", "destructive", "outline", "ghost", "link", "success", "warning", "error", "info"]>>;
        size: z.ZodOptional<z.ZodEnum<["xs", "sm", "md", "lg", "xl"]>>;
        disabled: z.ZodOptional<z.ZodBoolean>;
        hidden: z.ZodOptional<z.ZodBoolean>;
        focusable: z.ZodDefault<z.ZodBoolean>;
        scrollable: z.ZodDefault<z.ZodBoolean>;
        theme: z.ZodOptional<z.ZodAny>;
        responsive: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        keys: z.ZodOptional<z.ZodBoolean>;
        mouse: z.ZodOptional<z.ZodBoolean>;
        blessedProps: z.ZodOptional<z.ZodObject<{
            style: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        }, "strict", z.ZodTypeAny, {
            style?: Record<string, any> | undefined;
        }, {
            style?: Record<string, any> | undefined;
        }>>;
    } & {
        top: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        left: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        right: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        bottom: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        width: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        height: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    } & {
        text: z.ZodString;
        dot: z.ZodDefault<z.ZodBoolean>;
        count: z.ZodOptional<z.ZodNumber>;
    } & {
        role: z.ZodOptional<z.ZodEnum<["button", "textbox", "checkbox", "radio", "listbox", "option", "menu", "menuitem", "dialog", "alert", "status", "progressbar", "slider"]>>;
        label: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        keyboardShortcut: z.ZodOptional<z.ZodString>;
    }, "strict", z.ZodTypeAny, {
        text: string;
        focusable: boolean;
        scrollable: boolean;
        dot: boolean;
        left?: string | number | undefined;
        right?: string | number | undefined;
        top?: string | number | undefined;
        bottom?: string | number | undefined;
        bg?: string | number | undefined;
        disabled?: boolean | undefined;
        className?: string | undefined;
        id?: string | undefined;
        parent?: any;
        variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
        size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
        hidden?: boolean | undefined;
        padding?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        margin?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        fg?: string | number | undefined;
        border?: "line" | "bg" | "none" | {
            type: "line" | "bg";
            fg?: string | number | undefined;
        } | undefined;
        borderColor?: string | number | undefined;
        style?: {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        } | undefined;
        animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
        theme?: any;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        label?: string | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
        description?: string | undefined;
        keyboardShortcut?: string | undefined;
        count?: number | undefined;
    }, {
        text: string;
        left?: string | number | undefined;
        right?: string | number | undefined;
        top?: string | number | undefined;
        bottom?: string | number | undefined;
        bg?: string | number | undefined;
        disabled?: boolean | undefined;
        className?: string | undefined;
        id?: string | undefined;
        parent?: any;
        variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
        size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
        hidden?: boolean | undefined;
        focusable?: boolean | undefined;
        scrollable?: boolean | undefined;
        padding?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        margin?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        fg?: string | number | undefined;
        border?: "line" | "bg" | "none" | {
            type: "line" | "bg";
            fg?: string | number | undefined;
        } | undefined;
        borderColor?: string | number | undefined;
        style?: {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        } | undefined;
        animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
        theme?: any;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        label?: string | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
        description?: string | undefined;
        keyboardShortcut?: string | undefined;
        dot?: boolean | undefined;
        count?: number | undefined;
    }>;
    readonly spinner: z.ZodObject<{
        bg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        border: z.ZodOptional<z.ZodUnion<[z.ZodEnum<["line", "bg", "none"]>, z.ZodObject<{
            type: z.ZodEnum<["line", "bg"]>;
            fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        }, "strict", z.ZodTypeAny, {
            type: "line" | "bg";
            fg?: string | number | undefined;
        }, {
            type: "line" | "bg";
            fg?: string | number | undefined;
        }>]>>;
        borderColor: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        borderStyle: z.ZodOptional<z.ZodEnum<["line", "double", "round", "bold", "classic", "none"]>>;
        style: z.ZodOptional<z.ZodObject<{
            bold: z.ZodOptional<z.ZodBoolean>;
            underline: z.ZodOptional<z.ZodBoolean>;
            blink: z.ZodOptional<z.ZodBoolean>;
            inverse: z.ZodOptional<z.ZodBoolean>;
            invisible: z.ZodOptional<z.ZodBoolean>;
        }, "strict", z.ZodTypeAny, {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        }, {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        }>>;
        animation: z.ZodOptional<z.ZodEnum<["none", "fade", "slide", "bounce", "pulse", "spin"]>>;
    } & {
        parent: z.ZodOptional<z.ZodAny>;
        className: z.ZodOptional<z.ZodString>;
        id: z.ZodOptional<z.ZodString>;
        padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
            top: z.ZodOptional<z.ZodNumber>;
            right: z.ZodOptional<z.ZodNumber>;
            bottom: z.ZodOptional<z.ZodNumber>;
            left: z.ZodOptional<z.ZodNumber>;
        }, "strict", z.ZodTypeAny, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }>]>>;
        margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
            top: z.ZodOptional<z.ZodNumber>;
            right: z.ZodOptional<z.ZodNumber>;
            bottom: z.ZodOptional<z.ZodNumber>;
            left: z.ZodOptional<z.ZodNumber>;
        }, "strict", z.ZodTypeAny, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }>]>>;
        variant: z.ZodOptional<z.ZodEnum<["default", "primary", "secondary", "destructive", "outline", "ghost", "link", "success", "warning", "error", "info"]>>;
        size: z.ZodOptional<z.ZodEnum<["xs", "sm", "md", "lg", "xl"]>>;
        disabled: z.ZodOptional<z.ZodBoolean>;
        hidden: z.ZodOptional<z.ZodBoolean>;
        focusable: z.ZodDefault<z.ZodBoolean>;
        scrollable: z.ZodDefault<z.ZodBoolean>;
        theme: z.ZodOptional<z.ZodAny>;
        responsive: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        keys: z.ZodOptional<z.ZodBoolean>;
        mouse: z.ZodOptional<z.ZodBoolean>;
        blessedProps: z.ZodOptional<z.ZodObject<{
            style: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        }, "strict", z.ZodTypeAny, {
            style?: Record<string, any> | undefined;
        }, {
            style?: Record<string, any> | undefined;
        }>>;
    } & {
        top: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        left: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        right: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        bottom: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        width: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        height: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    } & {
        type: z.ZodDefault<z.ZodEnum<["dots", "bars", "spinner", "pulse", "bounce"]>>;
        speed: z.ZodDefault<z.ZodNumber>;
        text: z.ZodOptional<z.ZodString>;
        color: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
    } & {
        role: z.ZodOptional<z.ZodEnum<["button", "textbox", "checkbox", "radio", "listbox", "option", "menu", "menuitem", "dialog", "alert", "status", "progressbar", "slider"]>>;
        label: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        keyboardShortcut: z.ZodOptional<z.ZodString>;
    }, "strict", z.ZodTypeAny, {
        focusable: boolean;
        scrollable: boolean;
        type: "bounce" | "pulse" | "dots" | "bars" | "spinner";
        speed: number;
        text?: string | undefined;
        left?: string | number | undefined;
        right?: string | number | undefined;
        top?: string | number | undefined;
        bottom?: string | number | undefined;
        bg?: string | number | undefined;
        disabled?: boolean | undefined;
        className?: string | undefined;
        id?: string | undefined;
        parent?: any;
        variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
        size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
        hidden?: boolean | undefined;
        padding?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        margin?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        fg?: string | number | undefined;
        border?: "line" | "bg" | "none" | {
            type: "line" | "bg";
            fg?: string | number | undefined;
        } | undefined;
        borderColor?: string | number | undefined;
        style?: {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        } | undefined;
        animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
        theme?: any;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        color?: string | number | undefined;
        label?: string | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
        description?: string | undefined;
        keyboardShortcut?: string | undefined;
    }, {
        text?: string | undefined;
        left?: string | number | undefined;
        right?: string | number | undefined;
        top?: string | number | undefined;
        bottom?: string | number | undefined;
        bg?: string | number | undefined;
        disabled?: boolean | undefined;
        className?: string | undefined;
        id?: string | undefined;
        parent?: any;
        variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
        size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
        hidden?: boolean | undefined;
        focusable?: boolean | undefined;
        scrollable?: boolean | undefined;
        padding?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        margin?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        fg?: string | number | undefined;
        border?: "line" | "bg" | "none" | {
            type: "line" | "bg";
            fg?: string | number | undefined;
        } | undefined;
        borderColor?: string | number | undefined;
        style?: {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        } | undefined;
        animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
        theme?: any;
        type?: "bounce" | "pulse" | "dots" | "bars" | "spinner" | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        color?: string | number | undefined;
        label?: string | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
        description?: string | undefined;
        keyboardShortcut?: string | undefined;
        speed?: number | undefined;
    }>;
    readonly table: z.ZodObject<{
        bg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        border: z.ZodOptional<z.ZodUnion<[z.ZodEnum<["line", "bg", "none"]>, z.ZodObject<{
            type: z.ZodEnum<["line", "bg"]>;
            fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        }, "strict", z.ZodTypeAny, {
            type: "line" | "bg";
            fg?: string | number | undefined;
        }, {
            type: "line" | "bg";
            fg?: string | number | undefined;
        }>]>>;
        borderColor: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        borderStyle: z.ZodOptional<z.ZodEnum<["line", "double", "round", "bold", "classic", "none"]>>;
        style: z.ZodOptional<z.ZodObject<{
            bold: z.ZodOptional<z.ZodBoolean>;
            underline: z.ZodOptional<z.ZodBoolean>;
            blink: z.ZodOptional<z.ZodBoolean>;
            inverse: z.ZodOptional<z.ZodBoolean>;
            invisible: z.ZodOptional<z.ZodBoolean>;
        }, "strict", z.ZodTypeAny, {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        }, {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        }>>;
        animation: z.ZodOptional<z.ZodEnum<["none", "fade", "slide", "bounce", "pulse", "spin"]>>;
    } & {
        parent: z.ZodOptional<z.ZodAny>;
        className: z.ZodOptional<z.ZodString>;
        id: z.ZodOptional<z.ZodString>;
        padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
            top: z.ZodOptional<z.ZodNumber>;
            right: z.ZodOptional<z.ZodNumber>;
            bottom: z.ZodOptional<z.ZodNumber>;
            left: z.ZodOptional<z.ZodNumber>;
        }, "strict", z.ZodTypeAny, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }>]>>;
        margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
            top: z.ZodOptional<z.ZodNumber>;
            right: z.ZodOptional<z.ZodNumber>;
            bottom: z.ZodOptional<z.ZodNumber>;
            left: z.ZodOptional<z.ZodNumber>;
        }, "strict", z.ZodTypeAny, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }>]>>;
        variant: z.ZodOptional<z.ZodEnum<["default", "primary", "secondary", "destructive", "outline", "ghost", "link", "success", "warning", "error", "info"]>>;
        size: z.ZodOptional<z.ZodEnum<["xs", "sm", "md", "lg", "xl"]>>;
        disabled: z.ZodOptional<z.ZodBoolean>;
        hidden: z.ZodOptional<z.ZodBoolean>;
        focusable: z.ZodDefault<z.ZodBoolean>;
        scrollable: z.ZodDefault<z.ZodBoolean>;
        theme: z.ZodOptional<z.ZodAny>;
        responsive: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        keys: z.ZodOptional<z.ZodBoolean>;
        mouse: z.ZodOptional<z.ZodBoolean>;
        blessedProps: z.ZodOptional<z.ZodObject<{
            style: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        }, "strict", z.ZodTypeAny, {
            style?: Record<string, any> | undefined;
        }, {
            style?: Record<string, any> | undefined;
        }>>;
    } & {
        top: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        left: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        right: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        bottom: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        width: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        height: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    } & {
        columns: z.ZodArray<z.ZodObject<{
            key: z.ZodString;
            title: z.ZodString;
            width: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
            align: z.ZodDefault<z.ZodEnum<["left", "center", "right"]>>;
            sortable: z.ZodDefault<z.ZodBoolean>;
        }, "strict", z.ZodTypeAny, {
            key: string;
            align: "center" | "left" | "right";
            title: string;
            sortable: boolean;
            width?: string | number | undefined;
        }, {
            key: string;
            title: string;
            width?: string | number | undefined;
            align?: "center" | "left" | "right" | undefined;
            sortable?: boolean | undefined;
        }>, "many">;
        data: z.ZodDefault<z.ZodArray<z.ZodRecord<z.ZodString, z.ZodAny>, "many">>;
        sortable: z.ZodDefault<z.ZodBoolean>;
        selectable: z.ZodDefault<z.ZodBoolean>;
        multiSelect: z.ZodDefault<z.ZodBoolean>;
        selectedRows: z.ZodDefault<z.ZodArray<z.ZodNumber, "many">>;
        onRowSelect: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
            row: z.ZodAny;
            index: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            index: number;
            row?: any;
        }, {
            index: number;
            row?: any;
        }>], z.ZodUnknown>, z.ZodVoid>>;
        onSort: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
            column: z.ZodString;
            direction: z.ZodEnum<["asc", "desc"]>;
        }, "strip", z.ZodTypeAny, {
            column: string;
            direction: "asc" | "desc";
        }, {
            column: string;
            direction: "asc" | "desc";
        }>], z.ZodUnknown>, z.ZodVoid>>;
    } & {
        onClick: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
        onFocus: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
        onBlur: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
        onKeypress: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
            key: z.ZodString;
            sequence: z.ZodString;
            ctrl: z.ZodOptional<z.ZodBoolean>;
            shift: z.ZodOptional<z.ZodBoolean>;
            alt: z.ZodOptional<z.ZodBoolean>;
        }, "strict", z.ZodTypeAny, {
            key: string;
            sequence: string;
            shift?: boolean | undefined;
            ctrl?: boolean | undefined;
            alt?: boolean | undefined;
        }, {
            key: string;
            sequence: string;
            shift?: boolean | undefined;
            ctrl?: boolean | undefined;
            alt?: boolean | undefined;
        }>], z.ZodUnknown>, z.ZodVoid>>;
        onMouse: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
            button: z.ZodString;
            action: z.ZodString;
            x: z.ZodNumber;
            y: z.ZodNumber;
        }, "strict", z.ZodTypeAny, {
            button: string;
            action: string;
            x: number;
            y: number;
        }, {
            button: string;
            action: string;
            x: number;
            y: number;
        }>], z.ZodUnknown>, z.ZodVoid>>;
    } & {
        role: z.ZodOptional<z.ZodEnum<["button", "textbox", "checkbox", "radio", "listbox", "option", "menu", "menuitem", "dialog", "alert", "status", "progressbar", "slider"]>>;
        label: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        keyboardShortcut: z.ZodOptional<z.ZodString>;
    }, "strict", z.ZodTypeAny, {
        focusable: boolean;
        scrollable: boolean;
        multiSelect: boolean;
        selectable: boolean;
        sortable: boolean;
        columns: {
            key: string;
            align: "center" | "left" | "right";
            title: string;
            sortable: boolean;
            width?: string | number | undefined;
        }[];
        data: Record<string, any>[];
        selectedRows: number[];
        left?: string | number | undefined;
        right?: string | number | undefined;
        top?: string | number | undefined;
        bottom?: string | number | undefined;
        bg?: string | number | undefined;
        disabled?: boolean | undefined;
        className?: string | undefined;
        id?: string | undefined;
        parent?: any;
        variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
        size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
        hidden?: boolean | undefined;
        padding?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        margin?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        fg?: string | number | undefined;
        border?: "line" | "bg" | "none" | {
            type: "line" | "bg";
            fg?: string | number | undefined;
        } | undefined;
        borderColor?: string | number | undefined;
        style?: {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        } | undefined;
        animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
        theme?: any;
        onClick?: ((...args: unknown[]) => void) | undefined;
        onFocus?: ((...args: unknown[]) => void) | undefined;
        onBlur?: ((...args: unknown[]) => void) | undefined;
        onKeypress?: ((args_0: {
            key: string;
            sequence: string;
            shift?: boolean | undefined;
            ctrl?: boolean | undefined;
            alt?: boolean | undefined;
        }, ...args: unknown[]) => void) | undefined;
        onMouse?: ((args_0: {
            button: string;
            action: string;
            x: number;
            y: number;
        }, ...args: unknown[]) => void) | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        label?: string | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
        description?: string | undefined;
        keyboardShortcut?: string | undefined;
        onRowSelect?: ((args_0: {
            index: number;
            row?: any;
        }, ...args: unknown[]) => void) | undefined;
        onSort?: ((args_0: {
            column: string;
            direction: "asc" | "desc";
        }, ...args: unknown[]) => void) | undefined;
    }, {
        columns: {
            key: string;
            title: string;
            width?: string | number | undefined;
            align?: "center" | "left" | "right" | undefined;
            sortable?: boolean | undefined;
        }[];
        left?: string | number | undefined;
        right?: string | number | undefined;
        top?: string | number | undefined;
        bottom?: string | number | undefined;
        bg?: string | number | undefined;
        disabled?: boolean | undefined;
        className?: string | undefined;
        id?: string | undefined;
        parent?: any;
        variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
        size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
        hidden?: boolean | undefined;
        focusable?: boolean | undefined;
        scrollable?: boolean | undefined;
        padding?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        margin?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        fg?: string | number | undefined;
        border?: "line" | "bg" | "none" | {
            type: "line" | "bg";
            fg?: string | number | undefined;
        } | undefined;
        borderColor?: string | number | undefined;
        style?: {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        } | undefined;
        animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
        theme?: any;
        onClick?: ((...args: unknown[]) => void) | undefined;
        onFocus?: ((...args: unknown[]) => void) | undefined;
        onBlur?: ((...args: unknown[]) => void) | undefined;
        onKeypress?: ((args_0: {
            key: string;
            sequence: string;
            shift?: boolean | undefined;
            ctrl?: boolean | undefined;
            alt?: boolean | undefined;
        }, ...args: unknown[]) => void) | undefined;
        onMouse?: ((args_0: {
            button: string;
            action: string;
            x: number;
            y: number;
        }, ...args: unknown[]) => void) | undefined;
        multiSelect?: boolean | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        label?: string | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
        description?: string | undefined;
        keyboardShortcut?: string | undefined;
        selectable?: boolean | undefined;
        sortable?: boolean | undefined;
        data?: Record<string, any>[] | undefined;
        selectedRows?: number[] | undefined;
        onRowSelect?: ((args_0: {
            index: number;
            row?: any;
        }, ...args: unknown[]) => void) | undefined;
        onSort?: ((args_0: {
            column: string;
            direction: "asc" | "desc";
        }, ...args: unknown[]) => void) | undefined;
    }>;
    readonly modal: z.ZodObject<{
        bg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        border: z.ZodOptional<z.ZodUnion<[z.ZodEnum<["line", "bg", "none"]>, z.ZodObject<{
            type: z.ZodEnum<["line", "bg"]>;
            fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        }, "strict", z.ZodTypeAny, {
            type: "line" | "bg";
            fg?: string | number | undefined;
        }, {
            type: "line" | "bg";
            fg?: string | number | undefined;
        }>]>>;
        borderColor: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        borderStyle: z.ZodOptional<z.ZodEnum<["line", "double", "round", "bold", "classic", "none"]>>;
        style: z.ZodOptional<z.ZodObject<{
            bold: z.ZodOptional<z.ZodBoolean>;
            underline: z.ZodOptional<z.ZodBoolean>;
            blink: z.ZodOptional<z.ZodBoolean>;
            inverse: z.ZodOptional<z.ZodBoolean>;
            invisible: z.ZodOptional<z.ZodBoolean>;
        }, "strict", z.ZodTypeAny, {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        }, {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        }>>;
        animation: z.ZodOptional<z.ZodEnum<["none", "fade", "slide", "bounce", "pulse", "spin"]>>;
    } & {
        parent: z.ZodOptional<z.ZodAny>;
        className: z.ZodOptional<z.ZodString>;
        id: z.ZodOptional<z.ZodString>;
        padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
            top: z.ZodOptional<z.ZodNumber>;
            right: z.ZodOptional<z.ZodNumber>;
            bottom: z.ZodOptional<z.ZodNumber>;
            left: z.ZodOptional<z.ZodNumber>;
        }, "strict", z.ZodTypeAny, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }>]>>;
        margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
            top: z.ZodOptional<z.ZodNumber>;
            right: z.ZodOptional<z.ZodNumber>;
            bottom: z.ZodOptional<z.ZodNumber>;
            left: z.ZodOptional<z.ZodNumber>;
        }, "strict", z.ZodTypeAny, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }>]>>;
        variant: z.ZodOptional<z.ZodEnum<["default", "primary", "secondary", "destructive", "outline", "ghost", "link", "success", "warning", "error", "info"]>>;
        size: z.ZodOptional<z.ZodEnum<["xs", "sm", "md", "lg", "xl"]>>;
        disabled: z.ZodOptional<z.ZodBoolean>;
        hidden: z.ZodOptional<z.ZodBoolean>;
        focusable: z.ZodDefault<z.ZodBoolean>;
        scrollable: z.ZodDefault<z.ZodBoolean>;
        theme: z.ZodOptional<z.ZodAny>;
        responsive: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        keys: z.ZodOptional<z.ZodBoolean>;
        mouse: z.ZodOptional<z.ZodBoolean>;
        blessedProps: z.ZodOptional<z.ZodObject<{
            style: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        }, "strict", z.ZodTypeAny, {
            style?: Record<string, any> | undefined;
        }, {
            style?: Record<string, any> | undefined;
        }>>;
    } & {
        top: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        left: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        right: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        bottom: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        width: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        height: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    } & {
        title: z.ZodString;
        content: z.ZodOptional<z.ZodString>;
        show: z.ZodDefault<z.ZodBoolean>;
        closable: z.ZodDefault<z.ZodBoolean>;
        maskClosable: z.ZodDefault<z.ZodBoolean>;
        keyboard: z.ZodDefault<z.ZodBoolean>;
        centered: z.ZodDefault<z.ZodBoolean>;
        onClose: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
        onConfirm: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
        onCancel: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    } & {
        onClick: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
        onFocus: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
        onBlur: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
        onKeypress: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
            key: z.ZodString;
            sequence: z.ZodString;
            ctrl: z.ZodOptional<z.ZodBoolean>;
            shift: z.ZodOptional<z.ZodBoolean>;
            alt: z.ZodOptional<z.ZodBoolean>;
        }, "strict", z.ZodTypeAny, {
            key: string;
            sequence: string;
            shift?: boolean | undefined;
            ctrl?: boolean | undefined;
            alt?: boolean | undefined;
        }, {
            key: string;
            sequence: string;
            shift?: boolean | undefined;
            ctrl?: boolean | undefined;
            alt?: boolean | undefined;
        }>], z.ZodUnknown>, z.ZodVoid>>;
        onMouse: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
            button: z.ZodString;
            action: z.ZodString;
            x: z.ZodNumber;
            y: z.ZodNumber;
        }, "strict", z.ZodTypeAny, {
            button: string;
            action: string;
            x: number;
            y: number;
        }, {
            button: string;
            action: string;
            x: number;
            y: number;
        }>], z.ZodUnknown>, z.ZodVoid>>;
    } & {
        role: z.ZodOptional<z.ZodEnum<["button", "textbox", "checkbox", "radio", "listbox", "option", "menu", "menuitem", "dialog", "alert", "status", "progressbar", "slider"]>>;
        label: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        keyboardShortcut: z.ZodOptional<z.ZodString>;
    }, "strict", z.ZodTypeAny, {
        focusable: boolean;
        scrollable: boolean;
        show: boolean;
        title: string;
        closable: boolean;
        maskClosable: boolean;
        keyboard: boolean;
        centered: boolean;
        left?: string | number | undefined;
        right?: string | number | undefined;
        top?: string | number | undefined;
        bottom?: string | number | undefined;
        bg?: string | number | undefined;
        disabled?: boolean | undefined;
        className?: string | undefined;
        id?: string | undefined;
        parent?: any;
        variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
        size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
        hidden?: boolean | undefined;
        padding?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        margin?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        fg?: string | number | undefined;
        border?: "line" | "bg" | "none" | {
            type: "line" | "bg";
            fg?: string | number | undefined;
        } | undefined;
        borderColor?: string | number | undefined;
        style?: {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        } | undefined;
        animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
        theme?: any;
        onClick?: ((...args: unknown[]) => void) | undefined;
        onFocus?: ((...args: unknown[]) => void) | undefined;
        onBlur?: ((...args: unknown[]) => void) | undefined;
        onKeypress?: ((args_0: {
            key: string;
            sequence: string;
            shift?: boolean | undefined;
            ctrl?: boolean | undefined;
            alt?: boolean | undefined;
        }, ...args: unknown[]) => void) | undefined;
        onMouse?: ((args_0: {
            button: string;
            action: string;
            x: number;
            y: number;
        }, ...args: unknown[]) => void) | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        label?: string | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
        description?: string | undefined;
        keyboardShortcut?: string | undefined;
        content?: string | undefined;
        onClose?: ((...args: unknown[]) => void) | undefined;
        onConfirm?: ((...args: unknown[]) => void) | undefined;
        onCancel?: ((...args: unknown[]) => void) | undefined;
    }, {
        title: string;
        left?: string | number | undefined;
        right?: string | number | undefined;
        top?: string | number | undefined;
        bottom?: string | number | undefined;
        bg?: string | number | undefined;
        disabled?: boolean | undefined;
        className?: string | undefined;
        id?: string | undefined;
        parent?: any;
        variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
        size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
        hidden?: boolean | undefined;
        focusable?: boolean | undefined;
        scrollable?: boolean | undefined;
        padding?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        margin?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        fg?: string | number | undefined;
        border?: "line" | "bg" | "none" | {
            type: "line" | "bg";
            fg?: string | number | undefined;
        } | undefined;
        borderColor?: string | number | undefined;
        style?: {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        } | undefined;
        animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
        theme?: any;
        onClick?: ((...args: unknown[]) => void) | undefined;
        onFocus?: ((...args: unknown[]) => void) | undefined;
        onBlur?: ((...args: unknown[]) => void) | undefined;
        onKeypress?: ((args_0: {
            key: string;
            sequence: string;
            shift?: boolean | undefined;
            ctrl?: boolean | undefined;
            alt?: boolean | undefined;
        }, ...args: unknown[]) => void) | undefined;
        onMouse?: ((args_0: {
            button: string;
            action: string;
            x: number;
            y: number;
        }, ...args: unknown[]) => void) | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        show?: boolean | undefined;
        label?: string | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
        description?: string | undefined;
        keyboardShortcut?: string | undefined;
        content?: string | undefined;
        closable?: boolean | undefined;
        maskClosable?: boolean | undefined;
        keyboard?: boolean | undefined;
        centered?: boolean | undefined;
        onClose?: ((...args: unknown[]) => void) | undefined;
        onConfirm?: ((...args: unknown[]) => void) | undefined;
        onCancel?: ((...args: unknown[]) => void) | undefined;
    }>;
    readonly form: z.ZodObject<{
        bg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        border: z.ZodOptional<z.ZodUnion<[z.ZodEnum<["line", "bg", "none"]>, z.ZodObject<{
            type: z.ZodEnum<["line", "bg"]>;
            fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        }, "strict", z.ZodTypeAny, {
            type: "line" | "bg";
            fg?: string | number | undefined;
        }, {
            type: "line" | "bg";
            fg?: string | number | undefined;
        }>]>>;
        borderColor: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        borderStyle: z.ZodOptional<z.ZodEnum<["line", "double", "round", "bold", "classic", "none"]>>;
        style: z.ZodOptional<z.ZodObject<{
            bold: z.ZodOptional<z.ZodBoolean>;
            underline: z.ZodOptional<z.ZodBoolean>;
            blink: z.ZodOptional<z.ZodBoolean>;
            inverse: z.ZodOptional<z.ZodBoolean>;
            invisible: z.ZodOptional<z.ZodBoolean>;
        }, "strict", z.ZodTypeAny, {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        }, {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        }>>;
        animation: z.ZodOptional<z.ZodEnum<["none", "fade", "slide", "bounce", "pulse", "spin"]>>;
    } & {
        parent: z.ZodOptional<z.ZodAny>;
        className: z.ZodOptional<z.ZodString>;
        id: z.ZodOptional<z.ZodString>;
        padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
            top: z.ZodOptional<z.ZodNumber>;
            right: z.ZodOptional<z.ZodNumber>;
            bottom: z.ZodOptional<z.ZodNumber>;
            left: z.ZodOptional<z.ZodNumber>;
        }, "strict", z.ZodTypeAny, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }>]>>;
        margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
            top: z.ZodOptional<z.ZodNumber>;
            right: z.ZodOptional<z.ZodNumber>;
            bottom: z.ZodOptional<z.ZodNumber>;
            left: z.ZodOptional<z.ZodNumber>;
        }, "strict", z.ZodTypeAny, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }>]>>;
        variant: z.ZodOptional<z.ZodEnum<["default", "primary", "secondary", "destructive", "outline", "ghost", "link", "success", "warning", "error", "info"]>>;
        size: z.ZodOptional<z.ZodEnum<["xs", "sm", "md", "lg", "xl"]>>;
        disabled: z.ZodOptional<z.ZodBoolean>;
        hidden: z.ZodOptional<z.ZodBoolean>;
        focusable: z.ZodDefault<z.ZodBoolean>;
        scrollable: z.ZodDefault<z.ZodBoolean>;
        theme: z.ZodOptional<z.ZodAny>;
        responsive: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        keys: z.ZodOptional<z.ZodBoolean>;
        mouse: z.ZodOptional<z.ZodBoolean>;
        blessedProps: z.ZodOptional<z.ZodObject<{
            style: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        }, "strict", z.ZodTypeAny, {
            style?: Record<string, any> | undefined;
        }, {
            style?: Record<string, any> | undefined;
        }>>;
    } & {
        top: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        left: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        right: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        bottom: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        width: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        height: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    } & {
        fields: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            label: z.ZodOptional<z.ZodString>;
            type: z.ZodEnum<["text", "number", "email", "password", "textarea", "select", "checkbox", "radio"]>;
            required: z.ZodDefault<z.ZodBoolean>;
            placeholder: z.ZodOptional<z.ZodString>;
            defaultValue: z.ZodOptional<z.ZodAny>;
            options: z.ZodOptional<z.ZodArray<z.ZodObject<{
                label: z.ZodString;
                value: z.ZodAny;
            }, "strict", z.ZodTypeAny, {
                label: string;
                value?: any;
            }, {
                label: string;
                value?: any;
            }>, "many">>;
            validate: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodAny], z.ZodUnknown>, z.ZodObject<{
                isValid: z.ZodBoolean;
                errors: z.ZodArray<z.ZodString, "many">;
            }, "strict", z.ZodTypeAny, {
                isValid: boolean;
                errors: string[];
            }, {
                isValid: boolean;
                errors: string[];
            }>>>;
        }, "strict", z.ZodTypeAny, {
            type: "number" | "text" | "textarea" | "checkbox" | "email" | "password" | "select" | "radio";
            name: string;
            required: boolean;
            defaultValue?: any;
            placeholder?: string | undefined;
            validate?: ((args_0: any, ...args: unknown[]) => {
                isValid: boolean;
                errors: string[];
            }) | undefined;
            label?: string | undefined;
            options?: {
                label: string;
                value?: any;
            }[] | undefined;
        }, {
            type: "number" | "text" | "textarea" | "checkbox" | "email" | "password" | "select" | "radio";
            name: string;
            defaultValue?: any;
            placeholder?: string | undefined;
            validate?: ((args_0: any, ...args: unknown[]) => {
                isValid: boolean;
                errors: string[];
            }) | undefined;
            label?: string | undefined;
            options?: {
                label: string;
                value?: any;
            }[] | undefined;
            required?: boolean | undefined;
        }>, "many">;
        layout: z.ZodDefault<z.ZodEnum<["vertical", "horizontal", "inline"]>>;
        submitText: z.ZodDefault<z.ZodString>;
        cancelText: z.ZodDefault<z.ZodString>;
        showCancel: z.ZodDefault<z.ZodBoolean>;
        onSubmit: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodRecord<z.ZodString, z.ZodAny>], z.ZodUnknown>, z.ZodVoid>>;
        onCancel: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
        onFieldChange: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
            name: z.ZodString;
            value: z.ZodAny;
        }, "strip", z.ZodTypeAny, {
            name: string;
            value?: any;
        }, {
            name: string;
            value?: any;
        }>], z.ZodUnknown>, z.ZodVoid>>;
    } & {
        onClick: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
        onFocus: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
        onBlur: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
        onKeypress: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
            key: z.ZodString;
            sequence: z.ZodString;
            ctrl: z.ZodOptional<z.ZodBoolean>;
            shift: z.ZodOptional<z.ZodBoolean>;
            alt: z.ZodOptional<z.ZodBoolean>;
        }, "strict", z.ZodTypeAny, {
            key: string;
            sequence: string;
            shift?: boolean | undefined;
            ctrl?: boolean | undefined;
            alt?: boolean | undefined;
        }, {
            key: string;
            sequence: string;
            shift?: boolean | undefined;
            ctrl?: boolean | undefined;
            alt?: boolean | undefined;
        }>], z.ZodUnknown>, z.ZodVoid>>;
        onMouse: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
            button: z.ZodString;
            action: z.ZodString;
            x: z.ZodNumber;
            y: z.ZodNumber;
        }, "strict", z.ZodTypeAny, {
            button: string;
            action: string;
            x: number;
            y: number;
        }, {
            button: string;
            action: string;
            x: number;
            y: number;
        }>], z.ZodUnknown>, z.ZodVoid>>;
    } & {
        role: z.ZodOptional<z.ZodEnum<["button", "textbox", "checkbox", "radio", "listbox", "option", "menu", "menuitem", "dialog", "alert", "status", "progressbar", "slider"]>>;
        label: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        keyboardShortcut: z.ZodOptional<z.ZodString>;
    }, "strict", z.ZodTypeAny, {
        layout: "horizontal" | "vertical" | "inline";
        focusable: boolean;
        scrollable: boolean;
        fields: {
            type: "number" | "text" | "textarea" | "checkbox" | "email" | "password" | "select" | "radio";
            name: string;
            required: boolean;
            defaultValue?: any;
            placeholder?: string | undefined;
            validate?: ((args_0: any, ...args: unknown[]) => {
                isValid: boolean;
                errors: string[];
            }) | undefined;
            label?: string | undefined;
            options?: {
                label: string;
                value?: any;
            }[] | undefined;
        }[];
        submitText: string;
        cancelText: string;
        showCancel: boolean;
        left?: string | number | undefined;
        right?: string | number | undefined;
        top?: string | number | undefined;
        bottom?: string | number | undefined;
        bg?: string | number | undefined;
        disabled?: boolean | undefined;
        className?: string | undefined;
        id?: string | undefined;
        parent?: any;
        variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
        size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
        hidden?: boolean | undefined;
        padding?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        margin?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        fg?: string | number | undefined;
        border?: "line" | "bg" | "none" | {
            type: "line" | "bg";
            fg?: string | number | undefined;
        } | undefined;
        borderColor?: string | number | undefined;
        style?: {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        } | undefined;
        animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
        theme?: any;
        onClick?: ((...args: unknown[]) => void) | undefined;
        onFocus?: ((...args: unknown[]) => void) | undefined;
        onBlur?: ((...args: unknown[]) => void) | undefined;
        onKeypress?: ((args_0: {
            key: string;
            sequence: string;
            shift?: boolean | undefined;
            ctrl?: boolean | undefined;
            alt?: boolean | undefined;
        }, ...args: unknown[]) => void) | undefined;
        onMouse?: ((args_0: {
            button: string;
            action: string;
            x: number;
            y: number;
        }, ...args: unknown[]) => void) | undefined;
        onSubmit?: ((args_0: Record<string, any>, ...args: unknown[]) => void) | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        label?: string | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
        description?: string | undefined;
        keyboardShortcut?: string | undefined;
        onCancel?: ((...args: unknown[]) => void) | undefined;
        onFieldChange?: ((args_0: {
            name: string;
            value?: any;
        }, ...args: unknown[]) => void) | undefined;
    }, {
        fields: {
            type: "number" | "text" | "textarea" | "checkbox" | "email" | "password" | "select" | "radio";
            name: string;
            defaultValue?: any;
            placeholder?: string | undefined;
            validate?: ((args_0: any, ...args: unknown[]) => {
                isValid: boolean;
                errors: string[];
            }) | undefined;
            label?: string | undefined;
            options?: {
                label: string;
                value?: any;
            }[] | undefined;
            required?: boolean | undefined;
        }[];
        layout?: "horizontal" | "vertical" | "inline" | undefined;
        left?: string | number | undefined;
        right?: string | number | undefined;
        top?: string | number | undefined;
        bottom?: string | number | undefined;
        bg?: string | number | undefined;
        disabled?: boolean | undefined;
        className?: string | undefined;
        id?: string | undefined;
        parent?: any;
        variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
        size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
        hidden?: boolean | undefined;
        focusable?: boolean | undefined;
        scrollable?: boolean | undefined;
        padding?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        margin?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        fg?: string | number | undefined;
        border?: "line" | "bg" | "none" | {
            type: "line" | "bg";
            fg?: string | number | undefined;
        } | undefined;
        borderColor?: string | number | undefined;
        style?: {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        } | undefined;
        animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
        theme?: any;
        onClick?: ((...args: unknown[]) => void) | undefined;
        onFocus?: ((...args: unknown[]) => void) | undefined;
        onBlur?: ((...args: unknown[]) => void) | undefined;
        onKeypress?: ((args_0: {
            key: string;
            sequence: string;
            shift?: boolean | undefined;
            ctrl?: boolean | undefined;
            alt?: boolean | undefined;
        }, ...args: unknown[]) => void) | undefined;
        onMouse?: ((args_0: {
            button: string;
            action: string;
            x: number;
            y: number;
        }, ...args: unknown[]) => void) | undefined;
        onSubmit?: ((args_0: Record<string, any>, ...args: unknown[]) => void) | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        label?: string | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
        description?: string | undefined;
        keyboardShortcut?: string | undefined;
        onCancel?: ((...args: unknown[]) => void) | undefined;
        submitText?: string | undefined;
        cancelText?: string | undefined;
        showCancel?: boolean | undefined;
        onFieldChange?: ((args_0: {
            name: string;
            value?: any;
        }, ...args: unknown[]) => void) | undefined;
    }>;
    readonly list: z.ZodObject<{
        bg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        border: z.ZodOptional<z.ZodUnion<[z.ZodEnum<["line", "bg", "none"]>, z.ZodObject<{
            type: z.ZodEnum<["line", "bg"]>;
            fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        }, "strict", z.ZodTypeAny, {
            type: "line" | "bg";
            fg?: string | number | undefined;
        }, {
            type: "line" | "bg";
            fg?: string | number | undefined;
        }>]>>;
        borderColor: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        borderStyle: z.ZodOptional<z.ZodEnum<["line", "double", "round", "bold", "classic", "none"]>>;
        style: z.ZodOptional<z.ZodObject<{
            bold: z.ZodOptional<z.ZodBoolean>;
            underline: z.ZodOptional<z.ZodBoolean>;
            blink: z.ZodOptional<z.ZodBoolean>;
            inverse: z.ZodOptional<z.ZodBoolean>;
            invisible: z.ZodOptional<z.ZodBoolean>;
        }, "strict", z.ZodTypeAny, {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        }, {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        }>>;
        animation: z.ZodOptional<z.ZodEnum<["none", "fade", "slide", "bounce", "pulse", "spin"]>>;
    } & {
        parent: z.ZodOptional<z.ZodAny>;
        className: z.ZodOptional<z.ZodString>;
        id: z.ZodOptional<z.ZodString>;
        padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
            top: z.ZodOptional<z.ZodNumber>;
            right: z.ZodOptional<z.ZodNumber>;
            bottom: z.ZodOptional<z.ZodNumber>;
            left: z.ZodOptional<z.ZodNumber>;
        }, "strict", z.ZodTypeAny, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }>]>>;
        margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
            top: z.ZodOptional<z.ZodNumber>;
            right: z.ZodOptional<z.ZodNumber>;
            bottom: z.ZodOptional<z.ZodNumber>;
            left: z.ZodOptional<z.ZodNumber>;
        }, "strict", z.ZodTypeAny, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }>]>>;
        variant: z.ZodOptional<z.ZodEnum<["default", "primary", "secondary", "destructive", "outline", "ghost", "link", "success", "warning", "error", "info"]>>;
        size: z.ZodOptional<z.ZodEnum<["xs", "sm", "md", "lg", "xl"]>>;
        disabled: z.ZodOptional<z.ZodBoolean>;
        hidden: z.ZodOptional<z.ZodBoolean>;
        focusable: z.ZodDefault<z.ZodBoolean>;
        scrollable: z.ZodDefault<z.ZodBoolean>;
        theme: z.ZodOptional<z.ZodAny>;
        responsive: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        keys: z.ZodOptional<z.ZodBoolean>;
        mouse: z.ZodOptional<z.ZodBoolean>;
        blessedProps: z.ZodOptional<z.ZodObject<{
            style: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        }, "strict", z.ZodTypeAny, {
            style?: Record<string, any> | undefined;
        }, {
            style?: Record<string, any> | undefined;
        }>>;
    } & {
        top: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        left: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        right: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        bottom: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        width: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        height: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    } & {
        items: z.ZodDefault<z.ZodArray<z.ZodAny, "many">>;
        selectedIndex: z.ZodOptional<z.ZodNumber>;
        multiSelect: z.ZodDefault<z.ZodBoolean>;
        selectedIndices: z.ZodDefault<z.ZodArray<z.ZodNumber, "many">>;
        search: z.ZodDefault<z.ZodBoolean>;
        searchPlaceholder: z.ZodDefault<z.ZodString>;
        emptyText: z.ZodDefault<z.ZodString>;
        renderItem: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodAny, z.ZodNumber, z.ZodBoolean], z.ZodUnknown>, z.ZodString>>;
        onSelect: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
            item: z.ZodAny;
            index: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            index: number;
            item?: any;
        }, {
            index: number;
            item?: any;
        }>], z.ZodUnknown>, z.ZodVoid>>;
        onSelectionChange: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
            items: z.ZodArray<z.ZodAny, "many">;
            indices: z.ZodArray<z.ZodNumber, "many">;
        }, "strip", z.ZodTypeAny, {
            items: any[];
            indices: number[];
        }, {
            items: any[];
            indices: number[];
        }>], z.ZodUnknown>, z.ZodVoid>>;
    } & {
        onClick: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
        onFocus: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
        onBlur: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
        onKeypress: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
            key: z.ZodString;
            sequence: z.ZodString;
            ctrl: z.ZodOptional<z.ZodBoolean>;
            shift: z.ZodOptional<z.ZodBoolean>;
            alt: z.ZodOptional<z.ZodBoolean>;
        }, "strict", z.ZodTypeAny, {
            key: string;
            sequence: string;
            shift?: boolean | undefined;
            ctrl?: boolean | undefined;
            alt?: boolean | undefined;
        }, {
            key: string;
            sequence: string;
            shift?: boolean | undefined;
            ctrl?: boolean | undefined;
            alt?: boolean | undefined;
        }>], z.ZodUnknown>, z.ZodVoid>>;
        onMouse: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
            button: z.ZodString;
            action: z.ZodString;
            x: z.ZodNumber;
            y: z.ZodNumber;
        }, "strict", z.ZodTypeAny, {
            button: string;
            action: string;
            x: number;
            y: number;
        }, {
            button: string;
            action: string;
            x: number;
            y: number;
        }>], z.ZodUnknown>, z.ZodVoid>>;
    } & {
        role: z.ZodOptional<z.ZodEnum<["button", "textbox", "checkbox", "radio", "listbox", "option", "menu", "menuitem", "dialog", "alert", "status", "progressbar", "slider"]>>;
        label: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        keyboardShortcut: z.ZodOptional<z.ZodString>;
    }, "strict", z.ZodTypeAny, {
        focusable: boolean;
        scrollable: boolean;
        items: any[];
        multiSelect: boolean;
        selectedIndices: number[];
        search: boolean;
        searchPlaceholder: string;
        emptyText: string;
        left?: string | number | undefined;
        right?: string | number | undefined;
        top?: string | number | undefined;
        bottom?: string | number | undefined;
        bg?: string | number | undefined;
        disabled?: boolean | undefined;
        className?: string | undefined;
        id?: string | undefined;
        parent?: any;
        variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
        size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
        hidden?: boolean | undefined;
        padding?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        margin?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        fg?: string | number | undefined;
        border?: "line" | "bg" | "none" | {
            type: "line" | "bg";
            fg?: string | number | undefined;
        } | undefined;
        borderColor?: string | number | undefined;
        style?: {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        } | undefined;
        animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
        theme?: any;
        onClick?: ((...args: unknown[]) => void) | undefined;
        onFocus?: ((...args: unknown[]) => void) | undefined;
        onBlur?: ((...args: unknown[]) => void) | undefined;
        onKeypress?: ((args_0: {
            key: string;
            sequence: string;
            shift?: boolean | undefined;
            ctrl?: boolean | undefined;
            alt?: boolean | undefined;
        }, ...args: unknown[]) => void) | undefined;
        onMouse?: ((args_0: {
            button: string;
            action: string;
            x: number;
            y: number;
        }, ...args: unknown[]) => void) | undefined;
        selectedIndex?: number | undefined;
        renderItem?: ((args_0: any, args_1: number, args_2: boolean, ...args: unknown[]) => string) | undefined;
        onSelect?: ((args_0: {
            index: number;
            item?: any;
        }, ...args: unknown[]) => void) | undefined;
        onSelectionChange?: ((args_0: {
            items: any[];
            indices: number[];
        }, ...args: unknown[]) => void) | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        label?: string | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
        description?: string | undefined;
        keyboardShortcut?: string | undefined;
    }, {
        left?: string | number | undefined;
        right?: string | number | undefined;
        top?: string | number | undefined;
        bottom?: string | number | undefined;
        bg?: string | number | undefined;
        disabled?: boolean | undefined;
        className?: string | undefined;
        id?: string | undefined;
        parent?: any;
        variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
        size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
        hidden?: boolean | undefined;
        focusable?: boolean | undefined;
        scrollable?: boolean | undefined;
        padding?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        margin?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        fg?: string | number | undefined;
        border?: "line" | "bg" | "none" | {
            type: "line" | "bg";
            fg?: string | number | undefined;
        } | undefined;
        borderColor?: string | number | undefined;
        style?: {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        } | undefined;
        animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
        theme?: any;
        onClick?: ((...args: unknown[]) => void) | undefined;
        onFocus?: ((...args: unknown[]) => void) | undefined;
        onBlur?: ((...args: unknown[]) => void) | undefined;
        onKeypress?: ((args_0: {
            key: string;
            sequence: string;
            shift?: boolean | undefined;
            ctrl?: boolean | undefined;
            alt?: boolean | undefined;
        }, ...args: unknown[]) => void) | undefined;
        onMouse?: ((args_0: {
            button: string;
            action: string;
            x: number;
            y: number;
        }, ...args: unknown[]) => void) | undefined;
        items?: any[] | undefined;
        selectedIndex?: number | undefined;
        multiSelect?: boolean | undefined;
        selectedIndices?: number[] | undefined;
        renderItem?: ((args_0: any, args_1: number, args_2: boolean, ...args: unknown[]) => string) | undefined;
        onSelect?: ((args_0: {
            index: number;
            item?: any;
        }, ...args: unknown[]) => void) | undefined;
        onSelectionChange?: ((args_0: {
            items: any[];
            indices: number[];
        }, ...args: unknown[]) => void) | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        label?: string | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
        description?: string | undefined;
        keyboardShortcut?: string | undefined;
        search?: boolean | undefined;
        searchPlaceholder?: string | undefined;
        emptyText?: string | undefined;
    }>;
    readonly stepper: z.ZodObject<{
        bg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        border: z.ZodOptional<z.ZodUnion<[z.ZodEnum<["line", "bg", "none"]>, z.ZodObject<{
            type: z.ZodEnum<["line", "bg"]>;
            fg: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        }, "strict", z.ZodTypeAny, {
            type: "line" | "bg";
            fg?: string | number | undefined;
        }, {
            type: "line" | "bg";
            fg?: string | number | undefined;
        }>]>>;
        borderColor: z.ZodOptional<z.ZodUnion<[z.ZodUnion<[z.ZodEnum<["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightblack", "brightred", "brightgreen", "brightyellow", "brightblue", "brightmagenta", "brightcyan", "brightwhite", "grey", "gray"]>, z.ZodString, z.ZodString, z.ZodString, z.ZodNumber]>, z.ZodUnion<[z.ZodString, z.ZodString]>]>>;
        borderStyle: z.ZodOptional<z.ZodEnum<["line", "double", "round", "bold", "classic", "none"]>>;
        style: z.ZodOptional<z.ZodObject<{
            bold: z.ZodOptional<z.ZodBoolean>;
            underline: z.ZodOptional<z.ZodBoolean>;
            blink: z.ZodOptional<z.ZodBoolean>;
            inverse: z.ZodOptional<z.ZodBoolean>;
            invisible: z.ZodOptional<z.ZodBoolean>;
        }, "strict", z.ZodTypeAny, {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        }, {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        }>>;
        animation: z.ZodOptional<z.ZodEnum<["none", "fade", "slide", "bounce", "pulse", "spin"]>>;
    } & {
        parent: z.ZodOptional<z.ZodAny>;
        className: z.ZodOptional<z.ZodString>;
        id: z.ZodOptional<z.ZodString>;
        padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
            top: z.ZodOptional<z.ZodNumber>;
            right: z.ZodOptional<z.ZodNumber>;
            bottom: z.ZodOptional<z.ZodNumber>;
            left: z.ZodOptional<z.ZodNumber>;
        }, "strict", z.ZodTypeAny, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }>]>>;
        margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>, z.ZodObject<{
            top: z.ZodOptional<z.ZodNumber>;
            right: z.ZodOptional<z.ZodNumber>;
            bottom: z.ZodOptional<z.ZodNumber>;
            left: z.ZodOptional<z.ZodNumber>;
        }, "strict", z.ZodTypeAny, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }, {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        }>]>>;
        variant: z.ZodOptional<z.ZodEnum<["default", "primary", "secondary", "destructive", "outline", "ghost", "link", "success", "warning", "error", "info"]>>;
        size: z.ZodOptional<z.ZodEnum<["xs", "sm", "md", "lg", "xl"]>>;
        disabled: z.ZodOptional<z.ZodBoolean>;
        hidden: z.ZodOptional<z.ZodBoolean>;
        focusable: z.ZodDefault<z.ZodBoolean>;
        scrollable: z.ZodDefault<z.ZodBoolean>;
        theme: z.ZodOptional<z.ZodAny>;
        responsive: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        keys: z.ZodOptional<z.ZodBoolean>;
        mouse: z.ZodOptional<z.ZodBoolean>;
        blessedProps: z.ZodOptional<z.ZodObject<{
            style: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        }, "strict", z.ZodTypeAny, {
            style?: Record<string, any> | undefined;
        }, {
            style?: Record<string, any> | undefined;
        }>>;
    } & {
        top: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        left: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        right: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        bottom: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        width: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
        height: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodString, z.ZodEnum<["center", "left", "right", "top", "bottom"]>]>>;
    } & {
        steps: z.ZodArray<z.ZodObject<{
            label: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
            icon: z.ZodOptional<z.ZodString>;
            completed: z.ZodDefault<z.ZodBoolean>;
        }, "strict", z.ZodTypeAny, {
            label: string;
            completed: boolean;
            description?: string | undefined;
            icon?: string | undefined;
        }, {
            label: string;
            description?: string | undefined;
            icon?: string | undefined;
            completed?: boolean | undefined;
        }>, "many">;
        activeIndex: z.ZodDefault<z.ZodNumber>;
        orientation: z.ZodDefault<z.ZodEnum<["horizontal", "vertical"]>>;
        showDescriptions: z.ZodDefault<z.ZodBoolean>;
        clickable: z.ZodDefault<z.ZodBoolean>;
        onStepClick: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodNumber], z.ZodUnknown>, z.ZodVoid>>;
    } & {
        onClick: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
        onFocus: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
        onBlur: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
        onKeypress: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
            key: z.ZodString;
            sequence: z.ZodString;
            ctrl: z.ZodOptional<z.ZodBoolean>;
            shift: z.ZodOptional<z.ZodBoolean>;
            alt: z.ZodOptional<z.ZodBoolean>;
        }, "strict", z.ZodTypeAny, {
            key: string;
            sequence: string;
            shift?: boolean | undefined;
            ctrl?: boolean | undefined;
            alt?: boolean | undefined;
        }, {
            key: string;
            sequence: string;
            shift?: boolean | undefined;
            ctrl?: boolean | undefined;
            alt?: boolean | undefined;
        }>], z.ZodUnknown>, z.ZodVoid>>;
        onMouse: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodObject<{
            button: z.ZodString;
            action: z.ZodString;
            x: z.ZodNumber;
            y: z.ZodNumber;
        }, "strict", z.ZodTypeAny, {
            button: string;
            action: string;
            x: number;
            y: number;
        }, {
            button: string;
            action: string;
            x: number;
            y: number;
        }>], z.ZodUnknown>, z.ZodVoid>>;
    } & {
        role: z.ZodOptional<z.ZodEnum<["button", "textbox", "checkbox", "radio", "listbox", "option", "menu", "menuitem", "dialog", "alert", "status", "progressbar", "slider"]>>;
        label: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        keyboardShortcut: z.ZodOptional<z.ZodString>;
    }, "strict", z.ZodTypeAny, {
        focusable: boolean;
        scrollable: boolean;
        orientation: "horizontal" | "vertical";
        steps: {
            label: string;
            completed: boolean;
            description?: string | undefined;
            icon?: string | undefined;
        }[];
        activeIndex: number;
        showDescriptions: boolean;
        clickable: boolean;
        left?: string | number | undefined;
        right?: string | number | undefined;
        top?: string | number | undefined;
        bottom?: string | number | undefined;
        bg?: string | number | undefined;
        disabled?: boolean | undefined;
        className?: string | undefined;
        id?: string | undefined;
        parent?: any;
        variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
        size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
        hidden?: boolean | undefined;
        padding?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        margin?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        fg?: string | number | undefined;
        border?: "line" | "bg" | "none" | {
            type: "line" | "bg";
            fg?: string | number | undefined;
        } | undefined;
        borderColor?: string | number | undefined;
        style?: {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        } | undefined;
        animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
        theme?: any;
        onClick?: ((...args: unknown[]) => void) | undefined;
        onFocus?: ((...args: unknown[]) => void) | undefined;
        onBlur?: ((...args: unknown[]) => void) | undefined;
        onKeypress?: ((args_0: {
            key: string;
            sequence: string;
            shift?: boolean | undefined;
            ctrl?: boolean | undefined;
            alt?: boolean | undefined;
        }, ...args: unknown[]) => void) | undefined;
        onMouse?: ((args_0: {
            button: string;
            action: string;
            x: number;
            y: number;
        }, ...args: unknown[]) => void) | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        label?: string | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
        description?: string | undefined;
        keyboardShortcut?: string | undefined;
        onStepClick?: ((args_0: number, ...args: unknown[]) => void) | undefined;
    }, {
        steps: {
            label: string;
            description?: string | undefined;
            icon?: string | undefined;
            completed?: boolean | undefined;
        }[];
        left?: string | number | undefined;
        right?: string | number | undefined;
        top?: string | number | undefined;
        bottom?: string | number | undefined;
        bg?: string | number | undefined;
        disabled?: boolean | undefined;
        className?: string | undefined;
        id?: string | undefined;
        parent?: any;
        variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "success" | "warning" | "error" | "info" | undefined;
        size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
        hidden?: boolean | undefined;
        focusable?: boolean | undefined;
        scrollable?: boolean | undefined;
        padding?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        margin?: number | [number, number] | [number, number, number, number] | {
            left?: number | undefined;
            right?: number | undefined;
            top?: number | undefined;
            bottom?: number | undefined;
        } | undefined;
        fg?: string | number | undefined;
        border?: "line" | "bg" | "none" | {
            type: "line" | "bg";
            fg?: string | number | undefined;
        } | undefined;
        borderColor?: string | number | undefined;
        style?: {
            bold?: boolean | undefined;
            underline?: boolean | undefined;
            blink?: boolean | undefined;
            inverse?: boolean | undefined;
            invisible?: boolean | undefined;
        } | undefined;
        animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
        theme?: any;
        onClick?: ((...args: unknown[]) => void) | undefined;
        onFocus?: ((...args: unknown[]) => void) | undefined;
        onBlur?: ((...args: unknown[]) => void) | undefined;
        onKeypress?: ((args_0: {
            key: string;
            sequence: string;
            shift?: boolean | undefined;
            ctrl?: boolean | undefined;
            alt?: boolean | undefined;
        }, ...args: unknown[]) => void) | undefined;
        onMouse?: ((args_0: {
            button: string;
            action: string;
            x: number;
            y: number;
        }, ...args: unknown[]) => void) | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        label?: string | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        role?: "button" | "textbox" | "checkbox" | "listbox" | "progressbar" | "radio" | "option" | "menu" | "menuitem" | "dialog" | "alert" | "status" | "slider" | undefined;
        description?: string | undefined;
        keyboardShortcut?: string | undefined;
        orientation?: "horizontal" | "vertical" | undefined;
        activeIndex?: number | undefined;
        showDescriptions?: boolean | undefined;
        clickable?: boolean | undefined;
        onStepClick?: ((args_0: number, ...args: unknown[]) => void) | undefined;
    }>;
};
/**
 * Component prop types derived from Zod schemas
 */
export type ZodBaseProps = z.infer<typeof BasePropsSchema>;
export type ZodButtonProps = z.infer<typeof ButtonPropsSchema>;
export type ZodBoxProps = z.infer<typeof BoxPropsSchema>;
export type ZodTextProps = z.infer<typeof TextPropsSchema>;
export type ZodInputProps = z.infer<typeof InputPropsSchema>;
export type ZodHeadingProps = z.infer<typeof HeadingPropsSchema>;
export type ZodProgressBarProps = z.infer<typeof ProgressBarPropsSchema>;
export type ZodBadgeProps = z.infer<typeof BadgePropsSchema>;
export type ZodSpinnerProps = z.infer<typeof SpinnerPropsSchema>;
export type ZodTableProps = z.infer<typeof TablePropsSchema>;
export type ZodModalProps = z.infer<typeof ModalPropsSchema>;
export type ZodFormProps = z.infer<typeof FormPropsSchema>;
export type ZodListProps = z.infer<typeof ListPropsSchema>;
export type ZodStepperProps = z.infer<typeof StepperPropsSchema>;
/**
 * Component-specific helper types
 */
export type TableColumn = z.infer<typeof TableColumnSchema>;
export type FormField = z.infer<typeof FormFieldSchema>;
export type Step = z.infer<typeof StepSchema>;
export type ValidationResult = z.infer<typeof ValidationResultSchema>;
export type KeyboardEvent = z.infer<typeof KeyboardEventSchema>;
export type MouseEvent = z.infer<typeof MouseEventSchema>;
/**
 * Fundamental system types
 */
export type ComponentVariant = z.infer<typeof ComponentVariantSchema>;
export type ComponentSize = z.infer<typeof ComponentSizeSchema>;
export type ComponentState = z.infer<typeof ComponentStateSchema>;
export type TerminalPosition = z.infer<typeof PositionSchema>;
export type PaddingConfig = z.infer<typeof PaddingSchema>;
export type ColorValue = z.infer<typeof ColorSchema>;
export type BorderStyle = z.infer<typeof BorderStyleSchema>;
export type TextStyle = z.infer<typeof TextStyleSchema>;
export type AnimationType = z.infer<typeof AnimationTypeSchema>;
export type AriaRole = z.infer<typeof AriaRoleSchema>;
/**
 * Schema validation utility type
 */
export type SchemaValidationResult<T> = {
    success: true;
    data: T;
} | {
    success: false;
    errors: z.ZodError;
};
/**
 * Component schema lookup type
 */
export type ComponentSchemaName = keyof typeof BaseSchemas;
/**
 * Get component props type from schema name
 */
export type GetComponentProps<T extends ComponentSchemaName> = z.infer<typeof BaseSchemas[T]>;
/**
 * Utility function for schema validation with proper typing
 */
export declare function validateComponentProps<T extends ComponentSchemaName>(schemaName: T, props: unknown): SchemaValidationResult<GetComponentProps<T>>;
//# sourceMappingURL=schemas.d.ts.map