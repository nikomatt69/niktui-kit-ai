import { Widgets } from 'blessed';
import { BaseProps, Component } from './BaseComponent';
import { ComponentVariant, ComponentSize, ComponentState } from '../theming/design-tokens';
export type ScrollableProps = BaseProps & {
    content?: string;
    scrollable?: boolean;
    alwaysScroll?: boolean;
    scrollableOptions?: {
        scrollbar?: {
            ch?: string;
            style?: Record<string, any>;
        };
        track?: {
            bg?: string;
            ch?: string;
            style?: Record<string, any>;
        };
    };
};
export declare class Scrollable implements Component<Widgets.BoxElement> {
    el: Widgets.BoxElement;
    theme: any;
    destroy: () => void;
    private baseComponent;
    private props;
    constructor(props: ScrollableProps);
    setVariant: (variant: ComponentVariant) => any;
    setSize: (size: ComponentSize) => any;
    setState: (state: ComponentState) => any;
    getConfig: () => any;
    update: (props: Partial<BaseProps>) => any;
    private setupScrollbar;
    setContent(content: string): void;
    appendContent(content: string): void;
    prependContent(content: string): void;
    clearContent(): void;
    scrollToTop(): void;
    scrollToBottom(): void;
    scrollTo(percentage: number): void;
    scrollUp(lines?: number): void;
    scrollDown(lines?: number): void;
    getScrollPosition(): number;
    getScrollHeight(): number;
    getVisibleHeight(): number;
    isScrollable(): boolean;
    setScrollable(scrollable: boolean): void;
    setAlwaysScroll(alwaysScroll: boolean): void;
    getContent(): string;
    getContentLength(): number;
    getLineCount(): number;
    isAtTop(): boolean;
    isAtBottom(): boolean;
    scrollToLine(lineNumber: number): void;
    static create(props: ScrollableProps): Scrollable;
    static logViewer(content?: string): Scrollable;
    static textViewer(content?: string): Scrollable;
}
//# sourceMappingURL=Scrollable.d.ts.map