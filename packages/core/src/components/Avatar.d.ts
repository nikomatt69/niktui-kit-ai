import { Widgets } from "blessed";
import { z } from 'zod';
import { BaseProps, Component } from "./BaseComponent";
import { AvatarSchema } from "../types/component-schemas";
export type AvatarProps = z.infer<typeof AvatarSchema>;
export declare class Avatar implements Component<Widgets.BoxElement> {
    el: Widgets.BoxElement;
    theme: any;
    destroy: () => void;
    private baseComponent;
    private props;
    constructor(props: AvatarProps);
    setVariant: (variant: any) => any;
    setSize: (size: any) => any;
    setState: (state: any) => any;
    getConfig: () => any;
    update: (props: Partial<BaseProps>) => any;
    setInitials(initials: string): void;
    setAvatarSize(size: "sm" | "md" | "lg"): void;
    static create(props: AvatarProps): Avatar;
}
//# sourceMappingURL=Avatar.d.ts.map