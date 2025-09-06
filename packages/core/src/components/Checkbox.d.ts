import { Widgets } from 'blessed';
import { BaseProps, Component } from './BaseComponent';
import { ComponentVariant, ComponentSize, ComponentState } from '../theming/design-tokens';
export type CheckboxProps = BaseProps & {
    text?: string;
    checked?: boolean;
    onChange?: (checked: boolean) => void;
};
export declare class Checkbox implements Component<Widgets.CheckboxElement> {
    el: Widgets.CheckboxElement;
    theme: any;
    destroy: () => void;
    private baseComponent;
    private props;
    constructor(props: CheckboxProps);
    setVariant: (variant: ComponentVariant) => any;
    setSize: (size: ComponentSize) => any;
    setState: (state: ComponentState) => any;
    getConfig: () => any;
    update: (props: Partial<BaseProps>) => any;
    setText(text: string): void;
    setChecked(checked: boolean): void;
    toggle(): void;
    isChecked(): boolean;
    static create(props: CheckboxProps): Checkbox;
}
//# sourceMappingURL=Checkbox.d.ts.map