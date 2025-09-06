import { Widgets } from "blessed";
import { z } from 'zod';
import { BaseProps, Component } from "./BaseComponent";
import { BreadcrumbSchema } from "../types/component-schemas";
export type BreadcrumbItem = {
    id: string;
    label: string;
    href?: string;
    disabled?: boolean;
};
export type BreadcrumbProps = z.infer<typeof BreadcrumbSchema> & BaseProps;
export declare class Breadcrumb implements Component<Widgets.BoxElement> {
    el: Widgets.BoxElement;
    theme: any;
    destroy: () => void;
    private baseComponent;
    private props;
    constructor(props: BreadcrumbProps);
    setVariant: (variant: any) => any;
    setSize: (size: any) => any;
    setState: (state: any) => any;
    getConfig: () => any;
    update: (props: Partial<BaseProps>) => any;
    private renderItems;
    setItems(items: BreadcrumbItem[]): void;
    addItem(item: BreadcrumbItem): void;
    removeLastItem(): void;
    clear(): void;
    static create(props: BreadcrumbProps): Breadcrumb;
}
//# sourceMappingURL=Breadcrumb.d.ts.map