import { Widgets } from 'blessed';
import { BaseProps, Component } from './BaseComponent';
import { ComponentVariant, ComponentSize, ComponentState } from '../theming/design-tokens';
export type RadioGroupProps = BaseProps & {
    options: string[];
    value?: number;
    onChange?: (index: number, value: string) => void;
    orientation?: 'vertical' | 'horizontal';
    spacing?: number;
};
export declare class RadioGroup implements Component<Widgets.RadioSetElement> {
    el: Widgets.RadioSetElement;
    theme: any;
    destroy: () => void;
    private baseComponent;
    private props;
    private buttons;
    private options;
    private selectedIndex;
    constructor(props: RadioGroupProps);
    setVariant: (variant: ComponentVariant) => any;
    setSize: (size: ComponentSize) => any;
    setState: (state: ComponentState) => any;
    getConfig: () => any;
    update: (props: Partial<BaseProps>) => any;
    private createRadioButtons;
    private handleSelection;
    setOptions(options: string[]): void;
    addOption(option: string): void;
    removeOption(index: number): void;
    setValue(index: number): void;
    getValue(): {
        index: number;
        value: string;
    } | null;
    getSelectedIndex(): number;
    getSelectedText(): string | null;
    setOrientation(orientation: 'vertical' | 'horizontal'): void;
    setSpacing(spacing: number): void;
    setOptionDisabled(index: number, disabled: boolean): void;
    clearSelection(): void;
    isOptionSelected(index: number): boolean;
    getOptionCount(): number;
    static create(props: RadioGroupProps): RadioGroup;
}
//# sourceMappingURL=RadioGroup.d.ts.map