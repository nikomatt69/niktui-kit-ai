import { BaseProps, Component } from './BaseComponent';
export type ProgressBarProps = BaseProps & {
    value?: number;
    orientation?: 'horizontal' | 'vertical';
};
export declare class ProgressBar implements Component<any> {
    el: any;
    theme: any;
    destroy: () => void;
    private baseComponent;
    private progressUpdateTimer;
    constructor(props: ProgressBarProps);
    setVariant: (variant: any) => any;
    setSize: (size: any) => any;
    setState: (state: any) => any;
    getConfig: () => any;
    update: (props: any) => any;
    setValue(value: number): void;
    static create(props: ProgressBarProps): ProgressBar;
}
//# sourceMappingURL=ProgressBar.d.ts.map