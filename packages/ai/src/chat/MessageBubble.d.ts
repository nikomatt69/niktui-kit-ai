import { Widgets } from 'blessed';
export type MessageBubbleProps = {
    parent: Widgets.Node;
    role: 'user' | 'assistant';
    content: string;
};
export declare class MessageBubble {
    el: Widgets.BoxElement;
    constructor(props: MessageBubbleProps);
}
