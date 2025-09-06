#!/usr/bin/env node

import { Command } from 'commander';
import { initCommand } from './commands/init';
import { addCommand } from './commands/add';
import { presetCommand } from './commands/preset';
import { updateCommand } from './commands/update';
import fs from 'fs';
import path from 'path';
import { TEMPLATE } from './templates/ai-app';
import prompts from 'prompts';
import chalk from 'chalk';
import ora from 'ora';

// Interactive interface when no command is provided
async function showInteractiveInterface() {
  console.clear();
  console.log(chalk.cyan.bold('🎯 TUI-Kit-AI Interactive CLI\n'));
  console.log(chalk.gray('Terminal UI Components with AI Integration'));
  console.log(chalk.gray('─'.repeat(50)) + '\n');

  try {
    const { action } = await prompts({
      type: 'select',
      name: 'action',
      message: 'What would you like to do?',
      choices: [
        {
          title: '🚀 Initialize new project',
          description: 'Set up a new TUI-Kit-AI project',
          value: 'init'
        },
        {
          title: '📦 Add components',
          description: 'Add TUI components to existing project',
          value: 'add'
        },
        {
          title: '🎨 Manage presets',
          description: 'Create or apply component presets',
          value: 'preset'
        },
        {
          title: '🔄 Update components',
          description: 'Update components to latest versions',
          value: 'update'
        },
        {
          title: '🧪 View examples',
          description: 'Explore example applications',
          value: 'examples'
        },
        {
          title: '🔧 Configuration',
          description: 'Manage CLI configuration',
          value: 'config'
        },
        {
          title: '📚 Help & Documentation',
          description: 'View help and documentation',
          value: 'help'
        },
        {
          title: '🚪 Exit',
          description: 'Exit the CLI',
          value: 'exit'
        }
      ],
      initial: 0
    });

    if (!action) {
      console.log(chalk.yellow('\n👋 Goodbye!'));
      process.exit(0);
    }

    await handleInteractiveAction(action);
  } catch (error: any) {
    if (error.name === 'ExitPromptError') {
      console.log(chalk.yellow('\n👋 Goodbye!'));
      process.exit(0);
    }
    throw error;
  }
}

async function handleInteractiveAction(action: string) {
  switch (action) {
    case 'init':
      await handleInitAction();
      break;
    case 'add':
      await handleAddAction();
      break;
    case 'preset':
      await handlePresetAction();
      break;
    case 'update':
      await handleUpdateAction();
      break;
    case 'examples':
      await showExamples();
      break;
    case 'config':
      await showConfiguration();
      break;
    case 'help':
      showHelp();
      break;
    case 'exit':
      console.log(chalk.yellow('\n👋 Goodbye!'));
      process.exit(0);
      break;
    default:
      console.log(chalk.red('Unknown action'));
      process.exit(1);
  }
}

async function handleInitAction() {
  console.log(chalk.blue('\n🚀 Initializing new TUI-Kit-AI project...\n'));
  
  const { renderer, force } = await prompts([
    {
      type: 'select',
      name: 'renderer',
      message: 'Choose a renderer:',
      choices: [
        {
          title: 'Blessed (Recommended)',
          description: 'Full-featured terminal UI library',
          value: 'blessed'
        },
        {
          title: 'Ink',
          description: 'React-based terminal UI',
          value: 'ink'
        }
      ],
      initial: 0
    },
    {
      type: 'confirm',
      name: 'force',
      message: 'Overwrite existing configuration?',
      initial: false
    }
  ]);

  if (renderer !== undefined) {
    await initCommand({ renderer, force });
  }
}

