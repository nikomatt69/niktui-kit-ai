"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SelectionManager = exports.KEY = void 0;
exports.safeRender = safeRender;
exports.debouncedResize = debouncedResize;
exports.bindNav = bindNav;
exports.useTerminal = useTerminal;
exports.mountScreen = mountScreen;
const blessed_1 = __importDefault(require("blessed"));
// Centralized key mapping for consistent behavior
exports.KEY = {
    up: 'up',
    down: 'down',
    left: 'left',
    right: 'right',
    enter: 'enter',
    esc: 'escape',
    backspace: 'backspace',
    del: 'delete',
    pageUp: 'pageup',
    pageDown: 'pagedown',
    ctrlC: 'C-c',
    tab: 'tab',
    space: 'space',
    // Advanced navigation
    home: 'home',
    end: 'end',
    ctrlUp: 'C-up',
    ctrlDown: 'C-down',
    ctrlLeft: 'C-left',
    ctrlRight: 'C-right',
    ctrlHome: 'C-home',
    ctrlEnd: 'C-end',
    altUp: 'M-up',
    altDown: 'M-down',
    shiftTab: 'S-tab',
};
// Safe render with 60fps throttling
let raf = null;
function safeRender(screen) {
    if (raf)
        return;
    raf = setTimeout(() => {
        screen.render();
        raf = null;
    }, 16); // ~60fps
}
// Resize debouncing for stable layouts
let resizeTimer = null;
function debouncedResize(screen, callback) {
    if (resizeTimer)
        clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Recalculate layout for streaming content
        const minWidth = screen.minWidth || 0;
        const minHeight = screen.minHeight || 0;
        if (screen.width && typeof screen.width === 'number' && screen.width < minWidth) {
            screen.minWidth = Math.max(minWidth, screen.width);
        }
        if (screen.height && typeof screen.height === 'number' && screen.height < minHeight) {
            screen.minHeight = Math.max(minHeight, screen.height);
        }
        callback?.();
        safeRender(screen);
        resizeTimer = null;
    }, 120); // 120ms debounce
}
// Navigation binding utility for consistent behavior across components
function bindNav(node, opts) {
    if (opts.onUp && node.key)
        node.key([exports.KEY.up], opts.onUp);
    if (opts.onDown && node.key)
        node.key([exports.KEY.down], opts.onDown);
    if (opts.onHome && node.key)
        node.key([exports.KEY.home], opts.onHome);
    if (opts.onEnd && node.key)
        node.key([exports.KEY.end], opts.onEnd);
    if (opts.onCtrlHome && node.key)
        node.key([exports.KEY.ctrlHome], opts.onCtrlHome);
    if (opts.onCtrlEnd && node.key)
        node.key([exports.KEY.ctrlEnd], opts.onCtrlEnd);
    if (opts.onAltUp && node.key)
        node.key([exports.KEY.altUp], opts.onAltUp);
    if (opts.onAltDown && node.key)
        node.key([exports.KEY.altDown], opts.onAltDown);
    if (opts.onShiftTab && node.key)
        node.key([exports.KEY.shiftTab], opts.onShiftTab);
}
function useTerminal() {
    const screen = blessed_1.default.screen({
        smartCSR: true,
        dockBorders: true,
        fullUnicode: true,
    });
    // Global key handlers
    screen.key([exports.KEY.ctrlC], () => process.exit(0));
    return {
        screen,
        render: () => safeRender(screen)
    };
}
// Selection history utility for List/Table/Tree components
class SelectionManager {
    constructor() {
        this.history = new Map();
        this.currentId = null;
    }
    setSelection(id, index) {
        this.history.set(id, index);
        this.currentId = id;
    }
    getSelection(id) {
        return this.history.get(id);
    }
    // Try to restore selection by ID, fallback to clamped index
    restoreSelection(id, items, fallbackIndex = 0) {
        const savedIndex = this.history.get(id);
        if (savedIndex !== undefined && savedIndex < items.length) {
            return savedIndex;
        }
        return Math.min(fallbackIndex, Math.max(0, items.length - 1));
    }
    clearHistory() {
        this.history.clear();
        this.currentId = null;
    }
}
exports.SelectionManager = SelectionManager;
// Mount screen utility for consistent setup
function mountScreen(blessed) {
    const screen = blessed.screen({
        smartCSR: true,
        dockBorders: true,
        fullUnicode: true,
    });
    const render = () => safeRender(screen);
    screen.key([exports.KEY.ctrlC], () => process.exit(0));
    return { screen, render };
}
//# sourceMappingURL=useTerminal.js.map