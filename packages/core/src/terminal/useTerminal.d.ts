import { Widgets } from 'blessed';
export declare const KEY: {
    readonly up: "up";
    readonly down: "down";
    readonly left: "left";
    readonly right: "right";
    readonly enter: "enter";
    readonly esc: "escape";
    readonly backspace: "backspace";
    readonly del: "delete";
    readonly pageUp: "pageup";
    readonly pageDown: "pagedown";
    readonly ctrlC: "C-c";
    readonly tab: "tab";
    readonly space: "space";
    readonly home: "home";
    readonly end: "end";
    readonly ctrlUp: "C-up";
    readonly ctrlDown: "C-down";
    readonly ctrlLeft: "C-left";
    readonly ctrlRight: "C-right";
    readonly ctrlHome: "C-home";
    readonly ctrlEnd: "C-end";
    readonly altUp: "M-up";
    readonly altDown: "M-down";
    readonly shiftTab: "S-tab";
};
export declare function safeRender(screen: Widgets.Screen): void;
export declare function debouncedResize(screen: Widgets.Screen, callback?: () => void): void;
export declare function bindNav(node: any, opts: {
    onUp?: () => void;
    onDown?: () => void;
    onHome?: () => void;
    onEnd?: () => void;
    onCtrlHome?: () => void;
    onCtrlEnd?: () => void;
    onAltUp?: () => void;
    onAltDown?: () => void;
    onShiftTab?: () => void;
}): void;
export type TerminalContext = {
    screen: Widgets.Screen;
    render: () => void;
};
export declare function useTerminal(): TerminalContext;
export declare class SelectionManager {
    private history;
    private currentId;
    setSelection(id: string, index: number): void;
    getSelection(id: string): number | undefined;
    restoreSelection(id: string, items: any[], fallbackIndex?: number): number;
    clearHistory(): void;
}
export declare function mountScreen(blessed: typeof import('blessed')): {
    screen: Widgets.Screen;
    render: () => void;
};
//# sourceMappingURL=useTerminal.d.ts.map