async function handleAddAction() {
  console.log(chalk.green('\n📦 Adding components...\n'));
  
  const availableComponents = [
    { title: 'Box - Container with styling', value: 'box', category: 'Layout' },
    { title: 'Button - Clickable button', value: 'button', category: 'Input' },
    { title: 'Text - Styled text', value: 'text', category: 'Display' },
    { title: 'Heading - Multi-level headings', value: 'heading', category: 'Display' },
    { title: 'Input - Text input field', value: 'input', category: 'Input' },
    { title: 'Badge - Status badges', value: 'badge', category: 'Display' },
    { title: 'Spinner - Loading animations', value: 'spinner', category: 'Feedback' },
    { title: 'Progress - Progress indicators', value: 'progress', category: 'Feedback' },
    { title: 'Chat Layout - Complete chat interface', value: 'chat-layout', category: 'AI' },
    { title: 'Message List - Message history', value: 'message-list', category: 'AI' },
    { title: 'Prompt Editor - Input for prompts', value: 'prompt-editor', category: 'AI' }
  ];

  const { components } = await prompts({
    type: 'multiselect',
    name: 'components',
    message: 'Select components to add (or press Enter to see all options):',
    choices: availableComponents,
    hint: 'Space to select, Enter to confirm'
  });

  let addAll = false;
  if (!components || components.length === 0) {
    const { addAllChoice } = await prompts({
      type: 'confirm',
      name: 'addAllChoice',
      message: 'Add all available components?',
      initial: false
    });
    addAll = addAllChoice;
  }

  const { force } = await prompts({
    type: 'confirm',
    name: 'force',
    message: 'Overwrite existing components?',
    initial: false
  });

  if (components || addAll) {
    await addCommand(components || [], { force, all: addAll });
  }
}

async function handlePresetAction() {
  console.log(chalk.magenta('\n🎨 Managing presets...\n'));
  
  const { action } = await prompts({
    type: 'select',
    name: 'action',
    message: 'What would you like to do with presets?',
    choices: [
      {
        title: '📋 List all presets',
        description: 'View enterprise and component presets',
        value: 'list'
      },
      {
        title: '🚀 Generate enterprise application',
        description: 'Create full TUI application from enterprise preset',
        value: 'generate'
      },
      {
        title: '📦 Add component preset',
        description: 'Add basic component collection to existing project',
        value: 'add'
      }
    ]
  });

  let name;
  if (action === 'generate') {
    const { ENTERPRISE_PRESETS } = require('./templates/enterprise-presets');
    
    const enterpriseChoices = Object.entries(ENTERPRISE_PRESETS).map(([id, preset]: [string, any]) => ({
      title: `${preset.name} [${preset.complexity}]`,
      description: preset.description,
      value: id
    }));

    const { presetName } = await prompts({
      type: 'select',
      name: 'presetName',
      message: 'Choose enterprise preset:',
      choices: enterpriseChoices
    });
    name = presetName;
  } else if (action === 'add') {
    const { presetName } = await prompts({
      type: 'select',
      name: 'presetName',
      message: 'Choose component preset:',
      choices: [
        { title: 'Minimal - Basic components', value: 'minimal' },
        { title: 'Pro - Professional components', value: 'pro' },
        { title: 'Dashboard - Monitoring components', value: 'dashboard' },
        { title: 'AI - AI-specific components', value: 'ai' }
      ]
    });
    name = presetName;
  }

  if (action) {
    await presetCommand(action, name, {});
  }
}

async function handleUpdateAction() {
  console.log(chalk.yellow('\n🔄 Updating components...\n'));
  
  const { checkOnly } = await prompts({
    type: 'confirm',
    name: 'checkOnly',
    message: 'Only check for updates (don\'t apply)?',
    initial: false
  });

  let force = false;
  if (!checkOnly) {
    const { forceUpdate } = await prompts({
      type: 'confirm',
      name: 'forceUpdate',
      message: 'Force update even with user modifications?',
      initial: false
    });
    force = forceUpdate;
  }

  await updateCommand([], { check: checkOnly, force });
}

