import { Widgets } from 'blessed';
import { BaseProps, Component } from './BaseComponent';
import { ComponentVariant, ComponentSize, ComponentState } from '../theming/design-tokens';
export type KeyHintProps = BaseProps & {
    hints: {
        key: string;
        label: string;
    }[];
    separator?: string;
    showBrackets?: boolean;
};
export declare class KeyHint implements Component<Widgets.BoxElement> {
    el: Widgets.BoxElement;
    theme: any;
    destroy: () => void;
    private baseComponent;
    private props;
    constructor(props: KeyHintProps);
    setVariant: (variant: ComponentVariant) => any;
    setSize: (size: ComponentSize) => any;
    setState: (state: ComponentState) => any;
    getConfig: () => any;
    update: (props: Partial<BaseProps>) => any;
    private renderHints;
    setHints(hints: {
        key: string;
        label: string;
    }[]): void;
    addHint(hint: {
        key: string;
        label: string;
    }): void;
    removeHint(key: string): void;
    clearHints(): void;
    setSeparator(separator: string): void;
    setShowBrackets(show: boolean): void;
    static create(props: KeyHintProps): KeyHint;
}
//# sourceMappingURL=KeyHint.d.ts.map