import { Box, BaseProps } from "@tui-kit-ai/core";
import type { Widgets } from "blessed";
import blessed from "blessed";

export type ProviderOption = {
  id: string; // 'openai', 'anthropic', 'ollama'
  label: string;
  description?: string;
};

export interface ProviderSelectorProps extends BaseProps {
  options: ProviderOption[];
  onChange?: (id: string) => void;
}

export class ProviderSelector {
  public el: Widgets.BoxElement;
  private list: Widgets.ListElement;
  private onChange?: (providerId: string) => void;

  constructor(props: ProviderSelectorProps) {
    this.onChange = props.onChange;
    const container = new Box({
      parent: props.parent,
      top: props.top,
      left: props.left,
      right: props.right,
      bottom: props.bottom,
      width: props.width ?? 24,
      height: props.height ?? "100%",
      borderStyle: "line",
      label: " Provider ",
      focusable: props.focusable ?? true,
      keys: props.keys,
      mouse: props.mouse,
      scrollable: props.scrollable,
      bg: props.bg,
      fg: props.fg,
    });
    this.el = container.el;

    this.list = blessed.list({
      parent: this.el,
      top: 1,
      left: 0,
      right: 0,
      bottom: 0,
      keys: true,
      mouse: true,
      items: props.options.map((o) => o.label),
      style: {
        selected: { bg: "blue", fg: "white" },
      },
    });

    this.list.on("select", (_item, index) => {
      const opt = props.options[index];
      if (opt) this.onChange?.(opt.id);
    });
  }
}
