import chalk from 'chalk';
import ora from 'ora';
import prompts from 'prompts';
import path from 'path';
import { spawn } from 'child_process';
import { ENTERPRISE_PRESETS, getPresetsByCategory, getPresetsByComplexity } from '../templates/enterprise-presets';
import { TUIGenerator } from '../generators/TUIGenerator';

interface PresetOptions {
  force?: boolean;
  skipInstall?: boolean;
  targetDir?: string;
}

// Legacy presets removed in enterprise-only mode

export async function presetCommand(
  action: string,
  presetName?: string,
  options: PresetOptions = {}
) {
  if (action === "list") {
    await listAllPresets();
    return;
  }

  if (action === "add") {
    console.error(chalk.red('❌ Component presets are deprecated.'));
    console.log(chalk.gray('Use:'));
    console.log(chalk.gray('  tui preset list'));
    console.log(chalk.gray('  tui preset generate <enterprise-id>'));
    process.exit(1);
  }

  if (action === "generate") {
    await generateFromPreset(presetName, options);
    return;
  }

  console.error(chalk.red("❌ Invalid preset command"));
  console.log(chalk.white("Usage:"));
  console.log(chalk.gray("  tui preset list                    # List enterprise presets"));
  console.log(chalk.gray("  tui preset generate <enterprise>   # Generate enterprise application"));
  console.log();
  console.log(chalk.white("Examples:"));
  console.log(chalk.gray("  tui preset generate enterprise-dashboard  # Full dashboard app"));
}

async function listAllPresets() {
  console.log(chalk.cyan.bold('🎯 TUI-Kit-AI Presets\n'));
  
  // Show enterprise presets first
  console.log(chalk.blue.bold('🚀 ENTERPRISE PRESETS (Full Applications)\n'));
  
  const categories = ['business', 'developer', 'analytics', 'ai', 'infrastructure'];
  
  for (const category of categories) {
    const presets = getPresetsByCategory(category);
    if (presets.length > 0) {
      console.log(chalk.cyan.bold(`📁 ${category.toUpperCase()}`));
      
      presets.forEach(preset => {
        const complexityColor = getComplexityColor(preset.complexity);
        console.log(`  ${chalk.white.bold(preset.id)} ${complexityColor(`[${preset.complexity}]`)}`);
        console.log(`    ${chalk.gray(preset.description)}`);
        console.log(`    ${chalk.yellow(`Components: ${preset.components.slice(0, 6).join(', ')}${preset.components.length > 6 ? '...' : ''}`)}`);
        console.log(`    ${chalk.magenta(`Features: ${preset.features.length} • Type: ${preset.type}`)}`);
        console.log();
      });
    }
  }
  
  console.log(chalk.white.bold("Usage:"));
  console.log(chalk.gray("  tui preset generate enterprise-dashboard   # Generate full dashboard"));
  console.log(chalk.gray("  tui preset generate data-analytics-suite   # Generate analytics app"));
}

// Legacy 'add' flow removed in enterprise-only mode

async function generateFromPreset(presetName?: string, options: PresetOptions = {}) {
  if (!presetName) {
    console.error(chalk.red('❌ Enterprise preset name is required'));
    return;
  }

  const preset = ENTERPRISE_PRESETS[presetName];
  if (!preset) {
    console.error(chalk.red(`❌ Enterprise preset "${presetName}" not found`));
    console.log(chalk.gray('Available enterprise presets:'));
    Object.keys(ENTERPRISE_PRESETS).forEach(id => {
      console.log(chalk.gray(`  - ${id}`));
    });
    return;
  }

  // Interactive configuration
  console.log(chalk.blue(`\n🚀 Generating ${preset.name}...`));
  console.log(chalk.gray(preset.description));
  console.log(chalk.gray(`Complexity: ${preset.complexity} • Category: ${preset.category}`));

  const config = await prompts([
    {
      type: 'text',
      name: 'projectName',
      message: 'Project name:',
      initial: preset.id
    },
    {
      type: 'text', 
      name: 'targetDir',
      message: 'Target directory:',
      initial: options.targetDir || `./${preset.id}`
    },
    {
      type: 'text',
      name: 'author',
      message: 'Author name (optional):',
      initial: ''
    },
    {
      type: 'confirm',
      name: 'installDeps',
      message: 'Install dependencies after generation?',
      initial: !options.skipInstall
    },
    {
      type: 'confirm',
      name: 'force',
      message: 'Overwrite existing files?',
      initial: options.force || false
    }
  ]);

  if (!config.projectName) {
    console.log(chalk.yellow('Generation cancelled'));
    return;
  }

  try {
    const targetPath = path.resolve(config.targetDir);
    const generator = new TUIGenerator(targetPath);

    await generator.generateFromPreset(preset, {
      projectName: config.projectName,
      author: config.author,
      force: config.force,
      skipInstall: !config.installDeps
    });

    // Show preset details
    console.log(chalk.green(`\n✅ ${preset.name} generated successfully!`));
    console.log(chalk.blue(`\n📋 Preset Details:`));
    console.log(chalk.white(`   Type: ${preset.type}`));
    console.log(chalk.white(`   Category: ${preset.category}`));
    console.log(chalk.white(`   Complexity: ${preset.complexity}`));
    console.log(chalk.white(`   Components: ${preset.components.length}`));
    console.log(chalk.white(`   Features: ${preset.features.length}`));

    if (preset.features.length > 0) {
      console.log(chalk.blue('\n🎯 Key Features:'));
      preset.features.slice(0, 5).forEach(feature => {
        console.log(chalk.gray(`   • ${feature}`));
      });
      if (preset.features.length > 5) {
        console.log(chalk.gray(`   • ... and ${preset.features.length - 5} more features`));
      }
    }

    if (config.installDeps) {
      await installDependencies(targetPath);
    }

  } catch (error) {
    console.error(chalk.red('❌ Generation failed:'), error);
    process.exit(1);
  }
}