async function showExamples() {
  console.log(chalk.cyan('\n🧪 TUI-Kit-AI Examples\n'));
  console.log(chalk.white('Available example applications:\n'));

  const examples = [
    {
      name: 'AI Code Assistant',
      path: 'examples/ai-code-assistant',
      description: 'File explorer with AI-powered code analysis'
    },
    {
      name: 'AI Data Analyzer', 
      path: 'examples/ai-data-analyzer',
      description: 'CSV processing with statistical analysis'
    },
    {
      name: 'AI Writing Assistant',
      path: 'examples/ai-writing-assistant', 
      description: 'Multi-document editor with AI feedback'
    },
    {
      name: 'AI System Monitor',
      path: 'examples/ai-system-monitor',
      description: 'Real-time system monitoring with alerts'
    },
    {
      name: 'AI Task Manager',
      path: 'examples/ai-task-manager',
      description: 'Smart task organization with AI insights'
    },
    {
      name: 'AI Terminal IDE',
      path: 'examples/ai-terminal-ide',
      description: 'Full-featured terminal IDE with AI assistance'
    },
    {
      name: 'AI Multi-Agent Orchestrator',
      path: 'examples/ai-multi-agent',
      description: 'Advanced multi-agent system coordination'
    },
    {
      name: 'AI Provider Test',
      path: 'examples/ai-provider-test',
      description: 'Test and validate AI provider connections'
    }
  ];

  examples.forEach((example, index) => {
    console.log(chalk.cyan(`${index + 1}. ${example.name}`));
    console.log(chalk.gray(`   ${example.description}`));
    console.log(chalk.yellow(`   cd ${example.path} && npm run dev`));
    console.log();
  });

  console.log(chalk.white('To run an example:'));
  console.log(chalk.gray('1. Navigate to the example directory'));
  console.log(chalk.gray('2. Install dependencies: npm install'));
  console.log(chalk.gray('3. Run the example: npm run dev'));
  
  const { continuePrompt } = await prompts({
    type: 'confirm',
    name: 'continuePrompt',
    message: 'Return to main menu?',
    initial: true
  });

  if (continuePrompt) {
    await showInteractiveInterface();
  }
}

async function showConfiguration() {
  console.log(chalk.blue('\n🔧 TUI-Kit-AI Configuration\n'));
  
  const envVars = [
    { key: 'OPENAI_API_KEY', value: process.env.OPENAI_API_KEY, description: 'OpenAI API key' },
    { key: 'ANTHROPIC_API_KEY', value: process.env.ANTHROPIC_API_KEY, description: 'Anthropic API key' },
    { key: 'OLLAMA_BASE_URL', value: process.env.OLLAMA_BASE_URL, description: 'Ollama server URL' },
    { key: 'TUI_AI_DEBUG', value: process.env.TUI_AI_DEBUG, description: 'Enable debug mode' },
    { key: 'TUI_AI_TIMEOUT_MS', value: process.env.TUI_AI_TIMEOUT_MS, description: 'Request timeout' },
    { key: 'TUI_AI_MAX_RETRIES', value: process.env.TUI_AI_MAX_RETRIES, description: 'Max retry attempts' }
  ];

  console.log(chalk.white('Current environment configuration:\n'));
  
  envVars.forEach(({ key, value, description }) => {
    const status = value ? chalk.green('✓ Set') : chalk.red('✗ Not set');
    const displayValue = value ? (key.includes('KEY') ? '***' + value.slice(-4) : value) : 'undefined';
    console.log(`${status} ${chalk.cyan(key)}: ${chalk.gray(displayValue)}`);
    console.log(`   ${chalk.gray(description)}\n`);
  });

  console.log(chalk.yellow('💡 Tip: Create a .env file in your project root to set these variables\n'));
  console.log(chalk.white('Example .env file:'));
  console.log(chalk.gray('OPENAI_API_KEY=your_key_here'));
  console.log(chalk.gray('ANTHROPIC_API_KEY=your_key_here'));
  console.log(chalk.gray('TUI_AI_DEBUG=1'));

  const { continuePrompt } = await prompts({
    type: 'confirm',
    name: 'continuePrompt',
    message: 'Return to main menu?',
    initial: true
  });

  if (continuePrompt) {
    await showInteractiveInterface();
  }
}

function showHelp() {
  console.log(chalk.cyan('\n📚 TUI-Kit-AI Help\n'));
  console.log(program.helpInformation());
  
  console.log(chalk.white('\nQuick Start:'));
  console.log(chalk.gray('1. npx tui init          # Initialize new project'));
  console.log(chalk.gray('2. npx tui add button    # Add components'));
  console.log(chalk.gray('3. npx tui preset add minimal # Apply preset'));
  console.log(chalk.gray('4. npm run dev           # Start development'));
  
  console.log(chalk.white('\nDocumentation:'));
  console.log(chalk.blue('https://docs.anthropic.com/en/docs/claude-code'));
  
  process.exit(0);
}

const program = new Command();

