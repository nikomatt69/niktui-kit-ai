import { Box, Button, BaseProps } from '@tui-kit-ai/core';
import type { Widgets } from 'blessed';
import type { SuggestionProps } from '../types';

export class Suggestion {
  public el: Widgets.BoxElement;
  private container: Box;
  private headerBox: Box;
  private suggestionsBox: Box;
  private buttons: Button[] = [];
  private props: SuggestionProps;

  constructor(props: SuggestionProps) {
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
    const { suggestions } = this.props;
    
    // Header
    this.headerBox = new Box({
      parent: this.container.el,
      top: 0,
      left: 0,
      right: 0,
      height: 1,
      borderStyle: 'line',
      borderColor: 'magenta',
      bg: 'magenta',
      fg: 'black',
    });

    this.headerBox.el.setContent(`{bold}💡 Suggestions:{/bold}`);

    // Suggestions container
    this.suggestionsBox = new Box({
      parent: this.container.el,
      top: 1,
      left: 0,
      right: 0,
      bottom: 0,
      scrollable: true,
      alwaysScroll: true,
      borderStyle: 'line',
      borderColor: 'magenta',
      padding: [1, 1],
      focusable: false,
      bg: 'black',
      fg: 'white',
    });

    // Clear existing buttons
    this.buttons.forEach(btn => btn.destroy());
    this.buttons = [];

    // Create suggestion buttons
    suggestions.forEach((suggestion, index) => {
      const button = new Button({
        parent: this.suggestionsBox.el,
        top: index * 2,
        left: 0,
        right: 0,
        height: 2,
        content: `💡 ${suggestion}`,
        bg: 'magenta',
        fg: 'white',
        borderStyle: 'line',
        borderColor: 'magenta',
      });

      button.el.on('click', () => {
        this.handleSuggestionSelect(suggestion);
      });

      button.el.key('enter', () => {
        this.handleSuggestionSelect(suggestion);
      });

      this.buttons.push(button);
    });

    this.container.el.screen?.render();
  }

  private handleSuggestionSelect(suggestion: string) {
    if (this.props.onSelect) {
      this.props.onSelect(suggestion);
    }
  }

  setSuggestions(suggestions: string[]) {
    this.props.suggestions = suggestions;
    this.render();
  }

  addSuggestion(suggestion: string) {
    this.props.suggestions.push(suggestion);
    this.render();
  }

  removeSuggestion(suggestion: string) {
    this.props.suggestions = this.props.suggestions.filter(s => s !== suggestion);
    this.render();
  }

  clearSuggestions() {
    this.props.suggestions = [];
    this.render();
  }

  focus() {
    this.container.el.focus();
  }

  destroy() {
    this.buttons.forEach(btn => btn.destroy());
    this.headerBox?.destroy();
    this.suggestionsBox?.destroy();
    this.container.el.detach();
  }
}