async function installDependencies(targetPath: string): Promise<void> {
  const installSpinner = ora('Installing dependencies...').start();
  
  try {
    await new Promise<void>((resolve, reject) => {
      const npm = spawn('npm', ['install'], { 
        cwd: targetPath,
        stdio: 'ignore'
      });
      
      npm.on('close', (code) => {
        if (code === 0) resolve();
        else reject(new Error(`npm install failed with code ${code}`));
      });
      
      npm.on('error', (error) => {
        reject(error);
      });
    });
    
    installSpinner.succeed(chalk.green('✅ Dependencies installed'));
  } catch (error) {
    installSpinner.fail(chalk.red('❌ Failed to install dependencies'));
    console.log(chalk.yellow('Please run "npm install" manually in the project directory'));
  }
}

function getComplexityColor(complexity: string): (text: string) => string {
  switch (complexity) {
    case 'basic': return chalk.green;
    case 'intermediate': return chalk.yellow;
    case 'advanced': return chalk.blue;
    case 'enterprise': return chalk.magenta;
    default: return chalk.gray;
  }
}

function showLegacyPresetExamples(presetName: string) {
  const examples = {
    minimal: `
${chalk.blue('📚 Minimal Preset Examples:')}

Basic layout:
${chalk.gray(`
import { Box, Text, Button, TextInput } from '@tui-kit-ai/core';
import { useTerminal } from '@tui-kit-ai/core';

const terminal = useTerminal();

const app = new Box({
  parent: terminal.screen,
  width: '100%',
  height: '100%',
  borderStyle: 'line'
});

const title = new Text({
  parent: app.el,
  top: 1,
  left: 2,
  content: 'Welcome to TUI-Kit-AI',
  color: 'cyan'
});
`)}`,

    pro: `
${chalk.blue('📚 Pro Preset Examples:')}

Professional layout:
${chalk.gray(`
import { 
  Box, Flex, Heading, Badge, ProgressBar, useTerminal 
} from '@tui-kit-ai/core';

const terminal = useTerminal();

const header = new Box({
  parent: terminal.screen,
  height: 5,
  borderStyle: 'line',
  borderColor: 'cyan'
});

const title = new Heading({
  parent: header.el,
  top: 1,
  left: 2,
  level: 1,
  text: 'Dashboard',
  color: 'cyan'
});

const status = new Badge({
  parent: header.el,
  top: 1,
  right: 2,
  text: 'Online',
  color: 'green'
});
`)}`,

    ai: `
${chalk.blue('📚 AI Preset Examples:')}

AI Chat interface:
${chalk.gray(`
import { 
  Box, Panel, TextInput, Button, useTerminal 
} from '@tui-kit-ai/core';
import { AIService, ChatContainer } from '@tui-kit-ai/ai';

const terminal = useTerminal();
const aiService = new AIService({ 
  provider: 'openai', 
  model: 'gpt-4',
  apiKey: process.env.OPENAI_API_KEY 
});

const chatContainer = new ChatContainer({
  parent: terminal.screen,
  messages: [
    { role: 'assistant', content: 'Hello! How can I help you today?' }
  ],
  ai: aiService
});
`)}`,

    dashboard: `
${chalk.blue('📚 Dashboard Preset Examples:')}

Monitoring interface:
${chalk.gray(`
import { 
  Box, Badge, ProgressBar, StatusBar, Gauge, useTerminal 
} from '@tui-kit-ai/core';

const terminal = useTerminal();

const metrics = new Box({
  parent: terminal.screen,
  top: 0,
  height: 10,
  borderStyle: 'line'
});

const cpuGauge = new Gauge({
  parent: metrics.el,
  top: 2,
  left: 2,
  width: 30,
  height: 6,
  percentage: 75,
  label: 'CPU Usage'
});

const statusBar = new StatusBar({
  parent: terminal.screen,
  bottom: 0,
  items: ['System: Online', 'Load: 45%', 'Users: 1,234']
});
`)}`,
  };

  const example = examples[presetName as keyof typeof examples];
  if (example) {
    console.log(example);
  }
}
