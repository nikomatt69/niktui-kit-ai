import { Widgets } from "blessed";
import { z } from "zod";
import { BoxSchema } from "../types/component-schemas";
import { Component } from "./BaseComponent";
export type BoxProps = z.infer<typeof BoxSchema>;
export declare class Box implements Component<Widgets.BoxElement> {
    el: Widgets.BoxElement;
    theme: any;
    destroy: () => void;
    private baseComponent;
    constructor(props: BoxProps);
    setVariant: (variant: any) => any;
    setSize: (size: any) => any;
    setState: (state: any) => any;
    getConfig: () => any;
    update: (props: any) => any;
    setContent(content: string): void;
    static create(props: BoxProps): Box;
}
//# sourceMappingURL=Box.d.ts.map