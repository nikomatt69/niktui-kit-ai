import { Box, BaseProps } from '@tui-kit-ai/core';
import type { Widgets } from 'blessed';
import type { ConversationProps } from '../types';
import { Message } from './Message';

export class Conversation {
  public el: Widgets.BoxElement;
  private container: Box;
  private messages: Message[] = [];
  private props: ConversationProps;

  constructor(props: ConversationProps) {
    this.props = props;
    
    this.container = new Box({
      parent: props.parent,
      top: props.top,
      left: props.left,
      right: props.right,
      bottom: props.bottom,
      width: props.width,
      height: props.height,
      scrollable: true,
      alwaysScroll: true,
      borderStyle: 'line',
      borderColor: 'cyan',
      padding: [1, 1],
      focusable: props.focusable ?? true,
      keys: props.keys,
      mouse: props.mouse,
      bg: props.bg ?? 'black',
      fg: props.fg ?? 'white',
    });
    
    this.el = this.container.el;
    this.render();
  }

  setMessages(messages: any[]) {
    this.props.messages = messages;
    this.render();
  }

  addMessage(message: any) {
    this.props.messages.push(message);
    this.render();
    this.scrollToBottom();
  }

  setLoading(isLoading: boolean) {
    this.props.isLoading = isLoading;
    this.render();
  }

  setError(error: string) {
    this.props.error = error;
    this.render();
  }

  private render() {
    // Clear existing messages
    this.messages.forEach(msg => msg.el.detach());
    this.messages = [];

    const { messages, isLoading, error } = this.props;
    
    if (error) {
      this.container.el.setContent(`{red-fg}Error: ${error}{/red-fg}`);
      this.container.el.screen?.render();
      return;
    }

    // Render messages
    let yOffset = 0;
    messages.forEach((message, index) => {
      const messageComponent = new Message({
        parent: this.container.el,
        top: yOffset,
        left: 0,
        right: 0,
        height: 'shrink',
        message,
        showActions: true,
        onAction: this.props.onMessage ? (action, msg) => {
          this.props.onMessage?.(msg);
        } : undefined,
      });
      
      this.messages.push(messageComponent);
      yOffset += messageComponent.el.height as number + 1;
    });

    // Show loading indicator
    if (isLoading) {
      const loadingText = '{yellow-fg}🤖 Assistant is thinking...{/yellow-fg}';
      const loadingBox = this.container.el.children[this.container.el.children.length - 1] as Widgets.BoxElement;
      if (loadingBox) {
        loadingBox.setContent(loadingText);
      }
    }

    this.scrollToBottom();
    this.container.el.screen?.render();
  }

  private scrollToBottom() {
    const scrollable: any = this.container.el as any;
    if (typeof scrollable.scrollTo === 'function') {
      scrollable.scrollTo(999999);
    } else {
      this.container.el.setScrollPerc(100);
    }
  }

  focus() {
    this.container.el.focus();
  }

  destroy() {
    this.messages.forEach(msg => msg.destroy());
    this.container.el.detach();
  }
}