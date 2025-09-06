import { Box, Button, BaseProps } from '@tui-kit-ai/core';
import type { Widgets } from 'blessed';
import type { SourcesProps, Source } from '../types';

export class Sources {
  public el: Widgets.BoxElement;
  private container: Box;
  private headerBox: Box;
  private sourcesBox: Box;
  private buttons: Button[] = [];
  private props: SourcesProps;

  constructor(props: SourcesProps) {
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
      borderColor: 'green',
      focusable: props.focusable ?? true,
      keys: props.keys,
      mouse: props.mouse,
      bg: props.bg ?? 'black',
      fg: props.fg ?? 'white',
    });
    
    this.el = this.container.el;
    this.render();
  }

  private render() {
    const { sources } = this.props;
    
    // Header
    this.headerBox = new Box({
      parent: this.container.el,
      top: 0,
      left: 0,
      right: 0,
      height: 1,
      borderStyle: 'line',
      borderColor: 'green',
      bg: 'green',
      fg: 'black',
    });

    this.headerBox.el.setContent(`{bold}📚 Sources (${sources.length}){/bold}`);

    // Sources container
    this.sourcesBox = new Box({
      parent: this.container.el,
      top: 1,
      left: 0,
      right: 0,
      bottom: 0,
      scrollable: true,
      alwaysScroll: true,
      borderStyle: 'line',
      borderColor: 'green',
      padding: [1, 1],
      focusable: false,
      bg: 'black',
      fg: 'white',
    });

    // Clear existing buttons
    this.buttons.forEach(btn => btn.destroy());
    this.buttons = [];

    // Create source buttons
    sources.forEach((source, index) => {
      const button = new Button({
        parent: this.sourcesBox.el,
        top: index * 3,
        left: 0,
        right: 0,
        height: 3,
        content: this.formatSource(source),
        bg: 'green',
        fg: 'white',
        borderStyle: 'line',
        borderColor: 'green',
      });

      button.el.on('click', () => {
        this.handleSourceClick(source);
      });

      button.el.key('enter', () => {
        this.handleSourceClick(source);
      });

      this.buttons.push(button);
    });

    this.container.el.screen?.render();
  }

  private formatSource(source: Source): string {
    const typeIcon = this.getTypeIcon(source.type);
    const title = source.title || 'Untitled';
    const url = source.url ? `\n{grey-fg}🔗 ${source.url}{/grey-fg}` : '';
    
    return `${typeIcon} {bold}${title}{/bold}${url}`;
  }

  private getTypeIcon(type?: string): string {
    switch (type) {
      case 'web':
        return '🌐';
      case 'document':
        return '📄';
      case 'file':
        return '📁';
      default:
        return '📚';
    }
  }

  private handleSourceClick(source: Source) {
    if (this.props.onSourceClick) {
      this.props.onSourceClick(source);
    }
  }

  setSources(sources: Source[]) {
    this.props.sources = sources;
    this.render();
  }

  addSource(source: Source) {
    this.props.sources.push(source);
    this.render();
  }

  removeSource(sourceId: string) {
    this.props.sources = this.props.sources.filter(s => s.id !== sourceId);
    this.render();
  }

  clearSources() {
    this.props.sources = [];
    this.render();
  }

  focus() {
    this.container.el.focus();
  }

  destroy() {
    this.buttons.forEach(btn => btn.destroy());
    this.headerBox?.destroy();
    this.sourcesBox?.destroy();
    this.container.el.detach();
  }
}