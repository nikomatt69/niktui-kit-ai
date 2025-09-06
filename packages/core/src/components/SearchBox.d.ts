import { Widgets } from 'blessed';
import { BaseProps, Component } from './BaseComponent';
import { ComponentVariant, ComponentSize, ComponentState } from '../theming/design-tokens';
export type SearchBoxProps = BaseProps & {
    placeholder?: string;
    onChange?: (value: string) => void;
    onSearch?: (value: string) => void;
    value?: string;
    clearable?: boolean;
    searchIcon?: string;
    inputOnFocus?: boolean;
};
export declare class SearchBox implements Component<Widgets.TextboxElement> {
    el: Widgets.TextboxElement;
    theme: any;
    destroy: () => void;
    private baseComponent;
    private props;
    private searchContainer;
    constructor(props: SearchBoxProps);
    setVariant: (variant: ComponentVariant) => any;
    setSize: (size: ComponentSize) => any;
    setState: (state: ComponentState) => any;
    getConfig: () => any;
    update: (props: Partial<BaseProps>) => any;
    private createSearchInput;
    private setupEventHandlers;
    getValue(): string;
    setValue(value: string): void;
    clear(): void;
    setPlaceholder(placeholder: string): void;
    focus(): void;
    blur(): void;
    setSearchIcon(icon: string): void;
    setClearable(clearable: boolean): void;
    search(): void;
    isEmpty(): boolean;
    getDimensions(): {
        width: number;
        height: number;
    };
    setDimensions(width: string | number, height: number): void;
    show(): void;
    hide(): void;
    static create(props: SearchBoxProps): SearchBox;
    static simple(placeholder?: string, onSearch?: (value: string) => void): SearchBox;
    static withIcon(icon: string, placeholder?: string, onSearch?: (value: string) => void): SearchBox;
}
//# sourceMappingURL=SearchBox.d.ts.map