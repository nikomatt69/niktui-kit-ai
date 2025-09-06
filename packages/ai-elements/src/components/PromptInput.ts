import { TextInput, Button, Box, BaseProps } from '@tui-kit-ai/core';
import type { Widgets } from 'blessed';
import type { PromptInputProps } from '../types';

export class PromptInput {
  public el: Widgets.BoxElement;
  private container: Box;
  private input: TextInput;
  private submitButton: Button;
  private props: PromptInputProps;

  constructor(props: PromptInputProps) {
    this.props = props;
    
    this.container = new Box({
      parent: props.parent,
      top: props.top,
      left: props.left,
      right: props.right,
      bottom: props.bottom,
      width: props.width,
      height: props.height,
      borderStyle: 'line',
      borderColor: 'cyan',
      padding: [1, 1],
      focusable: true,
      keys: true,
      mouse: true,
      bg: props.bg ?? 'black',
      fg: props.fg ?? 'white',
    });
    
    this.el = this.container.el;
    this.setupInput();
    this.setupSubmitButton();
    this.setupEventHandlers();
  }

  private setupInput() {
    this.input = new TextInput({
      parent: this.container.el,
      top: 0,
      left: 0,
      right: 8,
      height: 1,
      placeholder: this.props.placeholder || 'Type your message...',
      disabled: this.props.disabled || this.props.isLoading,
      bg: 'black',
      fg: 'white',
      borderStyle: 'line',
      borderColor: 'cyan',
    });
  }

  private setupSubmitButton() {
    this.submitButton = new Button({
      parent: this.container.el,
      top: 0,
      right: 0,
      width: 7,
      height: 1,
      content: this.props.isLoading ? '⏳' : 'Send',
      disabled: this.props.disabled || this.props.isLoading,
      bg: 'blue',
      fg: 'white',
      borderStyle: 'line',
      borderColor: 'blue',
    });
  }

  private setupEventHandlers() {
    // Handle Enter key
    this.input.el.key('enter', () => {
      this.handleSubmit();
    });

    // Handle submit button click
    this.submitButton.el.on('click', () => {
      this.handleSubmit();
    });

    // Handle Ctrl+Enter for new line
    this.input.el.key('C-m', () => {
      this.handleSubmit();
    });
  }

  private handleSubmit() {
    const value = this.input.getValue();
    if (value.trim() && !this.props.disabled && !this.props.isLoading) {
      this.props.onSubmit(value.trim());
      this.input.setValue('');
      this.input.focus();
    }
  }

  setLoading(isLoading: boolean) {
    this.props.isLoading = isLoading;
    this.submitButton.setContent(isLoading ? '⏳' : 'Send');
    this.submitButton.setDisabled(isLoading);
    this.input.setDisabled(isLoading);
    this.container.el.screen?.render();
  }

  setDisabled(disabled: boolean) {
    this.props.disabled = disabled;
    this.submitButton.setDisabled(disabled);
    this.input.setDisabled(disabled);
    this.container.el.screen?.render();
  }

  setPlaceholder(placeholder: string) {
    this.props.placeholder = placeholder;
    this.input.setPlaceholder(placeholder);
  }

  focus() {
    this.input.focus();
  }

  getValue(): string {
    return this.input.getValue();
  }

  setValue(value: string) {
    this.input.setValue(value);
  }

  clear() {
    this.input.setValue('');
  }

  destroy() {
    this.input.destroy();
    this.submitButton.destroy();
    this.container.el.detach();
  }
}