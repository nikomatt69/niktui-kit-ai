"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogViewer = void 0;
const BaseComponent_1 = require("./BaseComponent");
class LogViewer {
    constructor(props) {
        // Implement required methods by delegating to base component
        this.setVariant = (variant) => this.baseComponent.setVariant(variant);
        this.setSize = (size) => this.baseComponent.setSize(size);
        this.setState = (state) => this.baseComponent.setState(state);
        this.getConfig = () => this.baseComponent.getConfig();
        this.update = (props) => this.baseComponent.update(props);
        this.props = props;
        this.maxLines = props.maxLines ?? 500;
        this.autoScroll = props.autoScroll ?? true;
        this.timestamp = props.timestamp ?? false;
        const comp = (0, BaseComponent_1.createBoxBase)({
            ...props,
            scrollable: true,
            label: props.label || ' Logs '
        }, 'log-viewer');
        this.el = comp.el;
        this.theme = comp.theme;
        this.destroy = comp.destroy;
        this.baseComponent = comp;
    }
    push(line) {
        const content = (this.el.getContent() || '').split('\n');
        const timestamp = this.timestamp ? `[${new Date().toLocaleTimeString()}] ` : '';
        content.push(timestamp + line);
        const sliced = content.slice(-this.maxLines);
        this.el.setContent(sliced.join('\n'));
        if (this.autoScroll) {
            this.el.setScrollPerc(100);
        }
        this.el.screen.render();
    }
    // Method to set max lines
    setMaxLines(maxLines) {
        this.maxLines = maxLines;
        const content = (this.el.getContent() || '').split('\n');
        const sliced = content.slice(-this.maxLines);
        this.el.setContent(sliced.join('\n'));
        this.el.screen.render();
    }
    // Method to toggle auto scroll
    setAutoScroll(autoScroll) {
        this.autoScroll = autoScroll;
    }
    // Method to toggle timestamp
    setTimestamp(timestamp) {
        this.timestamp = timestamp;
    }
    // Method to clear logs
    clear() {
        this.el.setContent('');
        this.el.screen.render();
    }
    // Method to get current log count
    getLogCount() {
        const content = this.el.getContent() || '';
        return content.split('\n').filter(line => line.trim()).length;
    }
    // Method to scroll to top
    scrollToTop() {
        this.el.setScrollPerc(0);
        this.el.screen.render();
    }
    // Method to scroll to bottom
    scrollToBottom() {
        this.el.setScrollPerc(100);
        this.el.screen.render();
    }
    // Static method to create log viewer with specific configuration
    static create(props) {
        return new LogViewer(props);
    }
}
exports.LogViewer = LogViewer;
//# sourceMappingURL=LogViewer.js.map