import { BaseProps, Component } from './BaseComponent';
import { ComponentVariant, ComponentSize, ComponentState } from '../theming/design-tokens';
export type GaugeProps = BaseProps & {
    value?: number;
    suffix?: string;
    showPercentage?: boolean;
    showBar?: boolean;
};
export declare class Gauge implements Component<any> {
    el: any;
    theme: any;
    destroy: () => void;
    private baseComponent;
    private props;
    constructor(props: GaugeProps);
    setVariant: (variant: ComponentVariant) => any;
    setSize: (size: ComponentSize) => any;
    setState: (state: ComponentState) => any;
    getConfig: () => any;
    update: (props: Partial<BaseProps>) => any;
    setValue(value: number): void;
    private setValueInternal;
    setSuffix(suffix: string): void;
    setShowPercentage(show: boolean): void;
    setShowBar(show: boolean): void;
    getValue(): number;
    static create(props: GaugeProps): Gauge;
}
//# sourceMappingURL=Gauge.d.ts.map