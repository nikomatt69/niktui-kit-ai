import { Widgets } from 'blessed';
import { BaseProps, Component } from './BaseComponent';
import { ComponentVariant, ComponentSize, ComponentState } from '../theming/design-tokens';
export type CardProps = BaseProps & {
    title?: string;
    subtitle?: string;
    content?: string;
    footer?: string;
    header?: boolean;
    showFooter?: boolean;
    clickable?: boolean;
    onClick?: () => void;
    onHover?: () => void;
    onFocus?: () => void;
    headerStyle?: Record<string, any>;
    contentStyle?: Record<string, any>;
    footerStyle?: Record<string, any>;
    selectable?: boolean;
    selected?: boolean;
    onSelect?: (selected: boolean) => void;
};
export declare class Card implements Component<Widgets.BoxElement> {
    el: Widgets.BoxElement;
    theme: any;
    destroy: () => void;
    private baseComponent;
    private props;
    private currentVariant;
    private currentSize;
    private currentState;
    private headerBox?;
    private contentBox?;
    private footerBox?;
    constructor(props: CardProps);
    setVariant: (variant: ComponentVariant) => any;
    setSize: (size: ComponentSize) => any;
    setState: (state: ComponentState) => any;
    getConfig: () => any;
    update: (props: Partial<BaseProps>) => any;
    private setupCardStructure;
    private setupEventHandlers;
    private applyCardStyling;
    private applyCustomCardStyling;
    setCardVariant(variant: ComponentVariant): void;
    setCardStyle(style: 'elevated' | 'outlined' | 'filled' | 'ghost'): void;
    setCardSize(size: ComponentSize): void;
    setCardState(state: ComponentState): void;
    setSelected(selected: boolean): void;
    setContent(content: string): void;
    setTitle(title: string): void;
    setSubtitle(subtitle: string): void;
    setFooter(footer: string): void;
    getCardConfig(): {
        variant: ComponentVariant;
        size: ComponentSize;
        state: ComponentState;
        selected: boolean | undefined;
        clickable: boolean | undefined;
        selectable: boolean | undefined;
    };
    static create(props: CardProps): Card;
    static createGrid(cards: CardProps[], options?: {
        columns?: number;
        spacing?: number;
        alignment?: 'start' | 'center' | 'end';
    }): Card[];
    static createCarousel(cards: CardProps[], options?: {
        spacing?: number;
        autoScroll?: boolean;
        scrollInterval?: number;
    }): Card[];
}
//# sourceMappingURL=Card.d.ts.map