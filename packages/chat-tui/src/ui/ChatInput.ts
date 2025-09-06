import { Box, Button, TextInput, BaseProps } from "@tui-kit-ai/core";
import type { Widgets } from "blessed";

export interface ChatInputProps extends BaseProps {
  onSubmit?: (text: string) => void;
}

export class ChatInput {
  public el: Widgets.BoxElement;
  private input: TextInput;
  private send: Button;
  private onSubmit?: (text: string) => void;

  constructor(props: ChatInputProps) {
    this.onSubmit = props.onSubmit;

    const container = new Box({
      parent: props.parent,
      top: props.top,
      left: props.left,
      right: props.right,
      bottom: props.bottom,
      width: props.width,
      height: props.height ?? 3,
      borderStyle: "line",
      padding: [0, 1],
      focusable: props.focusable ?? true,
      keys: props.keys,
      mouse: props.mouse,
      scrollable: props.scrollable,
      bg: props.bg,
      fg: props.fg,
    });
    this.el = container.el;

    this.input = new TextInput({
      parent: this.el,
      left: 1,
      top: 0,
      right: 12,
      height: 3,
      label: " Message ",
      keys: true,
      focus: true,
      mouse: true,
      onSubmit: (v) => this.submit(v),
    });

    this.send = new Button({
      parent: this.el,
      right: 1,
      top: 0,
      width: 10,
      height: 3,
      text: "Send",
      variant: "primary",
      onClick: () => this.submit(this.input.getValue()),
    });
  }

  focus() {
    this.input.focus();
  }

  clear() {
    this.input.setValue("");
  }

  onSubmitChange(handler: (text: string) => void) {
    this.onSubmit = handler;
  }

  private submit(v: string) {
    const text = (v || "").trim();
    if (!text) return;
    this.onSubmit?.(text);
    this.clear();
    this.focus();
  }
}
