import { Widgets } from 'blessed';
export type ChatMessage = {
    role: 'user' | 'assistant';
    content: string;
};
export type MessageHistoryProps = {
    parent: Widgets.Node;
    messages?: ChatMessage[];
};
export declare class MessageHistory {
    el: Widgets.BoxElement;
    private list;
    constructor(props: MessageHistoryProps);
    render(messages: ChatMessage[]): void;
}
