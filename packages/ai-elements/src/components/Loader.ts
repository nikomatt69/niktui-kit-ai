import { Box, BaseProps } from '@tui-kit-ai/core';
import type { Widgets } from 'blessed';
import type { LoaderProps } from '../types';

export class Loader {
  public el: Widgets.BoxElement;
  private container: Box;
  private props: LoaderProps;
  private animationInterval?: NodeJS.Timeout;
  private frame = 0;

  constructor(props: LoaderProps) {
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
    this.startAnimation();
  }

  private startAnimation() {
    const { type = 'spinner', text = 'Loading...', size = 'medium' } = this.props;
    
    this.animationInterval = setInterval(() => {
      this.frame++;
      this.render();
    }, 150);
  }

  private render() {
    const { type = 'spinner', text = 'Loading...', size = 'medium' } = this.props;
    
    let animation: string;
    
    switch (type) {
      case 'spinner':
        animation = this.getSpinnerAnimation();
        break;
      case 'dots':
        animation = this.getDotsAnimation();
        break;
      case 'pulse':
        animation = this.getPulseAnimation();
        break;
      default:
        animation = this.getSpinnerAnimation();
    }
    
    const sizePrefix = size === 'large' ? '  ' : size === 'medium' ? ' ' : '';
    const content = `${sizePrefix}{yellow-fg}${animation}{/yellow-fg} ${text}`;
    
    this.container.el.setContent(content);
    this.container.el.screen?.render();
  }

  private getSpinnerAnimation(): string {
    const spinners = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
    return spinners[this.frame % spinners.length];
  }

  private getDotsAnimation(): string {
    const dots = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
    return dots[this.frame % dots.length];
  }

  private getPulseAnimation(): string {
    const pulses = ['●', '○', '●', '○'];
    return pulses[this.frame % pulses.length];
  }

  setText(text: string) {
    this.props.text = text;
    this.render();
  }

  setType(type: 'spinner' | 'dots' | 'pulse') {
    this.props.type = type;
    this.render();
  }

  setSize(size: 'small' | 'medium' | 'large') {
    this.props.size = size;
    this.render();
  }

  destroy() {
    if (this.animationInterval) {
      clearInterval(this.animationInterval);
    }
    this.container.el.detach();
  }
}