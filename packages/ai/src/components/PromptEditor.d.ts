import blessed from "blessed";
export interface PromptEditorProps {
    parent?: blessed.Widgets.Node;
    top?: string | number;
    left?: string | number;
    width?: string | number;
    height?: string | number;
    right?: string | number;
    bottom?: string | number;
    value?: string;
    placeholder?: string;
    bg?: string;
    fg?: string;
    border?: boolean;
    borderColor?: string;
    multiline?: boolean;
    maxLength?: number;
    submitOnEnter?: boolean;
    enableVariables?: boolean;
    enableSnippets?: boolean;
    showCharCount?: boolean;
    showLineNumbers?: boolean;
    onChange?: (value: string) => void;
    onSubmit?: (value: string) => void;
    onFocus?: () => void;
    onBlur?: () => void;
    onVariableDetected?: (variables: string[]) => void;
}
export interface Snippet {
    name: string;
    description: string;
    content: string;
    trigger?: string;
}
export declare class PromptEditor {
    el: blessed.Widgets.TextareaElement;
    private statusBar?;
    private snippetMenu?;
    private cursorPosition;
    private options;
    private snippets;
    private variables;
    private defaultSnippets;
    constructor(props: PromptEditorProps);
    private createEditor;
    private createStatusBar;
    private setupEventHandlers;
    private handleChange;
    private handleSubmit;
    private detectVariables;
    private handleSnippetTrigger;
    private insertSnippet;
    private showSnippetMenu;
    private hideSnippetMenu;
    private showVariableSuggestions;
    private showPlaceholder;
    private hidePlaceholder;
    private getStatusText;
    private updateStatusBar;
    getValue(): string;
    setValue(value: string): void;
    focus(): void;
    clear(): void;
    insertText(text: string): void;
    addSnippet(snippet: Snippet): void;
    getVariables(): string[];
    replaceVariables(replacements: Record<string, string>): void;
}
export default PromptEditor;
