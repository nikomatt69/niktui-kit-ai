import blessed from 'blessed';
import {
  Conversation,
  Message,
  PromptInput,
  Response,
  Actions,
  Branch,
  Suggestion,
  CodeBlock,
  Image,
  Loader,
  Reasoning,
  Sources,
  Task,
  Tool,
  WebPreview,
} from '@tui-kit-ai/ai-elements';
import type { Message as AIMessage } from 'ai';

class AIElementsDemo {
  private screen: blessed.Widgets.Screen;
  private conversation: Conversation;
  private promptInput: PromptInput;
  private response: Response;
  private actions: Actions;
  private branch: Branch;
  private suggestion: Suggestion;
  private codeBlock: CodeBlock;
  private image: Image;
  private loader: Loader;
  private reasoning: Reasoning;
  private sources: Sources;
  private task: Task;
  private tool: Tool;
  private webPreview: WebPreview;

  constructor() {
    this.screen = blessed.screen({
      smartCSR: true,
      title: 'AI Elements Demo - Terminal UI Components',
      autoPadding: true,
    });

    this.setupComponents();
    this.setupEventHandlers();
    this.showDemo();
  }

  private setupComponents() {
    // Main conversation area
    this.conversation = new Conversation({
      parent: this.screen,
      top: 0,
      left: 0,
      right: '50%',
      bottom: 4,
      messages: [
        { role: 'user', content: 'Hello! Can you help me with a coding problem?' },
        { role: 'assistant', content: 'Of course! I\'d be happy to help you with your coding problem. What specific issue are you facing?' },
      ],
      onMessage: (message) => {
        console.log('Message received:', message);
      },
    });

    // Prompt input
    this.promptInput = new PromptInput({
      parent: this.screen,
      left: 0,
      right: '50%',
      bottom: 0,
      height: 4,
      placeholder: 'Type your message here...',
      onSubmit: (text) => {
        this.handleUserInput(text);
      },
    });

    // Right side components
    this.setupRightSideComponents();
  }

  private setupRightSideComponents() {
    // Response component
    this.response = new Response({
      parent: this.screen,
      top: 0,
      left: '50%',
      right: 0,
      height: '15%',
      content: 'This is a sample response from the AI assistant.',
    });

    // Actions component
    this.actions = new Actions({
      parent: this.screen,
      top: '15%',
      left: '50%',
      right: 0,
      height: '10%',
      actions: [
        { id: 'copy', label: 'Copy', icon: '📋' },
        { id: 'retry', label: 'Retry', icon: '🔄' },
        { id: 'like', label: 'Like', icon: '👍' },
        { id: 'dislike', label: 'Dislike', icon: '👎' },
      ],
      onAction: (action) => {
        this.handleAction(action);
      },
    });

    // Branch component
    this.branch = new Branch({
      parent: this.screen,
      top: '25%',
      left: '50%',
      right: 0,
      height: '15%',
      branches: [
        {
          id: 'option1',
          label: 'Option 1',
          content: 'This is the first option with some detailed content.',
          selected: false,
        },
        {
          id: 'option2',
          label: 'Option 2',
          content: 'This is the second option with different content.',
          selected: true,
        },
      ],
      onSelect: (branch) => {
        this.handleBranchSelect(branch);
      },
    });

    // Suggestion component
    this.suggestion = new Suggestion({
      parent: this.screen,
      top: '40%',
      left: '50%',
      right: 0,
      height: '15%',
      suggestions: [
        'How do I implement authentication?',
        'What are the best practices for error handling?',
        'Can you explain the MVC pattern?',
        'How do I optimize database queries?',
      ],
      onSelect: (suggestion) => {
        this.handleSuggestionSelect(suggestion);
      },
    });

    // Code block component
    this.codeBlock = new CodeBlock({
      parent: this.screen,
      top: '55%',
      left: '50%',
      right: 0,
      height: '20%',
      code: `function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log(fibonacci(10)); // 55`,
      language: 'javascript',
      showLineNumbers: true,
      copyable: true,
      onCopy: () => {
        console.log('Code copied to clipboard!');
      },
    });

    // Loader component
    this.loader = new Loader({
      parent: this.screen,
      top: '75%',
      left: '50%',
      right: 0,
      height: '8%',
      type: 'spinner',
      text: 'Processing...',
      size: 'medium',
    });

    // Reasoning component
    this.reasoning = new Reasoning({
      parent: this.screen,
      top: '83%',
      left: '50%',
      right: 0,
      height: '17%',
      reasoning: `I need to analyze this problem step by step:

1. First, I'll identify the core issue
2. Then, I'll consider possible solutions
3. Finally, I'll recommend the best approach

The problem seems to be related to performance optimization.`,
      expanded: false,
      onToggle: (expanded) => {
        console.log('Reasoning expanded:', expanded);
      },
    });
  }

