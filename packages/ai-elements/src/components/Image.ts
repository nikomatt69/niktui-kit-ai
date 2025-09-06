import { Box, BaseProps } from '@tui-kit-ai/core';
import type { Widgets } from 'blessed';
import type { ImageProps } from '../types';

export class Image {
  public el: Widgets.BoxElement;
  private container: Box;
  private props: ImageProps;

  constructor(props: ImageProps) {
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
      borderColor: 'magenta',
      focusable: props.focusable ?? false,
      keys: props.keys,
      mouse: props.mouse,
      bg: props.bg ?? 'black',
      fg: props.fg ?? 'white',
    });
    
    this.el = this.container.el;
    this.render();
  }

  private render() {
    const { src, alt = 'Image', width = 20, height = 10 } = this.props;
    
    // Since we can't display actual images in terminal, we'll create an ASCII representation
    const asciiImage = this.generateASCIIImage(width, height);
    
    let content = `{bold}🖼️ Image{/bold}\n`;
    content += `{grey-fg}Source: ${src}{/grey-fg}\n`;
    content += `{grey-fg}Alt: ${alt}{/grey-fg}\n\n`;
    content += asciiImage;
    
    this.container.el.setContent(content);
    this.container.el.screen?.render();
  }

  private generateASCIIImage(width: number, height: number): string {
    // Generate a simple ASCII art representation
    const lines: string[] = [];
    
    // Top border
    lines.push('┌' + '─'.repeat(width - 2) + '┐');
    
    // Middle lines with some pattern
    for (let i = 0; i < height - 2; i++) {
      let line = '│';
      for (let j = 0; j < width - 2; j++) {
        // Create a simple pattern
        if ((i + j) % 3 === 0) {
          line += '█';
        } else if ((i + j) % 3 === 1) {
          line += '▓';
        } else {
          line += '░';
        }
      }
      line += '│';
      lines.push(line);
    }
    
    // Bottom border
    lines.push('└' + '─'.repeat(width - 2) + '┘');
    
    return lines.join('\n');
  }

  setSrc(src: string) {
    this.props.src = src;
    this.render();
  }

  setAlt(alt: string) {
    this.props.alt = alt;
    this.render();
  }

  setDimensions(width: number, height: number) {
    this.props.width = width;
    this.props.height = height;
    this.render();
  }

  focus() {
    this.container.el.focus();
  }

  destroy() {
    this.container.el.detach();
  }
}