program
  .name('tui')
  .description('TUI-Kit-AI - shadcn/ui for Terminal with Vercel AI SDK')
  .version('0.1.0')
  // Global options
  .option('--model <model>', 'AI model to use (e.g., gpt-4, claude-3-sonnet)', 'gpt-4')
  .option('--provider <provider>', 'AI provider (openai|anthropic|ollama)', 'openai')
  .option('--debug', 'Enable debug mode with verbose logging', false)
  .option('--no-color', 'Disable colored output', false);

// Initialize project (shadcn-like)
program
  .command('init')
  .description('Initialize a new TUI-Kit-AI project with configuration')
  .option('--renderer <type>', 'Renderer to use (blessed|ink)', 'blessed')
  .option('--force', 'Overwrite existing configuration', false)
  .option('--no-install', 'Skip installing dependencies')
  .action(async (options) => {
    await initCommand(options);
  });

// Add components (shadcn-like)  
program
  .command('add')
  .description('Add components to your project')
  .argument('[components...]', 'Components to add')
  .option('--force', 'Overwrite existing components', false)
  .option('--all', 'Add all available components', false)
  .action(async (components, options) => {
    if (components.length === 0 && !options.all) {
      console.log('Available components:');
      console.log('');
      console.log('Layout:');
      console.log('  box           Container with styling and layout');
      console.log('  stack         Flexbox-like layout container');
      console.log('');
      console.log('Input:');
      console.log('  button        Clickable button with variants');
      console.log('  input         Text input field');  
      console.log('  textarea      Multi-line text input');
      console.log('');
      console.log('Display:');
      console.log('  text          Styled text component');
      console.log('  heading       Multi-level headings');
      console.log('  badge         Status and info badges');
      console.log('');
      console.log('Feedback:');
      console.log('  spinner       Loading spinner animations');
      console.log('  progress      Progress bars and indicators');
      console.log('');
      console.log('AI:');
      console.log('  chat-layout   Complete chat interface');
      console.log('  message-list  Message history display');  
      console.log('  prompt-editor Input editor for prompts');
      console.log('');
      console.log('Usage:');
      console.log('  tui add button input        Add specific components');
      console.log('  tui add --all               Add all components');
      process.exit(0);
    }
    
    await addCommand(components, options);
  });

// Component presets
program
  .command('preset')
  .description('Manage component presets')
  .argument('<action>', 'Action to perform (list|add)')
  .argument('[name]', 'Preset name')
  .option('--force', 'Overwrite existing components', false)
  .action(async (action, name, options) => {
    await presetCommand(action, name, options);
  });

// Update components
program
  .command('update')  
  .description('Update components to latest versions')
  .argument('[components...]', 'Components to update (default: all)')
  .option('--force', 'Force update even with user modifications', false)
  .option('--check', 'Only check for updates without applying', false)
  .action(async (components, options) => {
    await updateCommand(components, options);
  });

// Upgrade components (alias of update)
program
  .command('upgrade')
  .description('Upgrade components to latest versions (alias of update)')
  .argument('[components...]', 'Components to upgrade (default: all)')
  .option('--force', 'Force upgrade even with user modifications', false)
  .option('--check', 'Only check for upgrades without applying', false)
  .action(async (components, options) => {
    await updateCommand(components, options);
  });

// Legacy generate command (for compatibility)
program
  .command('generate')
  .description('Generate components, agents, or CLI templates (legacy)')
  .option('--type <type>', 'Type to generate: component|agent|cli')
  .option('--name <name>', 'Name')
  .action((opts) => {
    console.log('⚠️ The "generate" command is deprecated. Use the new commands:');
    console.log('');
    console.log('Instead of:');
    console.log('  tui generate --type=cli --name=my-app');
    console.log('');
    console.log('Use:');
    console.log('  mkdir my-app && cd my-app');
    console.log('  tui init');
    console.log('  tui preset add minimal');
    console.log('');
    
    if (opts.type === 'cli') {
      // Provide legacy support
      const targetDir = path.resolve(process.cwd(), opts.name || 'ai-cli-app');
      fs.mkdirSync(targetDir, { recursive: true });
      const srcDir = path.join(targetDir, 'src');
      fs.mkdirSync(srcDir, { recursive: true });
      fs.writeFileSync(path.join(srcDir, 'index.ts'), TEMPLATE, 'utf8');
      fs.writeFileSync(path.join(targetDir, 'package.json'), JSON.stringify({ 
        name: opts.name || 'ai-cli-app', 
        private: true, 
        scripts: { dev: 'tsx src/index.ts' }, 
        dependencies: { 
          '@tui-kit-ai/core': '*', 
          '@tui-kit-ai/ai': '*', 
          blessed: '^0.1.81', 
          tsx: '^4.17.0' 
        } 
      }, null, 2));
      console.log('✅ Created legacy AI CLI at', targetDir);
      console.log('💡 Consider using the new workflow for better experience!');
      return;
    }
    
    console.log('Generate invoked with options', opts);
  });

