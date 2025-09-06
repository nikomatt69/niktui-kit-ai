import { Widgets } from "blessed";
import { BaseProps, Component } from "./BaseComponent";
export type TextProps = BaseProps & {
    content: string;
    align?: "left" | "center" | "right";
    wrap?: boolean;
};
export declare class Text implements Component<Widgets.BoxElement> {
    el: Widgets.BoxElement;
    theme: any;
    destroy: () => void;
    private baseComponent;
    constructor(props: TextProps);
    setVariant: (variant: any) => any;
    setSize: (size: any) => any;
    setState: (state: any) => any;
    getConfig: () => any;
    update: (props: any) => any;
    setText(text: string): void;
    static create(props: TextProps): Text;
}
//# sourceMappingURL=Text.d.ts.map