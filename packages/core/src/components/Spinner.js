"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Spinner = void 0;
const BaseComponent_1 = require("./BaseComponent");
const design_tokens_1 = require("../theming/design-tokens");
// Unicode frames for modern terminals, ASCII fallback for legacy
const unicodeFrames = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
const asciiFrames = ['-', '\\', '|', '/'];
const frames = design_tokens_1.CAP.unicode ? unicodeFrames : asciiFrames;
class Spinner {
    constructor(props) {
        this.idx = 0;
        // Implement required methods by delegating to base component
        this.setVariant = (variant) => this.baseComponent.setVariant(variant);
        this.setSize = (size) => this.baseComponent.setSize(size);
        this.setState = (state) => this.baseComponent.setState(state);
        this.getConfig = () => this.baseComponent.getConfig();
        this.update = (props) => this.baseComponent.update(props);
        const comp = (0, BaseComponent_1.createBoxBase)({
            ...props,
            borderStyle: 'none'
        }, 'spinner');
        this.el = comp.el;
        this.theme = comp.theme;
        this.destroy = () => {
            this.stop();
            comp.destroy();
        };
        this.baseComponent = comp;
        // Do not auto-start to avoid background timers when unused
    }
    start(text, intervalMs = 80) {
        if (this.timer)
            clearInterval(this.timer);
        this.timer = setInterval(() => {
            this.el.setContent(`${frames[this.idx = (this.idx + 1) % frames.length]} ${text || ''}`);
            this.el.screen.render();
        }, intervalMs);
    }
    stop() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = undefined;
        }
    }
    // Static method to create spinner with specific configuration
    static create(props) {
        return new Spinner(props);
    }
}
exports.Spinner = Spinner;
//# sourceMappingURL=Spinner.js.map