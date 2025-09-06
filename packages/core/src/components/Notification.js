"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Notification = void 0;
const BaseComponent_1 = require("./BaseComponent");
class Notification {
    constructor(props) {
        // Implement required methods by delegating to base component
        this.setVariant = (variant) => this.baseComponent.setVariant(variant);
        this.setSize = (size) => this.baseComponent.setSize(size);
        this.setState = (state) => this.baseComponent.setState(state);
        this.getConfig = () => this.baseComponent.getConfig();
        this.update = (props) => this.baseComponent.update(props);
        this.props = props;
        const comp = (0, BaseComponent_1.createBoxBase)({
            ...props,
            borderStyle: 'line',
            label: props.title || ' Notification '
        }, 'notification');
        this.el = comp.el;
        this.theme = comp.theme;
        this.destroy = () => {
            if (this.timer) {
                clearTimeout(this.timer);
            }
            comp.destroy();
        };
        this.baseComponent = comp;
        this.el.setContent(props.message);
        this.applyTypeStyling();
        // Auto-close if enabled
        if (props.autoClose !== false && props.duration) {
            this.timer = setTimeout(() => {
                this.close();
            }, props.duration);
        }
    }
    applyTypeStyling() {
        const { type } = this.props;
        switch (type) {
            case 'success':
                this.el.style.border = { fg: 'green' };
                this.el.style.fg = 'green';
                break;
            case 'warning':
                this.el.style.border = { fg: 'yellow' };
                this.el.style.fg = 'yellow';
                break;
            case 'error':
                this.el.style.border = { fg: 'red' };
                this.el.style.fg = 'red';
                break;
            case 'info':
            default:
                this.el.style.border = { fg: 'blue' };
                this.el.style.fg = 'blue';
                break;
        }
        this.el.screen.render();
    }
    // Method to set notification message
    setMessage(message) {
        this.props.message = message;
        this.el.setContent(message);
        this.el.screen.render();
    }
    // Method to set notification title
    setTitle(title) {
        this.props.title = title;
        this.el.setLabel(` ${title} `);
        this.el.screen.render();
    }
    // Method to set notification type
    setType(type) {
        this.props.type = type;
        this.applyTypeStyling();
    }
    // Method to set duration
    setDuration(duration) {
        this.props.duration = duration;
        if (this.timer) {
            clearTimeout(this.timer);
        }
        if (this.props.autoClose !== false && duration) {
            this.timer = setTimeout(() => {
                this.close();
            }, duration);
        }
    }
    // Method to enable/disable auto close
    setAutoClose(autoClose) {
        this.props.autoClose = autoClose;
        if (autoClose && this.props.duration) {
            this.setDuration(this.props.duration);
        }
        else if (this.timer) {
            clearTimeout(this.timer);
        }
    }
    // Method to close notification
    close() {
        this.destroy();
    }
    // Method to show notification
    show() {
        this.el.show();
        this.el.screen.render();
    }
    // Method to hide notification
    hide() {
        this.el.hide();
        this.el.screen.render();
    }
    // Method to get notification type
    getType() {
        return this.props.type || 'info';
    }
    // Method to get notification message
    getMessage() {
        return this.props.message;
    }
    // Static method to create notification with specific configuration
    static create(props) {
        return new Notification(props);
    }
    // Static method to create info notification
    static info(message, title) {
        return new Notification({ message, title, type: 'info' });
    }
    // Static method to create success notification
    static success(message, title) {
        return new Notification({ message, title, type: 'success' });
    }
    // Static method to create warning notification
    static warning(message, title) {
        return new Notification({ message, title, type: 'warning' });
    }
    // Static method to create error notification
    static error(message, title) {
        return new Notification({ message, title, type: 'error' });
    }
}
exports.Notification = Notification;
//# sourceMappingURL=Notification.js.map