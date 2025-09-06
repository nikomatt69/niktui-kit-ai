import { Widgets } from 'blessed';
import { BaseProps, Component } from './BaseComponent';
import { ComponentVariant, ComponentSize, ComponentState } from '../theming/design-tokens';
export type MultiSelectProps = BaseProps & {
    options: string[];
    onChange?: (selectedIndices: number[], selectedValues: string[]) => void;
    selectedIndices?: number[];
    maxSelections?: number;
    allowDeselect?: boolean;
};
export declare class MultiSelect implements Component<Widgets.ListElement> {
    el: Widgets.ListElement;
    theme: any;
    destroy: () => void;
    private baseComponent;
    private props;
    private selected;
    private options;
    constructor(props: MultiSelectProps);
    setVariant: (variant: ComponentVariant) => any;
    setSize: (size: ComponentSize) => any;
    setState: (state: ComponentState) => any;
    getConfig: () => any;
    update: (props: Partial<BaseProps>) => any;
    private handleSelection;
    private renderSelections;
    private notifyChange;
    setOptions(options: string[]): void;
    addOption(option: string): void;
    removeOption(index: number): void;
    setSelectedIndices(indices: number[]): void;
    getSelectedIndices(): number[];
    getSelectedValues(): string[];
    selectAll(): void;
    deselectAll(): void;
    toggleSelection(index: number): void;
    isSelected(index: number): boolean;
    getSelectionCount(): number;
    static create(props: MultiSelectProps): MultiSelect;
}
//# sourceMappingURL=MultiSelect.d.ts.map