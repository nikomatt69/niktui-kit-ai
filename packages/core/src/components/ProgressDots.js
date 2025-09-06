"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProgressDots = void 0;
const BaseComponent_1 = require("./BaseComponent");
class ProgressDots {
    constructor(props) {
        this.idx = 0;
        // Implement required methods by delegating to base component
        this.setVariant = (variant) => this.baseComponent.setVariant(variant);
        this.setSize = (size) => this.baseComponent.setSize(size);
        this.setState = (state) => this.baseComponent.setState(state);
        this.getConfig = () => this.baseComponent.getConfig();
        this.update = (props) => this.baseComponent.update(props);
        this.props = props;
        this.dots = props.dots || ['', '.', '..', '...'];
        this.dotCount = props.dotCount || this.dots.length;
        const comp = (0, BaseComponent_1.createBoxBase)({
            ...props,
            borderStyle: 'none',
        }, 'progress-dots');
        this.el = comp.el;
        this.theme = comp.theme;
        this.destroy = () => {
            if (this.timer) {
                clearInterval(this.timer);
            }
            comp.destroy();
        };
        this.baseComponent = comp;
        this.start(props.text, props.intervalMs);
    }
    start(text, intervalMs = 300) {
        if (this.timer) {
            clearInterval(this.timer);
        }
        const interval = intervalMs;
        this.timer = setInterval(() => {
            this.idx = (this.idx + 1) % this.dotCount;
            this.renderDots(text);
        }, interval);
    }
    renderDots(text) {
        const dots = this.dots[this.idx] || '';
        const content = `${text || ''}${dots}`;
        this.el.setContent(content);
        this.el.screen.render();
    }
    // Method to set progress text
    setText(text) {
        this.props.text = text;
        this.renderDots(text);
    }
    // Method to set dots pattern
    setDots(dots) {
        this.dots = dots;
        this.dotCount = dots.length;
        this.idx = 0;
        this.renderDots(this.props.text);
    }
    // Method to set dot count
    setDotCount(count) {
        this.dotCount = count;
        this.idx = 0;
        this.renderDots(this.props.text);
    }
    // Method to set interval
    setInterval(intervalMs) {
        this.props.intervalMs = intervalMs;
        this.start(this.props.text, intervalMs);
    }
    // Method to stop animation
    stop() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = undefined;
        }
    }
    // Method to pause animation
    pause() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = undefined;
        }
    }
    // Method to resume animation
    resume() {
        if (!this.timer) {
            this.start(this.props.text, this.props.intervalMs);
        }
    }
    // Method to reset animation
    reset() {
        this.idx = 0;
        this.renderDots(this.props.text);
    }
    // Method to set custom dots
    setCustomDots(dots) {
        this.dots = dots;
        this.dotCount = dots.length;
        this.idx = 0;
        this.renderDots(this.props.text);
    }
    // Method to get current dot index
    getCurrentDotIndex() {
        return this.idx;
    }
    // Method to get current dots
    getCurrentDots() {
        return this.dots[this.idx] || '';
    }
    // Method to check if running
    isRunning() {
        return this.timer !== undefined;
    }
    // Static method to create progress dots with specific configuration
    static create(props) {
        return new ProgressDots(props);
    }
    // Static method to create simple loading dots
    static loading(text) {
        return new ProgressDots({ text, intervalMs: 300 });
    }
    // Static method to create fast loading dots
    static fast(text) {
        return new ProgressDots({ text, intervalMs: 150 });
    }
    // Static method to create slow loading dots
    static slow(text) {
        return new ProgressDots({ text, intervalMs: 500 });
    }
}
exports.ProgressDots = ProgressDots;
//# sourceMappingURL=ProgressDots.js.map