// Hidden dev commands
program
  .command('dev', { hidden: true })
  .description('Development utilities')
  .argument('<action>', 'Dev action')
  .action((action) => {
    console.log(`🔧 Dev action: ${action}`);
    // Add development utilities here
  });

// Global error handling and validation
program.hook('preAction', (thisCommand, actionCommand) => {
  // Skip validations when no subcommand is provided (just showing help)
  if (process.argv.slice(2).length === 0) {
    return;
  }
  const options = thisCommand.opts();
  
  // Set debug mode
  if (options.debug) {
    process.env.TUI_AI_DEBUG = '1';
  }
  
  // Validate API keys based on provider (skip for non-AI commands)
  if (!['init', 'add', 'update', 'preset'].includes(actionCommand.name())) {
    const provider = options.provider || 'openai';
    
    if (provider === 'openai' && !process.env.OPENAI_API_KEY) {
      console.error('❌ Missing OPENAI_API_KEY environment variable');
      console.error('   Set it with: export OPENAI_API_KEY=your_key_here');
      process.exit(1);
    }
    
    if (provider === 'anthropic' && !process.env.ANTHROPIC_API_KEY) {
      console.error('❌ Missing ANTHROPIC_API_KEY environment variable');
      console.error('   Set it with: export ANTHROPIC_API_KEY=your_key_here');
      process.exit(1);
    }
    
    if (provider === 'ollama' && !process.env.OLLAMA_BASE_URL) {
      console.warn('⚠️  OLLAMA_BASE_URL not set, using default: http://localhost:11434');
      process.env.OLLAMA_BASE_URL = 'http://localhost:11434';
    }
  }
  
  // Print active configuration with precedence
  if (options.debug) {
    const provider = options.provider || process.env.TUI_PROVIDER || 'openai';
    const model = options.model || process.env.TUI_MODEL || 'gpt-4';
    const theme = process.env.TUI_THEME || 'dark';
    const stream = process.env.TUI_STREAM !== 'off' ? 'on' : 'off';
    const retries = process.env.TUI_AI_MAX_RETRIES || '2';
    
    console.log(`[tui] provider=${provider} model=${model} theme=${theme} stream=${stream} retries=${retries}`);
  }
  
  // Anonymous telemetry (local debug only)
  if (process.env.TUI_TELEMETRY === '1') {
    const os = process.platform;
    const truecolor = !!process.env.COLORTERM?.includes('truecolor');
    const width = process.stdout?.columns ?? 80;
    const widthRange = width <= 80 ? '<=80' : width <= 120 ? '81-120' : '>120';
    
    console.log(`[telemetry] os=${os} truecolor=${truecolor} width=${widthRange}`);
  }
});

// Error handling
program.configureOutput({
  outputError: (str, write) => {
    // Add some color and formatting to errors
    write(`❌ ${str}`);
  }
});

// Show help if no command provided
program.on('command:*', () => {
  console.error('❌ Invalid command: %s\\n', program.args.join(' '));
  program.help();
});

// Global error handler
process.on('uncaughtException', (error) => {
  console.error('❌ Uncaught Exception:', error.message);
  if (process.env.TUI_AI_DEBUG === '1') {
    console.error(error.stack);
  }
  process.exit(1);
});

process.on('unhandledRejection', (reason) => {
  console.error('❌ Unhandled Rejection:', reason);
  process.exit(1);
});

// Main function to handle async operations
async function main() {
  // If no args, show interactive interface instead of just help
  if (process.argv.length <= 2) {
    await showInteractiveInterface();
    return;
  }

  // Parse CLI arguments
  program.parse();
}

// Run main function
main().catch((error) => {
  console.error('❌ CLI Error:', error);
  process.exit(1);
});
