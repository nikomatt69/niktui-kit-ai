import { Widgets } from "blessed";
import { ComponentSize, ComponentState, ComponentVariant } from "../theming/design-tokens";
import { VariantProps } from "../utils/variants";
import { BaseProps, Component } from "./BaseComponent";
export type ButtonProps = BaseProps & VariantProps<{
    text: string;
    onClick?: () => void;
    loading?: boolean;
    loadingText?: string;
    icon?: string;
    iconPosition?: "left" | "right";
    fullWidth?: boolean;
    blessedProps?: Partial<Widgets.ButtonOptions>;
}>;
export declare class Button implements Component<Widgets.ButtonElement> {
    el: Widgets.ButtonElement;
    theme: any;
    destroy: () => void;
    private props;
    private currentVariant;
    private currentSize;
    private currentState;
    private clickHandler?;
    constructor(props: ButtonProps);
    private getButtonContent;
    setVariant(variant: ComponentVariant): void;
    setSize(size: ComponentSize): void;
    setState(state: ComponentState): void;
    setText(text: string): void;
    setLoading(loading: boolean, loadingText?: string): void;
    setDisabled(disabled: boolean): void;
    setIcon(icon: string, position?: "left" | "right"): void;
    private updateButtonStyle;
    getConfig(): {
        theme: any;
        variant: ComponentVariant;
        size: ComponentSize;
        state: ComponentState;
        disabled: boolean | undefined;
        loading: boolean | undefined;
        fullWidth: boolean | undefined;
    };
    update(props: Partial<ButtonProps>): void;
    static create(props: ButtonProps): Button;
    static createGroup(buttons: ButtonProps[], options?: {
        direction?: "horizontal" | "vertical";
        spacing?: number;
    }): Button[];
}
//# sourceMappingURL=Button.d.ts.map