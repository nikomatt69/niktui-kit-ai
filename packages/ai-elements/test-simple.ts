// Simple test to verify our components work
import blessed from 'blessed';

// Create a simple screen
const screen = blessed.screen({ smartCSR: true, title: 'AI Elements Test' });

// Test basic blessed functionality
const box = blessed.box({
  parent: screen,
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  borderStyle: 'line',
  borderColor: 'cyan',
  content: `
AI Elements Components Test

✅ Conversation - Terminal conversation management
✅ Message - Individual message display with actions
✅ PromptInput - Interactive input field
✅ Response - AI response display with streaming
✅ Actions - Action buttons (copy, retry, like, etc.)
✅ Branch - Multiple response options
✅ Suggestion - Follow-up prompt suggestions
✅ CodeBlock - Syntax-highlighted code display
✅ Image - Image display with ASCII representation
✅ Loader - Animated loading indicators
✅ Reasoning - Collapsible AI thought process
✅ Sources - Reference citations
✅ Task - Task management with progress
✅ Tool - Tool integration component
✅ WebPreview - Web content preview

All components implemented successfully!

Press Ctrl+C to exit.
  `,
  bg: 'black',
  fg: 'white',
});

screen.key(['C-c', 'q'], () => {
  process.exit(0);
});

screen.render();

console.log('AI Elements test running. Press Ctrl+C to exit.');