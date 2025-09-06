import { Button, Box, BaseProps } from '@tui-kit-ai/core';
import type { Widgets } from 'blessed';
import type { ActionsProps, ActionItem } from '../types';

export class Actions {
  public el: Widgets.BoxElement;
  private container: Box;
  private buttons: Button[] = [];
  private props: ActionsProps;

  constructor(props: ActionsProps) {
    this.props = props;
    
    this.container = new Box({
      parent: props.parent,
      top: props.top,
      left: props.left,
      right: props.right,
      bottom: props.bottom,
      width: props.width,
      height: props.height,
      focusable: false,
      bg: props.bg ?? 'black',
      fg: props.fg ?? 'white',
    });
    
    this.el = this.container.el;
    this.render();
  }

  private render() {
    // Clear existing buttons
    this.buttons.forEach(btn => btn.destroy());
    this.buttons = [];

    const { actions } = this.props;
    const buttonWidth = Math.floor((this.container.el.width as number - 2) / actions.length);
    
    actions.forEach((action, index) => {
      const button = new Button({
        parent: this.container.el,
        top: 0,
        left: index * buttonWidth,
        width: buttonWidth - 1,
        height: 1,
        content: action.icon ? `${action.icon} ${action.label}` : action.label,
        disabled: action.disabled,
        bg: 'blue',
        fg: 'white',
        borderStyle: 'line',
        borderColor: 'blue',
      });

      button.el.on('click', () => {
        if (!action.disabled && this.props.onAction) {
          this.props.onAction(action.id);
        }
      });

      // Handle keyboard navigation
      button.el.key('enter', () => {
        if (!action.disabled && this.props.onAction) {
          this.props.onAction(action.id);
        }
      });

      this.buttons.push(button);
    });

    this.container.el.screen?.render();
  }

  setActions(actions: ActionItem[]) {
    this.props.actions = actions;
    this.render();
  }

  setActionDisabled(actionId: string, disabled: boolean) {
    const action = this.props.actions.find(a => a.id === actionId);
    if (action) {
      action.disabled = disabled;
      this.render();
    }
  }

  focus() {
    if (this.buttons.length > 0) {
      this.buttons[0].focus();
    }
  }

  destroy() {
    this.buttons.forEach(btn => btn.destroy());
    this.container.el.detach();
  }
}