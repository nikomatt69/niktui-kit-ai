import { Widgets } from "blessed";
import { z } from 'zod';
import { BaseProps, Component } from "./BaseComponent";
import { BadgeSchema } from "../types/component-schemas";
export type BadgeProps = z.infer<typeof BadgeSchema>;
export declare class Badge implements Component<Widgets.BoxElement> {
    el: Widgets.BoxElement;
    theme: any;
    destroy: () => void;
    private baseComponent;
    private props;
    constructor(props: BadgeProps);
    setVariant: (variant: any) => any;
    setSize: (size: any) => any;
    setState: (state: any) => any;
    getConfig: () => any;
    update: (props: Partial<BaseProps>) => any;
    setText(text: string): void;
    setBadgeVariant(variant: BadgeProps['variant'] extends string ? BadgeProps['variant'] : any): void;
    static create(props: BadgeProps): Badge;
}
//# sourceMappingURL=Badge.d.ts.map