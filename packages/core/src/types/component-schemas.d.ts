import { z } from "zod";
export declare const BoxSchema: z.ZodObject<{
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
} & {
    content: z.ZodOptional<z.ZodString>;
    label: z.ZodOptional<z.ZodString>;
    scrollable: z.ZodOptional<z.ZodBoolean>;
    alwaysScroll: z.ZodOptional<z.ZodBoolean>;
    scrollableOptions: z.ZodOptional<z.ZodObject<{
        scrollbar: z.ZodOptional<z.ZodObject<{
            ch: z.ZodOptional<z.ZodString>;
            style: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        }, "strip", z.ZodTypeAny, {
            style?: Record<string, any> | undefined;
            ch?: string | undefined;
        }, {
            style?: Record<string, any> | undefined;
            ch?: string | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        scrollbar?: {
            style?: Record<string, any> | undefined;
            ch?: string | undefined;
        } | undefined;
    }, {
        scrollbar?: {
            style?: Record<string, any> | undefined;
            ch?: string | undefined;
        } | undefined;
    }>>;
}, "strict", z.ZodTypeAny, {
    focusable: boolean;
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
    content?: string | undefined;
    alwaysScroll?: boolean | undefined;
    scrollableOptions?: {
        scrollbar?: {
            style?: Record<string, any> | undefined;
            ch?: string | undefined;
        } | undefined;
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
    label?: string | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    content?: string | undefined;
    alwaysScroll?: boolean | undefined;
    scrollableOptions?: {
        scrollbar?: {
            style?: Record<string, any> | undefined;
            ch?: string | undefined;
        } | undefined;
    } | undefined;
}>;
export declare const FlexSchema: z.ZodObject<{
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
    direction: z.ZodOptional<z.ZodEnum<["row", "column", "row-reverse", "column-reverse"]>>;
    wrap: z.ZodOptional<z.ZodBoolean>;
    justify: z.ZodOptional<z.ZodEnum<["start", "end", "center", "between", "around", "evenly"]>>;
    align: z.ZodOptional<z.ZodEnum<["start", "end", "center", "baseline", "stretch"]>>;
    gap: z.ZodOptional<z.ZodNumber>;
    children: z.ZodOptional<z.ZodArray<z.ZodAny, "many">>;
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
    align?: "center" | "start" | "end" | "stretch" | "baseline" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    children?: any[] | undefined;
    wrap?: boolean | undefined;
    direction?: "row" | "column" | "row-reverse" | "column-reverse" | undefined;
    justify?: "center" | "start" | "end" | "between" | "around" | "evenly" | undefined;
    gap?: number | undefined;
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
    align?: "center" | "start" | "end" | "stretch" | "baseline" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    children?: any[] | undefined;
    wrap?: boolean | undefined;
    direction?: "row" | "column" | "row-reverse" | "column-reverse" | undefined;
    justify?: "center" | "start" | "end" | "between" | "around" | "evenly" | undefined;
    gap?: number | undefined;
}>;
export declare const GridSchema: z.ZodObject<{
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
    columns: z.ZodOptional<z.ZodNumber>;
    rows: z.ZodOptional<z.ZodNumber>;
    gap: z.ZodOptional<z.ZodNumber>;
    children: z.ZodOptional<z.ZodArray<z.ZodAny, "many">>;
    autoFit: z.ZodOptional<z.ZodBoolean>;
    autoFill: z.ZodOptional<z.ZodBoolean>;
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
    rows?: number | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    children?: any[] | undefined;
    columns?: number | undefined;
    gap?: number | undefined;
    autoFit?: boolean | undefined;
    autoFill?: boolean | undefined;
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
    rows?: number | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    children?: any[] | undefined;
    columns?: number | undefined;
    gap?: number | undefined;
    autoFit?: boolean | undefined;
    autoFill?: boolean | undefined;
}>;
export declare const StackSchema: z.ZodObject<{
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
    direction: z.ZodOptional<z.ZodEnum<["vertical", "horizontal"]>>;
    spacing: z.ZodOptional<z.ZodNumber>;
    align: z.ZodOptional<z.ZodEnum<["start", "center", "end", "stretch"]>>;
    justify: z.ZodOptional<z.ZodEnum<["start", "center", "end", "between", "around"]>>;
    children: z.ZodOptional<z.ZodArray<z.ZodAny, "many">>;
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
    spacing?: number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    align?: "center" | "start" | "end" | "stretch" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    children?: any[] | undefined;
    direction?: "horizontal" | "vertical" | undefined;
    justify?: "center" | "start" | "end" | "between" | "around" | undefined;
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
    spacing?: number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    align?: "center" | "start" | "end" | "stretch" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    children?: any[] | undefined;
    direction?: "horizontal" | "vertical" | undefined;
    justify?: "center" | "start" | "end" | "between" | "around" | undefined;
}>;
export declare const TextSchema: z.ZodObject<{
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
    content: z.ZodOptional<z.ZodString>;
    align: z.ZodOptional<z.ZodEnum<["left", "center", "right"]>>;
    wrap: z.ZodOptional<z.ZodBoolean>;
    shrink: z.ZodOptional<z.ZodBoolean>;
    bold: z.ZodOptional<z.ZodBoolean>;
    italic: z.ZodOptional<z.ZodBoolean>;
    underline: z.ZodOptional<z.ZodBoolean>;
    blink: z.ZodOptional<z.ZodBoolean>;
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
    bold?: boolean | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    align?: "center" | "left" | "right" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    underline?: boolean | undefined;
    blink?: boolean | undefined;
    content?: string | undefined;
    wrap?: boolean | undefined;
    shrink?: boolean | undefined;
    italic?: boolean | undefined;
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
    bold?: boolean | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    align?: "center" | "left" | "right" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    underline?: boolean | undefined;
    blink?: boolean | undefined;
    content?: string | undefined;
    wrap?: boolean | undefined;
    shrink?: boolean | undefined;
    italic?: boolean | undefined;
}>;
export declare const HeadingSchema: z.ZodObject<{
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
    text: z.ZodOptional<z.ZodString>;
    level: z.ZodOptional<z.ZodEnum<["1", "2", "3", "4", "5", "6"]>>;
    align: z.ZodOptional<z.ZodEnum<["left", "center", "right"]>>;
    color: z.ZodOptional<z.ZodString>;
    bold: z.ZodOptional<z.ZodBoolean>;
}, "strict", z.ZodTypeAny, {
    focusable: boolean;
    scrollable: boolean;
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
    bold?: boolean | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    color?: string | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    align?: "center" | "left" | "right" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    level?: "1" | "2" | "3" | "4" | "5" | "6" | undefined;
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
    bold?: boolean | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    color?: string | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    align?: "center" | "left" | "right" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    level?: "1" | "2" | "3" | "4" | "5" | "6" | undefined;
}>;
export declare const ParagraphSchema: z.ZodObject<{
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
    text: z.ZodOptional<z.ZodString>;
    align: z.ZodOptional<z.ZodEnum<["left", "center", "right", "justify"]>>;
    lineHeight: z.ZodOptional<z.ZodNumber>;
    indent: z.ZodOptional<z.ZodNumber>;
    wrap: z.ZodOptional<z.ZodBoolean>;
}, "strict", z.ZodTypeAny, {
    focusable: boolean;
    scrollable: boolean;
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
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    align?: "center" | "left" | "right" | "justify" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    wrap?: boolean | undefined;
    lineHeight?: number | undefined;
    indent?: number | undefined;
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
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    align?: "center" | "left" | "right" | "justify" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    wrap?: boolean | undefined;
    lineHeight?: number | undefined;
    indent?: number | undefined;
}>;
export declare const AvatarSchema: z.ZodObject<{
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
} & {
    initials: z.ZodString;
    size: z.ZodOptional<z.ZodEnum<["sm", "md", "lg"]>>;
}, "strict", z.ZodTypeAny, {
    focusable: boolean;
    scrollable: boolean;
    initials: string;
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
    size?: "sm" | "md" | "lg" | undefined;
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
    initials: string;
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
    size?: "sm" | "md" | "lg" | undefined;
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
export declare const ButtonSchema: z.ZodObject<{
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
} & {
    text: z.ZodOptional<z.ZodString>;
    onClick: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    disabled: z.ZodOptional<z.ZodBoolean>;
    loading: z.ZodOptional<z.ZodBoolean>;
    loadingText: z.ZodOptional<z.ZodString>;
    icon: z.ZodOptional<z.ZodString>;
    iconPosition: z.ZodOptional<z.ZodEnum<["left", "right"]>>;
    fullWidth: z.ZodOptional<z.ZodBoolean>;
    pressed: z.ZodOptional<z.ZodBoolean>;
    hover: z.ZodOptional<z.ZodBoolean>;
}, "strict", z.ZodTypeAny, {
    focusable: boolean;
    scrollable: boolean;
    text?: string | undefined;
    loading?: boolean | undefined;
    left?: string | number | undefined;
    right?: string | number | undefined;
    top?: string | number | undefined;
    bottom?: string | number | undefined;
    bg?: string | number | undefined;
    hover?: boolean | undefined;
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
    onClick?: ((...args: unknown[]) => void) | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    icon?: string | undefined;
    iconPosition?: "left" | "right" | undefined;
    fullWidth?: boolean | undefined;
    pressed?: boolean | undefined;
}, {
    text?: string | undefined;
    loading?: boolean | undefined;
    left?: string | number | undefined;
    right?: string | number | undefined;
    top?: string | number | undefined;
    bottom?: string | number | undefined;
    bg?: string | number | undefined;
    hover?: boolean | undefined;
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
    loadingText?: string | undefined;
    onClick?: ((...args: unknown[]) => void) | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    icon?: string | undefined;
    iconPosition?: "left" | "right" | undefined;
    fullWidth?: boolean | undefined;
    pressed?: boolean | undefined;
}>;
export declare const TextInputSchema: z.ZodObject<{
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
    placeholder: z.ZodOptional<z.ZodString>;
    password: z.ZodOptional<z.ZodBoolean>;
    multiline: z.ZodOptional<z.ZodBoolean>;
    maxLength: z.ZodOptional<z.ZodNumber>;
    minLength: z.ZodOptional<z.ZodNumber>;
    required: z.ZodOptional<z.ZodBoolean>;
    pattern: z.ZodOptional<z.ZodString>;
    onChange: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodString], z.ZodUnknown>, z.ZodVoid>>;
    onSubmit: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodString], z.ZodUnknown>, z.ZodVoid>>;
    onFocus: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    onBlur: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    onKeyPress: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodString, z.ZodAny], z.ZodUnknown>, z.ZodVoid>>;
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
    password?: boolean | undefined;
    onFocus?: ((...args: unknown[]) => void) | undefined;
    onBlur?: ((...args: unknown[]) => void) | undefined;
    value?: string | undefined;
    placeholder?: string | undefined;
    maxLength?: number | undefined;
    multiline?: boolean | undefined;
    onChange?: ((args_0: string, ...args: unknown[]) => void) | undefined;
    onSubmit?: ((args_0: string, ...args: unknown[]) => void) | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    required?: boolean | undefined;
    minLength?: number | undefined;
    pattern?: string | undefined;
    onKeyPress?: ((args_0: string, args_1: any, ...args: unknown[]) => void) | undefined;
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
    onFocus?: ((...args: unknown[]) => void) | undefined;
    onBlur?: ((...args: unknown[]) => void) | undefined;
    value?: string | undefined;
    placeholder?: string | undefined;
    maxLength?: number | undefined;
    multiline?: boolean | undefined;
    onChange?: ((args_0: string, ...args: unknown[]) => void) | undefined;
    onSubmit?: ((args_0: string, ...args: unknown[]) => void) | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    required?: boolean | undefined;
    minLength?: number | undefined;
    pattern?: string | undefined;
    onKeyPress?: ((args_0: string, args_1: any, ...args: unknown[]) => void) | undefined;
}>;
export declare const TextareaSchema: z.ZodObject<{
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
    placeholder: z.ZodOptional<z.ZodString>;
    rows: z.ZodOptional<z.ZodNumber>;
    cols: z.ZodOptional<z.ZodNumber>;
    maxLength: z.ZodOptional<z.ZodNumber>;
    minLength: z.ZodOptional<z.ZodNumber>;
    readonly: z.ZodOptional<z.ZodBoolean>;
    resize: z.ZodOptional<z.ZodEnum<["none", "both", "horizontal", "vertical"]>>;
    onChange: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodString], z.ZodUnknown>, z.ZodVoid>>;
    onFocus: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    onBlur: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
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
    onFocus?: ((...args: unknown[]) => void) | undefined;
    onBlur?: ((...args: unknown[]) => void) | undefined;
    value?: string | undefined;
    placeholder?: string | undefined;
    maxLength?: number | undefined;
    readonly?: boolean | undefined;
    rows?: number | undefined;
    onChange?: ((args_0: string, ...args: unknown[]) => void) | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    resize?: "none" | "horizontal" | "vertical" | "both" | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    minLength?: number | undefined;
    cols?: number | undefined;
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
    onFocus?: ((...args: unknown[]) => void) | undefined;
    onBlur?: ((...args: unknown[]) => void) | undefined;
    value?: string | undefined;
    placeholder?: string | undefined;
    maxLength?: number | undefined;
    readonly?: boolean | undefined;
    rows?: number | undefined;
    onChange?: ((args_0: string, ...args: unknown[]) => void) | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    resize?: "none" | "horizontal" | "vertical" | "both" | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    minLength?: number | undefined;
    cols?: number | undefined;
}>;
export declare const SelectSchema: z.ZodObject<{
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
    options: z.ZodUnion<[z.ZodArray<z.ZodString, "many">, z.ZodArray<z.ZodObject<{
        value: z.ZodString;
        label: z.ZodString;
        disabled: z.ZodOptional<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        value: string;
        label: string;
        disabled?: boolean | undefined;
    }, {
        value: string;
        label: string;
        disabled?: boolean | undefined;
    }>, "many">]>;
    value: z.ZodOptional<z.ZodString>;
    placeholder: z.ZodOptional<z.ZodString>;
    multiple: z.ZodOptional<z.ZodBoolean>;
    searchable: z.ZodOptional<z.ZodBoolean>;
    clearable: z.ZodOptional<z.ZodBoolean>;
    onChange: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodString], z.ZodUnknown>, z.ZodVoid>>;
    onFocus: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    onBlur: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
}, "strict", z.ZodTypeAny, {
    focusable: boolean;
    scrollable: boolean;
    options: string[] | {
        value: string;
        label: string;
        disabled?: boolean | undefined;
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
    onFocus?: ((...args: unknown[]) => void) | undefined;
    onBlur?: ((...args: unknown[]) => void) | undefined;
    value?: string | undefined;
    placeholder?: string | undefined;
    onChange?: ((args_0: string, ...args: unknown[]) => void) | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    multiple?: boolean | undefined;
    searchable?: boolean | undefined;
    clearable?: boolean | undefined;
}, {
    options: string[] | {
        value: string;
        label: string;
        disabled?: boolean | undefined;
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
    onFocus?: ((...args: unknown[]) => void) | undefined;
    onBlur?: ((...args: unknown[]) => void) | undefined;
    value?: string | undefined;
    placeholder?: string | undefined;
    onChange?: ((args_0: string, ...args: unknown[]) => void) | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    multiple?: boolean | undefined;
    searchable?: boolean | undefined;
    clearable?: boolean | undefined;
}>;
export declare const CheckboxSchema: z.ZodObject<{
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
} & {
    checked: z.ZodOptional<z.ZodBoolean>;
    label: z.ZodOptional<z.ZodString>;
    disabled: z.ZodOptional<z.ZodBoolean>;
    indeterminate: z.ZodOptional<z.ZodBoolean>;
    onChange: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodBoolean], z.ZodUnknown>, z.ZodVoid>>;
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
    onChange?: ((args_0: boolean, ...args: unknown[]) => void) | undefined;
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
    checked?: boolean | undefined;
    indeterminate?: boolean | undefined;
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
    onChange?: ((args_0: boolean, ...args: unknown[]) => void) | undefined;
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
    checked?: boolean | undefined;
    indeterminate?: boolean | undefined;
}>;
export declare const RadioGroupSchema: z.ZodObject<{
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
    options: z.ZodArray<z.ZodObject<{
        value: z.ZodString;
        label: z.ZodString;
        disabled: z.ZodOptional<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        value: string;
        label: string;
        disabled?: boolean | undefined;
    }, {
        value: string;
        label: string;
        disabled?: boolean | undefined;
    }>, "many">;
    value: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodString>;
    onChange: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodString], z.ZodUnknown>, z.ZodVoid>>;
}, "strict", z.ZodTypeAny, {
    focusable: boolean;
    scrollable: boolean;
    options: {
        value: string;
        label: string;
        disabled?: boolean | undefined;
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
    value?: string | undefined;
    onChange?: ((args_0: string, ...args: unknown[]) => void) | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    name?: string | undefined;
}, {
    options: {
        value: string;
        label: string;
        disabled?: boolean | undefined;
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
    value?: string | undefined;
    onChange?: ((args_0: string, ...args: unknown[]) => void) | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    name?: string | undefined;
}>;
export declare const ProgressBarSchema: z.ZodObject<{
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
} & {
    value: z.ZodNumber;
    max: z.ZodOptional<z.ZodNumber>;
    min: z.ZodOptional<z.ZodNumber>;
    label: z.ZodOptional<z.ZodString>;
    showPercentage: z.ZodOptional<z.ZodBoolean>;
    animated: z.ZodOptional<z.ZodBoolean>;
    striped: z.ZodOptional<z.ZodBoolean>;
    color: z.ZodOptional<z.ZodString>;
    size: z.ZodOptional<z.ZodEnum<["xs", "sm", "md", "lg", "xl"]>>;
}, "strict", z.ZodTypeAny, {
    focusable: boolean;
    scrollable: boolean;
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
    color?: string | undefined;
    label?: string | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    max?: number | undefined;
    showPercentage?: boolean | undefined;
    animated?: boolean | undefined;
    min?: number | undefined;
    striped?: boolean | undefined;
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
    color?: string | undefined;
    label?: string | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    max?: number | undefined;
    showPercentage?: boolean | undefined;
    animated?: boolean | undefined;
    min?: number | undefined;
    striped?: boolean | undefined;
}>;
export declare const SpinnerSchema: z.ZodObject<{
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
} & {
    type: z.ZodOptional<z.ZodEnum<["dots", "bars", "spinner", "pulse", "ring"]>>;
    speed: z.ZodOptional<z.ZodNumber>;
    text: z.ZodOptional<z.ZodString>;
    size: z.ZodOptional<z.ZodEnum<["xs", "sm", "md", "lg", "xl"]>>;
    color: z.ZodOptional<z.ZodString>;
}, "strict", z.ZodTypeAny, {
    focusable: boolean;
    scrollable: boolean;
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
    type?: "pulse" | "ring" | "dots" | "bars" | "spinner" | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    color?: string | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    speed?: number | undefined;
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
    type?: "pulse" | "ring" | "dots" | "bars" | "spinner" | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    color?: string | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    speed?: number | undefined;
}>;
export declare const BadgeSchema: z.ZodObject<{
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
} & {
    text: z.ZodString;
    variant: z.ZodOptional<z.ZodEnum<["default", "primary", "secondary", "destructive", "outline", "ghost", "link", "success", "warning", "error", "info"]>>;
    size: z.ZodOptional<z.ZodEnum<["xs", "sm", "md", "lg", "xl"]>>;
    color: z.ZodOptional<z.ZodString>;
    rounded: z.ZodOptional<z.ZodBoolean>;
    dot: z.ZodOptional<z.ZodBoolean>;
}, "strict", z.ZodTypeAny, {
    text: string;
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
    rounded?: boolean | undefined;
    color?: string | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    dot?: boolean | undefined;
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
    rounded?: boolean | undefined;
    color?: string | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    dot?: boolean | undefined;
}>;
export declare const StatusIndicatorSchema: z.ZodObject<{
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
} & {
    status: z.ZodEnum<["idle", "running", "success", "warning", "error"]>;
    text: z.ZodOptional<z.ZodString>;
    animated: z.ZodOptional<z.ZodBoolean>;
    size: z.ZodOptional<z.ZodEnum<["xs", "sm", "md", "lg", "xl"]>>;
}, "strict", z.ZodTypeAny, {
    focusable: boolean;
    scrollable: boolean;
    status: "success" | "warning" | "error" | "idle" | "running";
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
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    animated?: boolean | undefined;
}, {
    status: "success" | "warning" | "error" | "idle" | "running";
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
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    animated?: boolean | undefined;
}>;
export declare const TableSchema: z.ZodObject<{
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
    headers: z.ZodArray<z.ZodString, "many">;
    rows: z.ZodArray<z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodNumber]>, "many">, "many">;
    sortable: z.ZodOptional<z.ZodBoolean>;
    selectable: z.ZodOptional<z.ZodBoolean>;
    pagination: z.ZodOptional<z.ZodBoolean>;
    pageSize: z.ZodOptional<z.ZodNumber>;
    currentPage: z.ZodOptional<z.ZodNumber>;
    onRowSelect: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodNumber], z.ZodUnknown>, z.ZodVoid>>;
    onSort: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodString, z.ZodEnum<["asc", "desc"]>], z.ZodUnknown>, z.ZodVoid>>;
    onPageChange: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodNumber], z.ZodUnknown>, z.ZodVoid>>;
}, "strict", z.ZodTypeAny, {
    focusable: boolean;
    scrollable: boolean;
    rows: (string | number)[][];
    headers: string[];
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
    selectable?: boolean | undefined;
    sortable?: boolean | undefined;
    onRowSelect?: ((args_0: number, ...args: unknown[]) => void) | undefined;
    onSort?: ((args_0: string, args_1: "asc" | "desc", ...args: unknown[]) => void) | undefined;
    pagination?: boolean | undefined;
    pageSize?: number | undefined;
    currentPage?: number | undefined;
    onPageChange?: ((args_0: number, ...args: unknown[]) => void) | undefined;
}, {
    rows: (string | number)[][];
    headers: string[];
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
    selectable?: boolean | undefined;
    sortable?: boolean | undefined;
    onRowSelect?: ((args_0: number, ...args: unknown[]) => void) | undefined;
    onSort?: ((args_0: string, args_1: "asc" | "desc", ...args: unknown[]) => void) | undefined;
    pagination?: boolean | undefined;
    pageSize?: number | undefined;
    currentPage?: number | undefined;
    onPageChange?: ((args_0: number, ...args: unknown[]) => void) | undefined;
}>;
export declare const TreeSchema: z.ZodObject<{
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
    data: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        label: z.ZodString;
        children: z.ZodOptional<z.ZodArray<z.ZodAny, "many">>;
        expanded: z.ZodOptional<z.ZodBoolean>;
        selected: z.ZodOptional<z.ZodBoolean>;
        disabled: z.ZodOptional<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        label: string;
        disabled?: boolean | undefined;
        selected?: boolean | undefined;
        children?: any[] | undefined;
        expanded?: boolean | undefined;
    }, {
        id: string;
        label: string;
        disabled?: boolean | undefined;
        selected?: boolean | undefined;
        children?: any[] | undefined;
        expanded?: boolean | undefined;
    }>, "many">;
    selectable: z.ZodOptional<z.ZodBoolean>;
    multiSelect: z.ZodOptional<z.ZodBoolean>;
    expandable: z.ZodOptional<z.ZodBoolean>;
    onNodeSelect: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodString], z.ZodUnknown>, z.ZodVoid>>;
    onNodeExpand: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodString, z.ZodBoolean], z.ZodUnknown>, z.ZodVoid>>;
}, "strict", z.ZodTypeAny, {
    focusable: boolean;
    scrollable: boolean;
    data: {
        id: string;
        label: string;
        disabled?: boolean | undefined;
        selected?: boolean | undefined;
        children?: any[] | undefined;
        expanded?: boolean | undefined;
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
    multiSelect?: boolean | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    selectable?: boolean | undefined;
    expandable?: boolean | undefined;
    onNodeSelect?: ((args_0: string, ...args: unknown[]) => void) | undefined;
    onNodeExpand?: ((args_0: string, args_1: boolean, ...args: unknown[]) => void) | undefined;
}, {
    data: {
        id: string;
        label: string;
        disabled?: boolean | undefined;
        selected?: boolean | undefined;
        children?: any[] | undefined;
        expanded?: boolean | undefined;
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
    multiSelect?: boolean | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    selectable?: boolean | undefined;
    expandable?: boolean | undefined;
    onNodeSelect?: ((args_0: string, ...args: unknown[]) => void) | undefined;
    onNodeExpand?: ((args_0: string, args_1: boolean, ...args: unknown[]) => void) | undefined;
}>;
export declare const ListSchema: z.ZodObject<{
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
    items: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        label: z.ZodString;
        value: z.ZodOptional<z.ZodAny>;
        disabled: z.ZodOptional<z.ZodBoolean>;
        selected: z.ZodOptional<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        label: string;
        disabled?: boolean | undefined;
        selected?: boolean | undefined;
        value?: any;
    }, {
        id: string;
        label: string;
        disabled?: boolean | undefined;
        selected?: boolean | undefined;
        value?: any;
    }>, "many">;
    selectable: z.ZodOptional<z.ZodBoolean>;
    multiSelect: z.ZodOptional<z.ZodBoolean>;
    searchable: z.ZodOptional<z.ZodBoolean>;
    onItemSelect: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodString], z.ZodUnknown>, z.ZodVoid>>;
    onItemClick: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodString], z.ZodUnknown>, z.ZodVoid>>;
}, "strict", z.ZodTypeAny, {
    focusable: boolean;
    scrollable: boolean;
    items: {
        id: string;
        label: string;
        disabled?: boolean | undefined;
        selected?: boolean | undefined;
        value?: any;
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
    multiSelect?: boolean | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    selectable?: boolean | undefined;
    searchable?: boolean | undefined;
    onItemSelect?: ((args_0: string, ...args: unknown[]) => void) | undefined;
    onItemClick?: ((args_0: string, ...args: unknown[]) => void) | undefined;
}, {
    items: {
        id: string;
        label: string;
        disabled?: boolean | undefined;
        selected?: boolean | undefined;
        value?: any;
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
    multiSelect?: boolean | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    selectable?: boolean | undefined;
    searchable?: boolean | undefined;
    onItemSelect?: ((args_0: string, ...args: unknown[]) => void) | undefined;
    onItemClick?: ((args_0: string, ...args: unknown[]) => void) | undefined;
}>;
export declare const ModalSchema: z.ZodObject<{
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
} & {
    title: z.ZodString;
    content: z.ZodOptional<z.ZodString>;
    show: z.ZodOptional<z.ZodBoolean>;
    closable: z.ZodOptional<z.ZodBoolean>;
    backdrop: z.ZodOptional<z.ZodBoolean>;
    size: z.ZodOptional<z.ZodEnum<["sm", "md", "lg", "xl", "full"]>>;
    onClose: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    onConfirm: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    onCancel: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
}, "strict", z.ZodTypeAny, {
    focusable: boolean;
    scrollable: boolean;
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
    size?: "sm" | "md" | "lg" | "xl" | "full" | undefined;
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
    show?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    content?: string | undefined;
    closable?: boolean | undefined;
    onClose?: ((...args: unknown[]) => void) | undefined;
    onConfirm?: ((...args: unknown[]) => void) | undefined;
    onCancel?: ((...args: unknown[]) => void) | undefined;
    backdrop?: boolean | undefined;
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
    size?: "sm" | "md" | "lg" | "xl" | "full" | undefined;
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
    show?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    content?: string | undefined;
    closable?: boolean | undefined;
    onClose?: ((...args: unknown[]) => void) | undefined;
    onConfirm?: ((...args: unknown[]) => void) | undefined;
    onCancel?: ((...args: unknown[]) => void) | undefined;
    backdrop?: boolean | undefined;
}>;
export declare const TooltipSchema: z.ZodObject<{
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
} & {
    content: z.ZodString;
    position: z.ZodOptional<z.ZodEnum<["top", "bottom", "left", "right"]>>;
    show: z.ZodOptional<z.ZodBoolean>;
    delay: z.ZodOptional<z.ZodNumber>;
    duration: z.ZodOptional<z.ZodNumber>;
    arrow: z.ZodOptional<z.ZodBoolean>;
    theme: z.ZodOptional<z.ZodEnum<["light", "dark"]>>;
}, "strict", z.ZodTypeAny, {
    focusable: boolean;
    scrollable: boolean;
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
    theme?: "light" | "dark" | undefined;
    duration?: number | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    show?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    position?: "left" | "right" | "top" | "bottom" | undefined;
    delay?: number | undefined;
    arrow?: boolean | undefined;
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
    theme?: "light" | "dark" | undefined;
    duration?: number | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    show?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    position?: "left" | "right" | "top" | "bottom" | undefined;
    delay?: number | undefined;
    arrow?: boolean | undefined;
}>;
export declare const ToastSchema: z.ZodObject<{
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
    message: z.ZodString;
    type: z.ZodOptional<z.ZodEnum<["success", "error", "warning", "info"]>>;
    duration: z.ZodOptional<z.ZodNumber>;
    closable: z.ZodOptional<z.ZodBoolean>;
    position: z.ZodOptional<z.ZodEnum<["top", "bottom", "top-left", "top-right", "bottom-left", "bottom-right"]>>;
    onClose: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
}, "strict", z.ZodTypeAny, {
    message: string;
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
    type?: "success" | "warning" | "error" | "info" | undefined;
    duration?: number | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    closable?: boolean | undefined;
    onClose?: ((...args: unknown[]) => void) | undefined;
    position?: "top" | "bottom" | "top-left" | "top-right" | "bottom-left" | "bottom-right" | undefined;
}, {
    message: string;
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
    type?: "success" | "warning" | "error" | "info" | undefined;
    duration?: number | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    closable?: boolean | undefined;
    onClose?: ((...args: unknown[]) => void) | undefined;
    position?: "top" | "bottom" | "top-left" | "top-right" | "bottom-left" | "bottom-right" | undefined;
}>;
export declare const TabsSchema: z.ZodObject<{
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
    tabs: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        label: z.ZodString;
        content: z.ZodOptional<z.ZodAny>;
        disabled: z.ZodOptional<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        label: string;
        disabled?: boolean | undefined;
        content?: any;
    }, {
        id: string;
        label: string;
        disabled?: boolean | undefined;
        content?: any;
    }>, "many">;
    activeTab: z.ZodOptional<z.ZodString>;
    orientation: z.ZodOptional<z.ZodEnum<["horizontal", "vertical"]>>;
    onTabChange: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodString], z.ZodUnknown>, z.ZodVoid>>;
}, "strict", z.ZodTypeAny, {
    focusable: boolean;
    scrollable: boolean;
    tabs: {
        id: string;
        label: string;
        disabled?: boolean | undefined;
        content?: any;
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
    orientation?: "horizontal" | "vertical" | undefined;
    activeTab?: string | undefined;
    onTabChange?: ((args_0: string, ...args: unknown[]) => void) | undefined;
}, {
    tabs: {
        id: string;
        label: string;
        disabled?: boolean | undefined;
        content?: any;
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
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    orientation?: "horizontal" | "vertical" | undefined;
    activeTab?: string | undefined;
    onTabChange?: ((args_0: string, ...args: unknown[]) => void) | undefined;
}>;
export declare const BreadcrumbSchema: z.ZodObject<{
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
    items: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        label: z.ZodString;
        href: z.ZodOptional<z.ZodString>;
        disabled: z.ZodOptional<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        label: string;
        disabled?: boolean | undefined;
        href?: string | undefined;
    }, {
        id: string;
        label: string;
        disabled?: boolean | undefined;
        href?: string | undefined;
    }>, "many">;
    separator: z.ZodOptional<z.ZodString>;
    onItemClick: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodString], z.ZodUnknown>, z.ZodVoid>>;
}, "strict", z.ZodTypeAny, {
    focusable: boolean;
    scrollable: boolean;
    items: {
        id: string;
        label: string;
        disabled?: boolean | undefined;
        href?: string | undefined;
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
    onItemClick?: ((args_0: string, ...args: unknown[]) => void) | undefined;
    separator?: string | undefined;
}, {
    items: {
        id: string;
        label: string;
        disabled?: boolean | undefined;
        href?: string | undefined;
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
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    onItemClick?: ((args_0: string, ...args: unknown[]) => void) | undefined;
    separator?: string | undefined;
}>;
export declare const MenuSchema: z.ZodObject<{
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
    items: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        label: z.ZodString;
        icon: z.ZodOptional<z.ZodString>;
        disabled: z.ZodOptional<z.ZodBoolean>;
        children: z.ZodOptional<z.ZodArray<z.ZodAny, "many">>;
        action: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        label: string;
        disabled?: boolean | undefined;
        action?: ((...args: unknown[]) => void) | undefined;
        children?: any[] | undefined;
        icon?: string | undefined;
    }, {
        id: string;
        label: string;
        disabled?: boolean | undefined;
        action?: ((...args: unknown[]) => void) | undefined;
        children?: any[] | undefined;
        icon?: string | undefined;
    }>, "many">;
    orientation: z.ZodOptional<z.ZodEnum<["horizontal", "vertical"]>>;
    onItemClick: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodString], z.ZodUnknown>, z.ZodVoid>>;
}, "strict", z.ZodTypeAny, {
    focusable: boolean;
    scrollable: boolean;
    items: {
        id: string;
        label: string;
        disabled?: boolean | undefined;
        action?: ((...args: unknown[]) => void) | undefined;
        children?: any[] | undefined;
        icon?: string | undefined;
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
    orientation?: "horizontal" | "vertical" | undefined;
    onItemClick?: ((args_0: string, ...args: unknown[]) => void) | undefined;
}, {
    items: {
        id: string;
        label: string;
        disabled?: boolean | undefined;
        action?: ((...args: unknown[]) => void) | undefined;
        children?: any[] | undefined;
        icon?: string | undefined;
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
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    orientation?: "horizontal" | "vertical" | undefined;
    onItemClick?: ((args_0: string, ...args: unknown[]) => void) | undefined;
}>;
export declare const DividerSchema: z.ZodObject<{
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
} & {
    orientation: z.ZodOptional<z.ZodEnum<["horizontal", "vertical"]>>;
    text: z.ZodOptional<z.ZodString>;
    color: z.ZodOptional<z.ZodString>;
    style: z.ZodOptional<z.ZodEnum<["solid", "dashed", "dotted"]>>;
}, "strict", z.ZodTypeAny, {
    focusable: boolean;
    scrollable: boolean;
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
    style?: "solid" | "dashed" | "dotted" | undefined;
    animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
    theme?: any;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    color?: string | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    orientation?: "horizontal" | "vertical" | undefined;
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
    style?: "solid" | "dashed" | "dotted" | undefined;
    animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
    theme?: any;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    color?: string | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    orientation?: "horizontal" | "vertical" | undefined;
}>;
export declare const CardSchema: z.ZodObject<{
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
    title: z.ZodOptional<z.ZodString>;
    subtitle: z.ZodOptional<z.ZodString>;
    content: z.ZodOptional<z.ZodString>;
    footer: z.ZodOptional<z.ZodString>;
    header: z.ZodOptional<z.ZodAny>;
    actions: z.ZodOptional<z.ZodArray<z.ZodAny, "many">>;
    hoverable: z.ZodOptional<z.ZodBoolean>;
    selectable: z.ZodOptional<z.ZodBoolean>;
    selected: z.ZodOptional<z.ZodBoolean>;
    onSelect: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodBoolean], z.ZodUnknown>, z.ZodVoid>>;
}, "strict", z.ZodTypeAny, {
    focusable: boolean;
    scrollable: boolean;
    left?: string | number | undefined;
    right?: string | number | undefined;
    top?: string | number | undefined;
    bottom?: string | number | undefined;
    bg?: string | number | undefined;
    disabled?: boolean | undefined;
    selected?: boolean | undefined;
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
    onSelect?: ((args_0: boolean, ...args: unknown[]) => void) | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    content?: string | undefined;
    selectable?: boolean | undefined;
    title?: string | undefined;
    subtitle?: string | undefined;
    footer?: string | undefined;
    header?: any;
    actions?: any[] | undefined;
    hoverable?: boolean | undefined;
}, {
    left?: string | number | undefined;
    right?: string | number | undefined;
    top?: string | number | undefined;
    bottom?: string | number | undefined;
    bg?: string | number | undefined;
    disabled?: boolean | undefined;
    selected?: boolean | undefined;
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
    onSelect?: ((args_0: boolean, ...args: unknown[]) => void) | undefined;
    responsive?: Record<string, any> | undefined;
    keys?: boolean | undefined;
    mouse?: boolean | undefined;
    width?: string | number | undefined;
    height?: string | number | undefined;
    borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
    blessedProps?: {
        style?: Record<string, any> | undefined;
    } | undefined;
    content?: string | undefined;
    selectable?: boolean | undefined;
    title?: string | undefined;
    subtitle?: string | undefined;
    footer?: string | undefined;
    header?: any;
    actions?: any[] | undefined;
    hoverable?: boolean | undefined;
}>;
export declare const PanelSchema: z.ZodObject<{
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
    title: z.ZodOptional<z.ZodString>;
    collapsible: z.ZodOptional<z.ZodBoolean>;
    collapsed: z.ZodOptional<z.ZodBoolean>;
    content: z.ZodOptional<z.ZodAny>;
    onToggle: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodBoolean], z.ZodUnknown>, z.ZodVoid>>;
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
    content?: any;
    title?: string | undefined;
    collapsible?: boolean | undefined;
    collapsed?: boolean | undefined;
    onToggle?: ((args_0: boolean, ...args: unknown[]) => void) | undefined;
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
    content?: any;
    title?: string | undefined;
    collapsible?: boolean | undefined;
    collapsed?: boolean | undefined;
    onToggle?: ((args_0: boolean, ...args: unknown[]) => void) | undefined;
}>;
export declare const ComponentSchemas: {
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
    } & {
        content: z.ZodOptional<z.ZodString>;
        label: z.ZodOptional<z.ZodString>;
        scrollable: z.ZodOptional<z.ZodBoolean>;
        alwaysScroll: z.ZodOptional<z.ZodBoolean>;
        scrollableOptions: z.ZodOptional<z.ZodObject<{
            scrollbar: z.ZodOptional<z.ZodObject<{
                ch: z.ZodOptional<z.ZodString>;
                style: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
            }, "strip", z.ZodTypeAny, {
                style?: Record<string, any> | undefined;
                ch?: string | undefined;
            }, {
                style?: Record<string, any> | undefined;
                ch?: string | undefined;
            }>>;
        }, "strip", z.ZodTypeAny, {
            scrollbar?: {
                style?: Record<string, any> | undefined;
                ch?: string | undefined;
            } | undefined;
        }, {
            scrollbar?: {
                style?: Record<string, any> | undefined;
                ch?: string | undefined;
            } | undefined;
        }>>;
    }, "strict", z.ZodTypeAny, {
        focusable: boolean;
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
        content?: string | undefined;
        alwaysScroll?: boolean | undefined;
        scrollableOptions?: {
            scrollbar?: {
                style?: Record<string, any> | undefined;
                ch?: string | undefined;
            } | undefined;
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
        label?: string | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        content?: string | undefined;
        alwaysScroll?: boolean | undefined;
        scrollableOptions?: {
            scrollbar?: {
                style?: Record<string, any> | undefined;
                ch?: string | undefined;
            } | undefined;
        } | undefined;
    }>;
    readonly flex: z.ZodObject<{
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
        direction: z.ZodOptional<z.ZodEnum<["row", "column", "row-reverse", "column-reverse"]>>;
        wrap: z.ZodOptional<z.ZodBoolean>;
        justify: z.ZodOptional<z.ZodEnum<["start", "end", "center", "between", "around", "evenly"]>>;
        align: z.ZodOptional<z.ZodEnum<["start", "end", "center", "baseline", "stretch"]>>;
        gap: z.ZodOptional<z.ZodNumber>;
        children: z.ZodOptional<z.ZodArray<z.ZodAny, "many">>;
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
        align?: "center" | "start" | "end" | "stretch" | "baseline" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        children?: any[] | undefined;
        wrap?: boolean | undefined;
        direction?: "row" | "column" | "row-reverse" | "column-reverse" | undefined;
        justify?: "center" | "start" | "end" | "between" | "around" | "evenly" | undefined;
        gap?: number | undefined;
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
        align?: "center" | "start" | "end" | "stretch" | "baseline" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        children?: any[] | undefined;
        wrap?: boolean | undefined;
        direction?: "row" | "column" | "row-reverse" | "column-reverse" | undefined;
        justify?: "center" | "start" | "end" | "between" | "around" | "evenly" | undefined;
        gap?: number | undefined;
    }>;
    readonly grid: z.ZodObject<{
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
        columns: z.ZodOptional<z.ZodNumber>;
        rows: z.ZodOptional<z.ZodNumber>;
        gap: z.ZodOptional<z.ZodNumber>;
        children: z.ZodOptional<z.ZodArray<z.ZodAny, "many">>;
        autoFit: z.ZodOptional<z.ZodBoolean>;
        autoFill: z.ZodOptional<z.ZodBoolean>;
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
        rows?: number | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        children?: any[] | undefined;
        columns?: number | undefined;
        gap?: number | undefined;
        autoFit?: boolean | undefined;
        autoFill?: boolean | undefined;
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
        rows?: number | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        children?: any[] | undefined;
        columns?: number | undefined;
        gap?: number | undefined;
        autoFit?: boolean | undefined;
        autoFill?: boolean | undefined;
    }>;
    readonly stack: z.ZodObject<{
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
        direction: z.ZodOptional<z.ZodEnum<["vertical", "horizontal"]>>;
        spacing: z.ZodOptional<z.ZodNumber>;
        align: z.ZodOptional<z.ZodEnum<["start", "center", "end", "stretch"]>>;
        justify: z.ZodOptional<z.ZodEnum<["start", "center", "end", "between", "around"]>>;
        children: z.ZodOptional<z.ZodArray<z.ZodAny, "many">>;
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
        spacing?: number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        align?: "center" | "start" | "end" | "stretch" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        children?: any[] | undefined;
        direction?: "horizontal" | "vertical" | undefined;
        justify?: "center" | "start" | "end" | "between" | "around" | undefined;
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
        spacing?: number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        align?: "center" | "start" | "end" | "stretch" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        children?: any[] | undefined;
        direction?: "horizontal" | "vertical" | undefined;
        justify?: "center" | "start" | "end" | "between" | "around" | undefined;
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
        content: z.ZodOptional<z.ZodString>;
        align: z.ZodOptional<z.ZodEnum<["left", "center", "right"]>>;
        wrap: z.ZodOptional<z.ZodBoolean>;
        shrink: z.ZodOptional<z.ZodBoolean>;
        bold: z.ZodOptional<z.ZodBoolean>;
        italic: z.ZodOptional<z.ZodBoolean>;
        underline: z.ZodOptional<z.ZodBoolean>;
        blink: z.ZodOptional<z.ZodBoolean>;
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
        bold?: boolean | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        align?: "center" | "left" | "right" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        content?: string | undefined;
        wrap?: boolean | undefined;
        shrink?: boolean | undefined;
        italic?: boolean | undefined;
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
        bold?: boolean | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        align?: "center" | "left" | "right" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        underline?: boolean | undefined;
        blink?: boolean | undefined;
        content?: string | undefined;
        wrap?: boolean | undefined;
        shrink?: boolean | undefined;
        italic?: boolean | undefined;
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
        text: z.ZodOptional<z.ZodString>;
        level: z.ZodOptional<z.ZodEnum<["1", "2", "3", "4", "5", "6"]>>;
        align: z.ZodOptional<z.ZodEnum<["left", "center", "right"]>>;
        color: z.ZodOptional<z.ZodString>;
        bold: z.ZodOptional<z.ZodBoolean>;
    }, "strict", z.ZodTypeAny, {
        focusable: boolean;
        scrollable: boolean;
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
        bold?: boolean | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        color?: string | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        align?: "center" | "left" | "right" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        level?: "1" | "2" | "3" | "4" | "5" | "6" | undefined;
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
        bold?: boolean | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        color?: string | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        align?: "center" | "left" | "right" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        level?: "1" | "2" | "3" | "4" | "5" | "6" | undefined;
    }>;
    readonly paragraph: z.ZodObject<{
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
        text: z.ZodOptional<z.ZodString>;
        align: z.ZodOptional<z.ZodEnum<["left", "center", "right", "justify"]>>;
        lineHeight: z.ZodOptional<z.ZodNumber>;
        indent: z.ZodOptional<z.ZodNumber>;
        wrap: z.ZodOptional<z.ZodBoolean>;
    }, "strict", z.ZodTypeAny, {
        focusable: boolean;
        scrollable: boolean;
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
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        align?: "center" | "left" | "right" | "justify" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        wrap?: boolean | undefined;
        lineHeight?: number | undefined;
        indent?: number | undefined;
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
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        align?: "center" | "left" | "right" | "justify" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        wrap?: boolean | undefined;
        lineHeight?: number | undefined;
        indent?: number | undefined;
    }>;
    readonly avatar: z.ZodObject<{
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
    } & {
        initials: z.ZodString;
        size: z.ZodOptional<z.ZodEnum<["sm", "md", "lg"]>>;
    }, "strict", z.ZodTypeAny, {
        focusable: boolean;
        scrollable: boolean;
        initials: string;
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
        size?: "sm" | "md" | "lg" | undefined;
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
        initials: string;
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
        size?: "sm" | "md" | "lg" | undefined;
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
    } & {
        text: z.ZodOptional<z.ZodString>;
        onClick: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
        disabled: z.ZodOptional<z.ZodBoolean>;
        loading: z.ZodOptional<z.ZodBoolean>;
        loadingText: z.ZodOptional<z.ZodString>;
        icon: z.ZodOptional<z.ZodString>;
        iconPosition: z.ZodOptional<z.ZodEnum<["left", "right"]>>;
        fullWidth: z.ZodOptional<z.ZodBoolean>;
        pressed: z.ZodOptional<z.ZodBoolean>;
        hover: z.ZodOptional<z.ZodBoolean>;
    }, "strict", z.ZodTypeAny, {
        focusable: boolean;
        scrollable: boolean;
        text?: string | undefined;
        loading?: boolean | undefined;
        left?: string | number | undefined;
        right?: string | number | undefined;
        top?: string | number | undefined;
        bottom?: string | number | undefined;
        bg?: string | number | undefined;
        hover?: boolean | undefined;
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
        onClick?: ((...args: unknown[]) => void) | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        icon?: string | undefined;
        iconPosition?: "left" | "right" | undefined;
        fullWidth?: boolean | undefined;
        pressed?: boolean | undefined;
    }, {
        text?: string | undefined;
        loading?: boolean | undefined;
        left?: string | number | undefined;
        right?: string | number | undefined;
        top?: string | number | undefined;
        bottom?: string | number | undefined;
        bg?: string | number | undefined;
        hover?: boolean | undefined;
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
        loadingText?: string | undefined;
        onClick?: ((...args: unknown[]) => void) | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        icon?: string | undefined;
        iconPosition?: "left" | "right" | undefined;
        fullWidth?: boolean | undefined;
        pressed?: boolean | undefined;
    }>;
    readonly textInput: z.ZodObject<{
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
        placeholder: z.ZodOptional<z.ZodString>;
        password: z.ZodOptional<z.ZodBoolean>;
        multiline: z.ZodOptional<z.ZodBoolean>;
        maxLength: z.ZodOptional<z.ZodNumber>;
        minLength: z.ZodOptional<z.ZodNumber>;
        required: z.ZodOptional<z.ZodBoolean>;
        pattern: z.ZodOptional<z.ZodString>;
        onChange: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodString], z.ZodUnknown>, z.ZodVoid>>;
        onSubmit: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodString], z.ZodUnknown>, z.ZodVoid>>;
        onFocus: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
        onBlur: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
        onKeyPress: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodString, z.ZodAny], z.ZodUnknown>, z.ZodVoid>>;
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
        password?: boolean | undefined;
        onFocus?: ((...args: unknown[]) => void) | undefined;
        onBlur?: ((...args: unknown[]) => void) | undefined;
        value?: string | undefined;
        placeholder?: string | undefined;
        maxLength?: number | undefined;
        multiline?: boolean | undefined;
        onChange?: ((args_0: string, ...args: unknown[]) => void) | undefined;
        onSubmit?: ((args_0: string, ...args: unknown[]) => void) | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        required?: boolean | undefined;
        minLength?: number | undefined;
        pattern?: string | undefined;
        onKeyPress?: ((args_0: string, args_1: any, ...args: unknown[]) => void) | undefined;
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
        onFocus?: ((...args: unknown[]) => void) | undefined;
        onBlur?: ((...args: unknown[]) => void) | undefined;
        value?: string | undefined;
        placeholder?: string | undefined;
        maxLength?: number | undefined;
        multiline?: boolean | undefined;
        onChange?: ((args_0: string, ...args: unknown[]) => void) | undefined;
        onSubmit?: ((args_0: string, ...args: unknown[]) => void) | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        required?: boolean | undefined;
        minLength?: number | undefined;
        pattern?: string | undefined;
        onKeyPress?: ((args_0: string, args_1: any, ...args: unknown[]) => void) | undefined;
    }>;
    readonly textarea: z.ZodObject<{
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
        placeholder: z.ZodOptional<z.ZodString>;
        rows: z.ZodOptional<z.ZodNumber>;
        cols: z.ZodOptional<z.ZodNumber>;
        maxLength: z.ZodOptional<z.ZodNumber>;
        minLength: z.ZodOptional<z.ZodNumber>;
        readonly: z.ZodOptional<z.ZodBoolean>;
        resize: z.ZodOptional<z.ZodEnum<["none", "both", "horizontal", "vertical"]>>;
        onChange: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodString], z.ZodUnknown>, z.ZodVoid>>;
        onFocus: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
        onBlur: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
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
        onFocus?: ((...args: unknown[]) => void) | undefined;
        onBlur?: ((...args: unknown[]) => void) | undefined;
        value?: string | undefined;
        placeholder?: string | undefined;
        maxLength?: number | undefined;
        readonly?: boolean | undefined;
        rows?: number | undefined;
        onChange?: ((args_0: string, ...args: unknown[]) => void) | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        resize?: "none" | "horizontal" | "vertical" | "both" | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        minLength?: number | undefined;
        cols?: number | undefined;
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
        onFocus?: ((...args: unknown[]) => void) | undefined;
        onBlur?: ((...args: unknown[]) => void) | undefined;
        value?: string | undefined;
        placeholder?: string | undefined;
        maxLength?: number | undefined;
        readonly?: boolean | undefined;
        rows?: number | undefined;
        onChange?: ((args_0: string, ...args: unknown[]) => void) | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        resize?: "none" | "horizontal" | "vertical" | "both" | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        minLength?: number | undefined;
        cols?: number | undefined;
    }>;
    readonly select: z.ZodObject<{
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
        options: z.ZodUnion<[z.ZodArray<z.ZodString, "many">, z.ZodArray<z.ZodObject<{
            value: z.ZodString;
            label: z.ZodString;
            disabled: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            value: string;
            label: string;
            disabled?: boolean | undefined;
        }, {
            value: string;
            label: string;
            disabled?: boolean | undefined;
        }>, "many">]>;
        value: z.ZodOptional<z.ZodString>;
        placeholder: z.ZodOptional<z.ZodString>;
        multiple: z.ZodOptional<z.ZodBoolean>;
        searchable: z.ZodOptional<z.ZodBoolean>;
        clearable: z.ZodOptional<z.ZodBoolean>;
        onChange: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodString], z.ZodUnknown>, z.ZodVoid>>;
        onFocus: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
        onBlur: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    }, "strict", z.ZodTypeAny, {
        focusable: boolean;
        scrollable: boolean;
        options: string[] | {
            value: string;
            label: string;
            disabled?: boolean | undefined;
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
        onFocus?: ((...args: unknown[]) => void) | undefined;
        onBlur?: ((...args: unknown[]) => void) | undefined;
        value?: string | undefined;
        placeholder?: string | undefined;
        onChange?: ((args_0: string, ...args: unknown[]) => void) | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        multiple?: boolean | undefined;
        searchable?: boolean | undefined;
        clearable?: boolean | undefined;
    }, {
        options: string[] | {
            value: string;
            label: string;
            disabled?: boolean | undefined;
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
        onFocus?: ((...args: unknown[]) => void) | undefined;
        onBlur?: ((...args: unknown[]) => void) | undefined;
        value?: string | undefined;
        placeholder?: string | undefined;
        onChange?: ((args_0: string, ...args: unknown[]) => void) | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        multiple?: boolean | undefined;
        searchable?: boolean | undefined;
        clearable?: boolean | undefined;
    }>;
    readonly checkbox: z.ZodObject<{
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
    } & {
        checked: z.ZodOptional<z.ZodBoolean>;
        label: z.ZodOptional<z.ZodString>;
        disabled: z.ZodOptional<z.ZodBoolean>;
        indeterminate: z.ZodOptional<z.ZodBoolean>;
        onChange: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodBoolean], z.ZodUnknown>, z.ZodVoid>>;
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
        onChange?: ((args_0: boolean, ...args: unknown[]) => void) | undefined;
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
        checked?: boolean | undefined;
        indeterminate?: boolean | undefined;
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
        onChange?: ((args_0: boolean, ...args: unknown[]) => void) | undefined;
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
        checked?: boolean | undefined;
        indeterminate?: boolean | undefined;
    }>;
    readonly radioGroup: z.ZodObject<{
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
        options: z.ZodArray<z.ZodObject<{
            value: z.ZodString;
            label: z.ZodString;
            disabled: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            value: string;
            label: string;
            disabled?: boolean | undefined;
        }, {
            value: string;
            label: string;
            disabled?: boolean | undefined;
        }>, "many">;
        value: z.ZodOptional<z.ZodString>;
        name: z.ZodOptional<z.ZodString>;
        onChange: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodString], z.ZodUnknown>, z.ZodVoid>>;
    }, "strict", z.ZodTypeAny, {
        focusable: boolean;
        scrollable: boolean;
        options: {
            value: string;
            label: string;
            disabled?: boolean | undefined;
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
        value?: string | undefined;
        onChange?: ((args_0: string, ...args: unknown[]) => void) | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        name?: string | undefined;
    }, {
        options: {
            value: string;
            label: string;
            disabled?: boolean | undefined;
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
        value?: string | undefined;
        onChange?: ((args_0: string, ...args: unknown[]) => void) | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        name?: string | undefined;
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
    } & {
        value: z.ZodNumber;
        max: z.ZodOptional<z.ZodNumber>;
        min: z.ZodOptional<z.ZodNumber>;
        label: z.ZodOptional<z.ZodString>;
        showPercentage: z.ZodOptional<z.ZodBoolean>;
        animated: z.ZodOptional<z.ZodBoolean>;
        striped: z.ZodOptional<z.ZodBoolean>;
        color: z.ZodOptional<z.ZodString>;
        size: z.ZodOptional<z.ZodEnum<["xs", "sm", "md", "lg", "xl"]>>;
    }, "strict", z.ZodTypeAny, {
        focusable: boolean;
        scrollable: boolean;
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
        color?: string | undefined;
        label?: string | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        max?: number | undefined;
        showPercentage?: boolean | undefined;
        animated?: boolean | undefined;
        min?: number | undefined;
        striped?: boolean | undefined;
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
        color?: string | undefined;
        label?: string | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        max?: number | undefined;
        showPercentage?: boolean | undefined;
        animated?: boolean | undefined;
        min?: number | undefined;
        striped?: boolean | undefined;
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
    } & {
        type: z.ZodOptional<z.ZodEnum<["dots", "bars", "spinner", "pulse", "ring"]>>;
        speed: z.ZodOptional<z.ZodNumber>;
        text: z.ZodOptional<z.ZodString>;
        size: z.ZodOptional<z.ZodEnum<["xs", "sm", "md", "lg", "xl"]>>;
        color: z.ZodOptional<z.ZodString>;
    }, "strict", z.ZodTypeAny, {
        focusable: boolean;
        scrollable: boolean;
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
        type?: "pulse" | "ring" | "dots" | "bars" | "spinner" | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        color?: string | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        speed?: number | undefined;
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
        type?: "pulse" | "ring" | "dots" | "bars" | "spinner" | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        color?: string | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        speed?: number | undefined;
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
    } & {
        text: z.ZodString;
        variant: z.ZodOptional<z.ZodEnum<["default", "primary", "secondary", "destructive", "outline", "ghost", "link", "success", "warning", "error", "info"]>>;
        size: z.ZodOptional<z.ZodEnum<["xs", "sm", "md", "lg", "xl"]>>;
        color: z.ZodOptional<z.ZodString>;
        rounded: z.ZodOptional<z.ZodBoolean>;
        dot: z.ZodOptional<z.ZodBoolean>;
    }, "strict", z.ZodTypeAny, {
        text: string;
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
        rounded?: boolean | undefined;
        color?: string | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        dot?: boolean | undefined;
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
        rounded?: boolean | undefined;
        color?: string | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        dot?: boolean | undefined;
    }>;
    readonly statusIndicator: z.ZodObject<{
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
    } & {
        status: z.ZodEnum<["idle", "running", "success", "warning", "error"]>;
        text: z.ZodOptional<z.ZodString>;
        animated: z.ZodOptional<z.ZodBoolean>;
        size: z.ZodOptional<z.ZodEnum<["xs", "sm", "md", "lg", "xl"]>>;
    }, "strict", z.ZodTypeAny, {
        focusable: boolean;
        scrollable: boolean;
        status: "success" | "warning" | "error" | "idle" | "running";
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
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        animated?: boolean | undefined;
    }, {
        status: "success" | "warning" | "error" | "idle" | "running";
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
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        animated?: boolean | undefined;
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
        headers: z.ZodArray<z.ZodString, "many">;
        rows: z.ZodArray<z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodNumber]>, "many">, "many">;
        sortable: z.ZodOptional<z.ZodBoolean>;
        selectable: z.ZodOptional<z.ZodBoolean>;
        pagination: z.ZodOptional<z.ZodBoolean>;
        pageSize: z.ZodOptional<z.ZodNumber>;
        currentPage: z.ZodOptional<z.ZodNumber>;
        onRowSelect: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodNumber], z.ZodUnknown>, z.ZodVoid>>;
        onSort: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodString, z.ZodEnum<["asc", "desc"]>], z.ZodUnknown>, z.ZodVoid>>;
        onPageChange: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodNumber], z.ZodUnknown>, z.ZodVoid>>;
    }, "strict", z.ZodTypeAny, {
        focusable: boolean;
        scrollable: boolean;
        rows: (string | number)[][];
        headers: string[];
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
        selectable?: boolean | undefined;
        sortable?: boolean | undefined;
        onRowSelect?: ((args_0: number, ...args: unknown[]) => void) | undefined;
        onSort?: ((args_0: string, args_1: "asc" | "desc", ...args: unknown[]) => void) | undefined;
        pagination?: boolean | undefined;
        pageSize?: number | undefined;
        currentPage?: number | undefined;
        onPageChange?: ((args_0: number, ...args: unknown[]) => void) | undefined;
    }, {
        rows: (string | number)[][];
        headers: string[];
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
        selectable?: boolean | undefined;
        sortable?: boolean | undefined;
        onRowSelect?: ((args_0: number, ...args: unknown[]) => void) | undefined;
        onSort?: ((args_0: string, args_1: "asc" | "desc", ...args: unknown[]) => void) | undefined;
        pagination?: boolean | undefined;
        pageSize?: number | undefined;
        currentPage?: number | undefined;
        onPageChange?: ((args_0: number, ...args: unknown[]) => void) | undefined;
    }>;
    readonly tree: z.ZodObject<{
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
        data: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            label: z.ZodString;
            children: z.ZodOptional<z.ZodArray<z.ZodAny, "many">>;
            expanded: z.ZodOptional<z.ZodBoolean>;
            selected: z.ZodOptional<z.ZodBoolean>;
            disabled: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            id: string;
            label: string;
            disabled?: boolean | undefined;
            selected?: boolean | undefined;
            children?: any[] | undefined;
            expanded?: boolean | undefined;
        }, {
            id: string;
            label: string;
            disabled?: boolean | undefined;
            selected?: boolean | undefined;
            children?: any[] | undefined;
            expanded?: boolean | undefined;
        }>, "many">;
        selectable: z.ZodOptional<z.ZodBoolean>;
        multiSelect: z.ZodOptional<z.ZodBoolean>;
        expandable: z.ZodOptional<z.ZodBoolean>;
        onNodeSelect: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodString], z.ZodUnknown>, z.ZodVoid>>;
        onNodeExpand: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodString, z.ZodBoolean], z.ZodUnknown>, z.ZodVoid>>;
    }, "strict", z.ZodTypeAny, {
        focusable: boolean;
        scrollable: boolean;
        data: {
            id: string;
            label: string;
            disabled?: boolean | undefined;
            selected?: boolean | undefined;
            children?: any[] | undefined;
            expanded?: boolean | undefined;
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
        multiSelect?: boolean | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        selectable?: boolean | undefined;
        expandable?: boolean | undefined;
        onNodeSelect?: ((args_0: string, ...args: unknown[]) => void) | undefined;
        onNodeExpand?: ((args_0: string, args_1: boolean, ...args: unknown[]) => void) | undefined;
    }, {
        data: {
            id: string;
            label: string;
            disabled?: boolean | undefined;
            selected?: boolean | undefined;
            children?: any[] | undefined;
            expanded?: boolean | undefined;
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
        multiSelect?: boolean | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        selectable?: boolean | undefined;
        expandable?: boolean | undefined;
        onNodeSelect?: ((args_0: string, ...args: unknown[]) => void) | undefined;
        onNodeExpand?: ((args_0: string, args_1: boolean, ...args: unknown[]) => void) | undefined;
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
        items: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            label: z.ZodString;
            value: z.ZodOptional<z.ZodAny>;
            disabled: z.ZodOptional<z.ZodBoolean>;
            selected: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            id: string;
            label: string;
            disabled?: boolean | undefined;
            selected?: boolean | undefined;
            value?: any;
        }, {
            id: string;
            label: string;
            disabled?: boolean | undefined;
            selected?: boolean | undefined;
            value?: any;
        }>, "many">;
        selectable: z.ZodOptional<z.ZodBoolean>;
        multiSelect: z.ZodOptional<z.ZodBoolean>;
        searchable: z.ZodOptional<z.ZodBoolean>;
        onItemSelect: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodString], z.ZodUnknown>, z.ZodVoid>>;
        onItemClick: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodString], z.ZodUnknown>, z.ZodVoid>>;
    }, "strict", z.ZodTypeAny, {
        focusable: boolean;
        scrollable: boolean;
        items: {
            id: string;
            label: string;
            disabled?: boolean | undefined;
            selected?: boolean | undefined;
            value?: any;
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
        multiSelect?: boolean | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        selectable?: boolean | undefined;
        searchable?: boolean | undefined;
        onItemSelect?: ((args_0: string, ...args: unknown[]) => void) | undefined;
        onItemClick?: ((args_0: string, ...args: unknown[]) => void) | undefined;
    }, {
        items: {
            id: string;
            label: string;
            disabled?: boolean | undefined;
            selected?: boolean | undefined;
            value?: any;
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
        multiSelect?: boolean | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        selectable?: boolean | undefined;
        searchable?: boolean | undefined;
        onItemSelect?: ((args_0: string, ...args: unknown[]) => void) | undefined;
        onItemClick?: ((args_0: string, ...args: unknown[]) => void) | undefined;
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
    } & {
        title: z.ZodString;
        content: z.ZodOptional<z.ZodString>;
        show: z.ZodOptional<z.ZodBoolean>;
        closable: z.ZodOptional<z.ZodBoolean>;
        backdrop: z.ZodOptional<z.ZodBoolean>;
        size: z.ZodOptional<z.ZodEnum<["sm", "md", "lg", "xl", "full"]>>;
        onClose: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
        onConfirm: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
        onCancel: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    }, "strict", z.ZodTypeAny, {
        focusable: boolean;
        scrollable: boolean;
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
        size?: "sm" | "md" | "lg" | "xl" | "full" | undefined;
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
        show?: boolean | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        content?: string | undefined;
        closable?: boolean | undefined;
        onClose?: ((...args: unknown[]) => void) | undefined;
        onConfirm?: ((...args: unknown[]) => void) | undefined;
        onCancel?: ((...args: unknown[]) => void) | undefined;
        backdrop?: boolean | undefined;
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
        size?: "sm" | "md" | "lg" | "xl" | "full" | undefined;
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
        show?: boolean | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        content?: string | undefined;
        closable?: boolean | undefined;
        onClose?: ((...args: unknown[]) => void) | undefined;
        onConfirm?: ((...args: unknown[]) => void) | undefined;
        onCancel?: ((...args: unknown[]) => void) | undefined;
        backdrop?: boolean | undefined;
    }>;
    readonly tooltip: z.ZodObject<{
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
    } & {
        content: z.ZodString;
        position: z.ZodOptional<z.ZodEnum<["top", "bottom", "left", "right"]>>;
        show: z.ZodOptional<z.ZodBoolean>;
        delay: z.ZodOptional<z.ZodNumber>;
        duration: z.ZodOptional<z.ZodNumber>;
        arrow: z.ZodOptional<z.ZodBoolean>;
        theme: z.ZodOptional<z.ZodEnum<["light", "dark"]>>;
    }, "strict", z.ZodTypeAny, {
        focusable: boolean;
        scrollable: boolean;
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
        theme?: "light" | "dark" | undefined;
        duration?: number | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        show?: boolean | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        position?: "left" | "right" | "top" | "bottom" | undefined;
        delay?: number | undefined;
        arrow?: boolean | undefined;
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
        theme?: "light" | "dark" | undefined;
        duration?: number | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        show?: boolean | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        position?: "left" | "right" | "top" | "bottom" | undefined;
        delay?: number | undefined;
        arrow?: boolean | undefined;
    }>;
    readonly toast: z.ZodObject<{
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
        message: z.ZodString;
        type: z.ZodOptional<z.ZodEnum<["success", "error", "warning", "info"]>>;
        duration: z.ZodOptional<z.ZodNumber>;
        closable: z.ZodOptional<z.ZodBoolean>;
        position: z.ZodOptional<z.ZodEnum<["top", "bottom", "top-left", "top-right", "bottom-left", "bottom-right"]>>;
        onClose: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
    }, "strict", z.ZodTypeAny, {
        message: string;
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
        type?: "success" | "warning" | "error" | "info" | undefined;
        duration?: number | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        closable?: boolean | undefined;
        onClose?: ((...args: unknown[]) => void) | undefined;
        position?: "top" | "bottom" | "top-left" | "top-right" | "bottom-left" | "bottom-right" | undefined;
    }, {
        message: string;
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
        type?: "success" | "warning" | "error" | "info" | undefined;
        duration?: number | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        closable?: boolean | undefined;
        onClose?: ((...args: unknown[]) => void) | undefined;
        position?: "top" | "bottom" | "top-left" | "top-right" | "bottom-left" | "bottom-right" | undefined;
    }>;
    readonly tabs: z.ZodObject<{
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
        tabs: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            label: z.ZodString;
            content: z.ZodOptional<z.ZodAny>;
            disabled: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            id: string;
            label: string;
            disabled?: boolean | undefined;
            content?: any;
        }, {
            id: string;
            label: string;
            disabled?: boolean | undefined;
            content?: any;
        }>, "many">;
        activeTab: z.ZodOptional<z.ZodString>;
        orientation: z.ZodOptional<z.ZodEnum<["horizontal", "vertical"]>>;
        onTabChange: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodString], z.ZodUnknown>, z.ZodVoid>>;
    }, "strict", z.ZodTypeAny, {
        focusable: boolean;
        scrollable: boolean;
        tabs: {
            id: string;
            label: string;
            disabled?: boolean | undefined;
            content?: any;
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
        orientation?: "horizontal" | "vertical" | undefined;
        activeTab?: string | undefined;
        onTabChange?: ((args_0: string, ...args: unknown[]) => void) | undefined;
    }, {
        tabs: {
            id: string;
            label: string;
            disabled?: boolean | undefined;
            content?: any;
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
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        orientation?: "horizontal" | "vertical" | undefined;
        activeTab?: string | undefined;
        onTabChange?: ((args_0: string, ...args: unknown[]) => void) | undefined;
    }>;
    readonly breadcrumb: z.ZodObject<{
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
        items: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            label: z.ZodString;
            href: z.ZodOptional<z.ZodString>;
            disabled: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            id: string;
            label: string;
            disabled?: boolean | undefined;
            href?: string | undefined;
        }, {
            id: string;
            label: string;
            disabled?: boolean | undefined;
            href?: string | undefined;
        }>, "many">;
        separator: z.ZodOptional<z.ZodString>;
        onItemClick: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodString], z.ZodUnknown>, z.ZodVoid>>;
    }, "strict", z.ZodTypeAny, {
        focusable: boolean;
        scrollable: boolean;
        items: {
            id: string;
            label: string;
            disabled?: boolean | undefined;
            href?: string | undefined;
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
        onItemClick?: ((args_0: string, ...args: unknown[]) => void) | undefined;
        separator?: string | undefined;
    }, {
        items: {
            id: string;
            label: string;
            disabled?: boolean | undefined;
            href?: string | undefined;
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
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        onItemClick?: ((args_0: string, ...args: unknown[]) => void) | undefined;
        separator?: string | undefined;
    }>;
    readonly menu: z.ZodObject<{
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
        items: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            label: z.ZodString;
            icon: z.ZodOptional<z.ZodString>;
            disabled: z.ZodOptional<z.ZodBoolean>;
            children: z.ZodOptional<z.ZodArray<z.ZodAny, "many">>;
            action: z.ZodOptional<z.ZodFunction<z.ZodTuple<[], z.ZodUnknown>, z.ZodVoid>>;
        }, "strip", z.ZodTypeAny, {
            id: string;
            label: string;
            disabled?: boolean | undefined;
            action?: ((...args: unknown[]) => void) | undefined;
            children?: any[] | undefined;
            icon?: string | undefined;
        }, {
            id: string;
            label: string;
            disabled?: boolean | undefined;
            action?: ((...args: unknown[]) => void) | undefined;
            children?: any[] | undefined;
            icon?: string | undefined;
        }>, "many">;
        orientation: z.ZodOptional<z.ZodEnum<["horizontal", "vertical"]>>;
        onItemClick: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodString], z.ZodUnknown>, z.ZodVoid>>;
    }, "strict", z.ZodTypeAny, {
        focusable: boolean;
        scrollable: boolean;
        items: {
            id: string;
            label: string;
            disabled?: boolean | undefined;
            action?: ((...args: unknown[]) => void) | undefined;
            children?: any[] | undefined;
            icon?: string | undefined;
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
        orientation?: "horizontal" | "vertical" | undefined;
        onItemClick?: ((args_0: string, ...args: unknown[]) => void) | undefined;
    }, {
        items: {
            id: string;
            label: string;
            disabled?: boolean | undefined;
            action?: ((...args: unknown[]) => void) | undefined;
            children?: any[] | undefined;
            icon?: string | undefined;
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
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        orientation?: "horizontal" | "vertical" | undefined;
        onItemClick?: ((args_0: string, ...args: unknown[]) => void) | undefined;
    }>;
    readonly divider: z.ZodObject<{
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
    } & {
        orientation: z.ZodOptional<z.ZodEnum<["horizontal", "vertical"]>>;
        text: z.ZodOptional<z.ZodString>;
        color: z.ZodOptional<z.ZodString>;
        style: z.ZodOptional<z.ZodEnum<["solid", "dashed", "dotted"]>>;
    }, "strict", z.ZodTypeAny, {
        focusable: boolean;
        scrollable: boolean;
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
        style?: "solid" | "dashed" | "dotted" | undefined;
        animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
        theme?: any;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        color?: string | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        orientation?: "horizontal" | "vertical" | undefined;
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
        style?: "solid" | "dashed" | "dotted" | undefined;
        animation?: "none" | "fade" | "slide" | "bounce" | "pulse" | "spin" | undefined;
        theme?: any;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        color?: string | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        orientation?: "horizontal" | "vertical" | undefined;
    }>;
    readonly card: z.ZodObject<{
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
        title: z.ZodOptional<z.ZodString>;
        subtitle: z.ZodOptional<z.ZodString>;
        content: z.ZodOptional<z.ZodString>;
        footer: z.ZodOptional<z.ZodString>;
        header: z.ZodOptional<z.ZodAny>;
        actions: z.ZodOptional<z.ZodArray<z.ZodAny, "many">>;
        hoverable: z.ZodOptional<z.ZodBoolean>;
        selectable: z.ZodOptional<z.ZodBoolean>;
        selected: z.ZodOptional<z.ZodBoolean>;
        onSelect: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodBoolean], z.ZodUnknown>, z.ZodVoid>>;
    }, "strict", z.ZodTypeAny, {
        focusable: boolean;
        scrollable: boolean;
        left?: string | number | undefined;
        right?: string | number | undefined;
        top?: string | number | undefined;
        bottom?: string | number | undefined;
        bg?: string | number | undefined;
        disabled?: boolean | undefined;
        selected?: boolean | undefined;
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
        onSelect?: ((args_0: boolean, ...args: unknown[]) => void) | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        content?: string | undefined;
        selectable?: boolean | undefined;
        title?: string | undefined;
        subtitle?: string | undefined;
        footer?: string | undefined;
        header?: any;
        actions?: any[] | undefined;
        hoverable?: boolean | undefined;
    }, {
        left?: string | number | undefined;
        right?: string | number | undefined;
        top?: string | number | undefined;
        bottom?: string | number | undefined;
        bg?: string | number | undefined;
        disabled?: boolean | undefined;
        selected?: boolean | undefined;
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
        onSelect?: ((args_0: boolean, ...args: unknown[]) => void) | undefined;
        responsive?: Record<string, any> | undefined;
        keys?: boolean | undefined;
        mouse?: boolean | undefined;
        width?: string | number | undefined;
        height?: string | number | undefined;
        borderStyle?: "line" | "none" | "double" | "round" | "bold" | "classic" | undefined;
        blessedProps?: {
            style?: Record<string, any> | undefined;
        } | undefined;
        content?: string | undefined;
        selectable?: boolean | undefined;
        title?: string | undefined;
        subtitle?: string | undefined;
        footer?: string | undefined;
        header?: any;
        actions?: any[] | undefined;
        hoverable?: boolean | undefined;
    }>;
    readonly panel: z.ZodObject<{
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
        title: z.ZodOptional<z.ZodString>;
        collapsible: z.ZodOptional<z.ZodBoolean>;
        collapsed: z.ZodOptional<z.ZodBoolean>;
        content: z.ZodOptional<z.ZodAny>;
        onToggle: z.ZodOptional<z.ZodFunction<z.ZodTuple<[z.ZodBoolean], z.ZodUnknown>, z.ZodVoid>>;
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
        content?: any;
        title?: string | undefined;
        collapsible?: boolean | undefined;
        collapsed?: boolean | undefined;
        onToggle?: ((args_0: boolean, ...args: unknown[]) => void) | undefined;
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
        content?: any;
        title?: string | undefined;
        collapsible?: boolean | undefined;
        collapsed?: boolean | undefined;
        onToggle?: ((args_0: boolean, ...args: unknown[]) => void) | undefined;
    }>;
};
export type ZodBoxProps = z.infer<typeof BoxSchema>;
export type ZodFlexProps = z.infer<typeof FlexSchema>;
export type ZodGridProps = z.infer<typeof GridSchema>;
export type ZodStackProps = z.infer<typeof StackSchema>;
export type ZodTextProps = z.infer<typeof TextSchema>;
export type ZodHeadingProps = z.infer<typeof HeadingSchema>;
export type ZodParagraphProps = z.infer<typeof ParagraphSchema>;
export type ZodAvatarProps = z.infer<typeof AvatarSchema>;
export type ZodButtonProps = z.infer<typeof ButtonSchema>;
export type ZodTextInputProps = z.infer<typeof TextInputSchema>;
export type ZodTextareaProps = z.infer<typeof TextareaSchema>;
export type ZodSelectProps = z.infer<typeof SelectSchema>;
export type ZodCheckboxProps = z.infer<typeof CheckboxSchema>;
export type ZodRadioGroupProps = z.infer<typeof RadioGroupSchema>;
export type ZodProgressBarProps = z.infer<typeof ProgressBarSchema>;
export type ZodSpinnerProps = z.infer<typeof SpinnerSchema>;
export type ZodBadgeProps = z.infer<typeof BadgeSchema>;
export type ZodStatusIndicatorProps = z.infer<typeof StatusIndicatorSchema>;
export type ZodTableProps = z.infer<typeof TableSchema>;
export type ZodTreeProps = z.infer<typeof TreeSchema>;
export type ZodListProps = z.infer<typeof ListSchema>;
export type ZodModalProps = z.infer<typeof ModalSchema>;
export type ZodTooltipProps = z.infer<typeof TooltipSchema>;
export type ZodToastProps = z.infer<typeof ToastSchema>;
export type ZodTabsProps = z.infer<typeof TabsSchema>;
export type ZodBreadcrumbProps = z.infer<typeof BreadcrumbSchema>;
export type ZodMenuProps = z.infer<typeof MenuSchema>;
export type ZodDividerProps = z.infer<typeof DividerSchema>;
export type ZodCardProps = z.infer<typeof CardSchema>;
export type ZodPanelProps = z.infer<typeof PanelSchema>;
//# sourceMappingURL=component-schemas.d.ts.map