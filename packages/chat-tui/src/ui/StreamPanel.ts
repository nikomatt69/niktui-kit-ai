import { Box, BaseProps } from "@tui-kit-ai/core";
import type { Widgets } from "blessed";

export interface StreamPanelProps extends BaseProps {
}

export class StreamPanel {
  public el: Widgets.BoxElement;
  constructor(props: StreamPanelProps) {
    const box = new Box({
      parent: props.parent,
      top: props.top,
      left: props.left,
      right: props.right,
      bottom: props.bottom,
      width: props.width,
      height: props.height,
      label: " Stream ",
      borderStyle: "line",
      padding: [0, 1],
      focusable: props.focusable ?? true,
      keys: props.keys,
      mouse: props.mouse,
      scrollable: props.scrollable,
      bg: props.bg,
      fg: props.fg,
    });
    this.el = box.el;
  }
  setContent(text: string) {
    this.el.setContent(text);
    this.el.screen?.render();
  }
}
