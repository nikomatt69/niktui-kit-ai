import { Widgets } from 'blessed';
import { BaseProps, Component } from './BaseComponent';
import { ComponentVariant, ComponentSize, ComponentState } from '../theming/design-tokens';
export type PromptProps = BaseProps & {
    message: string;
    onSubmit: (value: string) => void;
    placeholder?: string;
    defaultValue?: string;
    onCancel?: () => void;
    inputOnFocus?: boolean;
};
export declare class Prompt implements Component<Widgets.BoxElement> {
    el: Widgets.BoxElement;
    theme: any;
    destroy: () => void;
    private baseComponent;
    private props;
    private input;
    constructor(props: PromptProps);
    setVariant: (variant: ComponentVariant) => any;
    setSize: (size: ComponentSize) => any;
    setState: (state: ComponentState) => any;
    getConfig: () => any;
    update: (props: Partial<BaseProps>) => any;
    private setupPromptContent;
    setMessage(message: string): void;
    setValue(value: string): void;
    getValue(): string;
    setPlaceholder(placeholder: string): void;
    setDefaultValue(value: string): void;
    focus(): void;
    blur(): void;
    clear(): void;
    submit(): void;
    cancel(): void;
    setDimensions(width: string | number, height: number): void;
    show(): void;
    hide(): void;
    static create(props: PromptProps): Prompt;
    static text(message: string, onSubmit: (value: string) => void): Prompt;
    static confirm(message: string, onConfirm: () => void, onCancel?: () => void): Prompt;
}
//# sourceMappingURL=Prompt.d.ts.map