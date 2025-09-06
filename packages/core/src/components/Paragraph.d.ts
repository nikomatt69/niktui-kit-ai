import { Widgets } from "blessed";
import { ComponentSize, ComponentState, ComponentVariant } from "../theming/design-tokens";
import { BaseProps, Component } from "./BaseComponent";
export type ParagraphProps = BaseProps & {
    text?: string;
    wrap?: boolean;
    align?: "left" | "center" | "right";
    lineSpacing?: number;
};
export declare class Paragraph implements Component<Widgets.BoxElement> {
    el: Widgets.BoxElement;
    theme: any;
    destroy: () => void;
    private baseComponent;
    private props;
    constructor(props: ParagraphProps);
    setVariant: (variant: ComponentVariant) => any;
    setSize: (size: ComponentSize) => any;
    setState: (state: ComponentState) => any;
    getConfig: () => any;
    update: (props: Partial<BaseProps>) => any;
    private applyTextStyling;
    private formatTextAlignment;
    private applyLineSpacing;
    setText(text: string): void;
    setAlignment(align: "left" | "center" | "right"): void;
    setLineSpacing(spacing: number): void;
    setWrap(wrap: boolean): void;
    appendText(text: string): void;
    prependText(text: string): void;
    getText(): string;
    getTextLength(): number;
    getLineCount(): number;
    static create(props: ParagraphProps): Paragraph;
}
//# sourceMappingURL=Paragraph.d.ts.map