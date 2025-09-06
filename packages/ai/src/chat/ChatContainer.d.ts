import { Widgets } from 'blessed';
import { AIService, Message } from '../streaming/AIService';
export type ChatContainerProps = {
    parent: Widgets.Node;
    messages: Message[];
    ai?: AIService;
    systemPrompt?: string;
    onMessageSubmit?: (content: string) => Promise<void> | void;
    onError?: (error: Error) => void;
};
export declare class ChatContainer {
    root: Widgets.BoxElement;
    history: Widgets.BoxElement;
    input: Widgets.TextboxElement;
    statusBar: Widgets.BoxElement;
    errorToast: Widgets.BoxElement;
    private currentStream;
    private messages;
    constructor(props: ChatContainerProps);
    private addMessage;
    private handleAIResponse;
    renderMessages(): void;
    private showError;
    addUserMessage(content: string): void;
    addAssistantMessage(content: string): void;
    clearMessages(): void;
    destroy(): void;
}
