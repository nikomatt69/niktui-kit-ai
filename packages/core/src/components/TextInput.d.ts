import { Widgets } from "blessed";
import { BaseProps, Component } from "./BaseComponent";
export type TextInputProps = BaseProps & {
    value?: string;
    placeholder?: string;
    onSubmit?: (value: string) => void;
    onChange?: (value: string) => void;
    password?: boolean;
    secret?: boolean;
    inputOnFocus?: boolean;
};
export declare class TextInput implements Component<Widgets.TextboxElement> {
    el: Widgets.TextboxElement;
    theme: any;
    destroy: () => void;
    constructor(props: TextInputProps);
    setVariant(variant: any): void;
    setSize(_size: any): void;
    setState(state: any): void;
    getConfig(): any;
    update(newProps: Partial<BaseProps>): void;
    getValue(): string;
    setValue(value: string): void;
    focus(): void;
}
//# sourceMappingURL=TextInput.d.ts.map