  private setupEventHandlers() {
    // Global keys
    this.screen.key(['C-c', 'q'], () => {
      process.exit(0);
    });

    this.screen.key('tab', () => {
      this.focusNextComponent();
    });

    this.screen.key('S-tab', () => {
      this.focusPreviousComponent();
    });
  }

  private showDemo() {
    // Add some sample data to demonstrate components
    this.addSampleData();
    
    // Focus on the prompt input
    this.promptInput.focus();
    this.screen.render();
  }

  private addSampleData() {
    // Add sample sources
    this.sources = new Sources({
      parent: this.screen,
      top: 0,
      left: '25%',
      right: '50%',
      height: '20%',
      sources: [
        {
          id: '1',
          title: 'MDN Web Docs',
          url: 'https://developer.mozilla.org',
          type: 'web',
        },
        {
          id: '2',
          title: 'Node.js Documentation',
          url: 'https://nodejs.org/docs',
          type: 'document',
        },
      ],
      onSourceClick: (source) => {
        console.log('Source clicked:', source);
      },
    });

    // Add sample task
    this.task = new Task({
      parent: this.screen,
      top: '20%',
      left: '25%',
      right: '50%',
      height: '25%',
      task: {
        id: '1',
        title: 'Code Review',
        status: 'running',
        progress: 65,
        description: 'Reviewing the authentication implementation',
        result: 'Found 3 issues that need to be addressed',
      },
      onUpdate: (task) => {
        console.log('Task updated:', task);
      },
    });

    // Add sample tool
    this.tool = new Tool({
      parent: this.screen,
      top: '45%',
      left: '25%',
      right: '50%',
      height: '25%',
      tool: {
        name: 'Code Analyzer',
        description: 'Analyzes code for potential issues and improvements',
        parameters: { language: 'javascript', strict: true },
        result: { issues: 3, suggestions: 5 },
      },
      onExecute: (tool, args) => {
        console.log('Tool executed:', tool.name, args);
      },
    });

    // Add sample web preview
    this.webPreview = new WebPreview({
      parent: this.screen,
      top: '70%',
      left: '25%',
      right: '50%',
      height: '30%',
      url: 'https://github.com/vercel/ai',
      title: 'Vercel AI SDK',
      description: 'The Vercel AI SDK is a library for building AI-powered applications.',
      onOpen: (url) => {
        console.log('Opening URL:', url);
      },
    });
  }

  private handleUserInput(text: string) {
    console.log('User input:', text);
    
    // Simulate AI response
    this.response.setLoading(true);
    
    setTimeout(() => {
      this.response.setContent(`You asked: "${text}"\n\nThis is a simulated AI response. In a real application, this would be generated by an AI model.`);
      this.response.setLoading(false);
    }, 2000);
  }

  private handleAction(action: string) {
    console.log('Action performed:', action);
    
    switch (action) {
      case 'copy':
        console.log('Content copied to clipboard');
        break;
      case 'retry':
        console.log('Retrying last request');
        break;
      case 'like':
        console.log('Response liked');
        break;
      case 'dislike':
        console.log('Response disliked');
        break;
    }
  }

  private handleBranchSelect(branch: any) {
    console.log('Branch selected:', branch);
  }

  private handleSuggestionSelect(suggestion: string) {
    console.log('Suggestion selected:', suggestion);
    this.promptInput.setValue(suggestion);
    this.promptInput.focus();
  }

  private focusNextComponent() {
    // Simple focus cycling
    const components = [
      this.promptInput,
      this.conversation,
      this.response,
      this.actions,
      this.branch,
      this.suggestion,
      this.codeBlock,
      this.reasoning,
    ];
    
    const currentFocused = this.screen.focused;
    const currentIndex = components.findIndex(comp => comp.el === currentFocused);
    const nextIndex = (currentIndex + 1) % components.length;
    
    components[nextIndex].focus();
  }

  private focusPreviousComponent() {
    // Simple focus cycling
    const components = [
      this.promptInput,
      this.conversation,
      this.response,
      this.actions,
      this.branch,
      this.suggestion,
      this.codeBlock,
      this.reasoning,
    ];
    
    const currentFocused = this.screen.focused;
    const currentIndex = components.findIndex(comp => comp.el === currentFocused);
    const prevIndex = currentIndex === 0 ? components.length - 1 : currentIndex - 1;
    
    components[prevIndex].focus();
  }

  run() {
    // Keep the application running
    console.log('AI Elements Demo started. Press Ctrl+C to exit.');
  }
}

// Start the demo
const demo = new AIElementsDemo();
demo.run();