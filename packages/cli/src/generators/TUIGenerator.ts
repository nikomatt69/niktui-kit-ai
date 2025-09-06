import fs from 'fs-extra';
import path from 'path';
import chalk from 'chalk';
import ora from 'ora';
import { PresetTemplate, FileStructure } from '../templates/enterprise-presets';
import { getTemplate } from '../templates/code-templates';

export class TUIGenerator {
  constructor(private targetDir: string = process.cwd()) {}

  async generateFromPreset(preset: PresetTemplate, options: GeneratorOptions = {}): Promise<void> {
    const spinner = ora(`Generating ${preset.name}...`).start();

    try {
      // Ensure target directory exists
      await fs.ensureDir(this.targetDir);

      // Generate project structure
      await this.generateStructure(preset.structure, this.targetDir);

      // Create package.json
      await this.createPackageJson(preset, options);

      // Generate configuration files
      await this.generateConfigFiles(preset, options);

      // Copy or generate additional files
      await this.generateAdditionalFiles(preset, options);

      spinner.succeed(chalk.green(`✅ ${preset.name} generated successfully!`));
      
      this.showNextSteps(preset, options);
      
    } catch (error) {
      spinner.fail(chalk.red(`❌ Failed to generate ${preset.name}`));
      throw error;
    }
  }

  private async generateStructure(structure: FileStructure, basePath: string): Promise<void> {
    for (const [relativePath, item] of Object.entries(structure)) {
      const fullPath = path.join(basePath, relativePath);

      if (item.type === 'directory') {
        await fs.ensureDir(fullPath);
        if (item.children) {
          await this.generateStructure(item.children, basePath);
        }
      } else if (item.type === 'file') {
        await fs.ensureDir(path.dirname(fullPath));
        
        let content = item.content || '';
        
        // Use template if specified
        if (item.template) {
          content = getTemplate(item.template);
        }

        // Apply variable substitutions
        content = this.applyVariableSubstitutions(content);
        
        await fs.writeFile(fullPath, content, 'utf8');
      }
    }
  }

  private async createPackageJson(preset: PresetTemplate, options: GeneratorOptions): Promise<void> {
    const packageJsonPath = path.join(this.targetDir, 'package.json');
    
    // Check if package.json already exists
    if (await fs.pathExists(packageJsonPath) && !options.force) {
      console.log(chalk.yellow('⚠️ package.json already exists, updating dependencies...'));
      
      const existingPackage = await fs.readJson(packageJsonPath);
      existingPackage.dependencies = {
        ...existingPackage.dependencies,
        ...preset.dependencies
      };
      
      await fs.writeJson(packageJsonPath, existingPackage, { spaces: 2 });
    } else {
      const packageJson = {
        name: options.projectName || preset.id,
        version: '1.0.0',
        description: preset.description,
        main: 'dist/index.js',
        scripts: {
          dev: 'tsx src/index.ts',
          build: 'tsc',
          start: 'node dist/index.js',
          clean: 'rimraf dist',
          'type-check': 'tsc --noEmit',
          ...this.getCustomScripts(preset)
        },
        dependencies: {
          ...preset.dependencies,
          'tsx': '^4.16.5',
          'typescript': '^5.5.4'
        },
        devDependencies: {
          'rimraf': '^6.0.1',
          '@types/node': '^20.10.0'
        },
        keywords: [
          'tui',
          'terminal',
          'ai',
          'interface',
          preset.category,
          preset.type
        ],
        author: options.author || '',
        license: 'MIT'
      };

      await fs.writeJson(packageJsonPath, packageJson, { spaces: 2 });
    }
  }

  private async generateConfigFiles(preset: PresetTemplate, options: GeneratorOptions): Promise<void> {
    // Generate tsconfig.json
    const tsconfig = {
      compilerOptions: {
        target: 'ES2020',
        module: 'CommonJS',
        moduleResolution: 'node',
        outDir: 'dist',
        rootDir: 'src',
        strict: true,
        esModuleInterop: true,
        skipLibCheck: true,
        forceConsistentCasingInFileNames: true,
        declaration: true,
        declarationMap: true,
        sourceMap: true,
        exactOptionalPropertyTypes: true
      },
      include: ['src/**/*'],
      exclude: ['node_modules', 'dist']
    };

    await fs.writeJson(path.join(this.targetDir, 'tsconfig.json'), tsconfig, { spaces: 2 });

    // Generate .env.example
    const envExample = this.generateEnvExample(preset);
    await fs.writeFile(path.join(this.targetDir, '.env.example'), envExample);

    // Generate .gitignore
    const gitignore = `node_modules/
dist/
.env
.env.local
*.log
.DS_Store
.vscode/
.idea/
`;
    await fs.writeFile(path.join(this.targetDir, '.gitignore'), gitignore);

    // Generate README.md
    const readme = this.generateReadme(preset, options);
    await fs.writeFile(path.join(this.targetDir, 'README.md'), readme);
  }

  private async generateAdditionalFiles(preset: PresetTemplate, options: GeneratorOptions): Promise<void> {
    // Generate example configurations based on preset config
    if (preset.config.ai) {
      await this.generateAIConfig(preset.config.ai);
    }

    if (preset.config.database) {
      await this.generateDatabaseConfig(preset.config.database);
    }

    if (preset.config.monitoring) {
      await this.generateMonitoringConfig(preset.config.monitoring);
    }

    // Generate example files if specified
    if (preset.examples && preset.examples.length > 0) {
      await this.generateExamples(preset.examples);
    }
  }

  private async generateAIConfig(aiConfig: any): Promise<void> {
    const configDir = path.join(this.targetDir, 'src', 'config');
    await fs.ensureDir(configDir);

    const aiConfigContent = `import { EnvironmentConfig, type AIServiceConfig } from '@tui-kit-ai/ai';

export class AppAIConfig {
  private envConfig: EnvironmentConfig;

  constructor() {
    this.envConfig = new EnvironmentConfig();
  }

  getConfig(): AIServiceConfig | null {
    return this.envConfig.getDefaultConfig();
  }

  getAvailableProviders(): string[] {
    return ['\\{aiConfig.providers.join("', '")}'];
  }

  getDefaultProvider(): string {
    return '\\{aiConfig.defaultProvider}';
  }

  validateConfiguration(): boolean {
    const validations = this.envConfig.validateAllConfigs();
    return validations.some(v => v.isValid);
  }
}
`;

    await fs.writeFile(path.join(configDir, 'ai-config.ts'), aiConfigContent);
  }

  private async generateDatabaseConfig(dbConfig: any): Promise<void> {
    const configDir = path.join(this.targetDir, 'src', 'config');
    await fs.ensureDir(configDir);

    const dbConfigContent = `export const DatabaseConfig = {
  type: '\\{dbConfig.type}' as const,
  migrations: \\{dbConfig.migrations || false},
  connection: {
    // Add your database connection configuration here
  }
};
`;

    await fs.writeFile(path.join(configDir, 'database.ts'), dbConfigContent);
  }

  private async generateMonitoringConfig(monitoringConfig: any): Promise<void> {
    const configDir = path.join(this.targetDir, 'src', 'config');
    await fs.ensureDir(configDir);

    const monitoringConfigContent = `export const MonitoringConfig = {
  metrics: \\{monitoringConfig.metrics},
  logging: \\{monitoringConfig.logging},
  alerts: \\{monitoringConfig.alerts},
  // Add your monitoring configuration here
};
`;

    await fs.writeFile(path.join(configDir, 'monitoring.ts'), monitoringConfigContent);
  }

  private async generateExamples(examples: any[]): Promise<void> {
    const examplesDir = path.join(this.targetDir, 'examples');
    await fs.ensureDir(examplesDir);

    for (const example of examples) {
      const exampleContent = `#!/usr/bin/env node

// \\{example.name}
// \\{example.description}

import '../src/index';

console.log('Running example: \\{example.name}');
`;

      await fs.writeFile(path.join(examplesDir, path.basename(example.file)), exampleContent);
    }
  }

  private applyVariableSubstitutions(content: string): string {
    // Apply common variable substitutions
    const now = new Date();
    const substitutions = {
      '{{CURRENT_YEAR}}': now.getFullYear().toString(),
      '{{CURRENT_DATE}}': now.toISOString().split('T')[0],
      '{{GENERATED_TIMESTAMP}}': now.toISOString()
    };

    let result = content;
    for (const [placeholder, value] of Object.entries(substitutions)) {
      result = result.replace(new RegExp(placeholder, 'g'), value);
    }

    return result;
  }

  private getCustomScripts(preset: PresetTemplate): Record<string, string> {
    const scripts: Record<string, string> = {};

    // Add preset-specific scripts
    switch (preset.type) {
      case 'dashboard':
        scripts['dev:dashboard'] = 'tsx src/index.ts';
        scripts['dev:metrics'] = 'tsx src/services/MetricsService.ts';
        break;
      case 'data-analytics':
        scripts['dev:analytics'] = 'tsx src/index.ts';
        scripts['analyze'] = 'tsx src/services/AnalyticsEngine.ts';
        break;
      case 'monitoring':
        scripts['dev:monitor'] = 'tsx src/index.ts';
        scripts['health-check'] = 'tsx src/monitors/SystemMonitor.ts';
        break;
      case 'chat-interface':
        scripts['dev:chat'] = 'tsx src/index.ts';
        break;
      case 'api-client':
        scripts['dev:api'] = 'tsx src/index.ts';
        scripts['test:api'] = 'tsx src/components/RequestBuilder.ts';
        break;
    }

    // Add examples scripts
    if (preset.examples) {
      preset.examples.forEach(example => {
        const scriptName = example.runCommand.replace('npm run ', '');
        scripts[scriptName] = `tsx examples/${path.basename(example.file)}`;
      });
    }

    return scripts;
  }

  private generateEnvExample(preset: PresetTemplate): string {
    let envContent = `# Generated for \\{preset.name}
# \\{preset.description}

`;

    if (preset.config.ai) {
      envContent += `# AI Configuration
`;
      preset.config.ai.providers.forEach(provider => {
        switch (provider) {
          case 'openai':
            envContent += 'OPENAI_API_KEY=your_openai_api_key_here\\n';
            break;
          case 'anthropic':
            envContent += 'ANTHROPIC_API_KEY=your_anthropic_api_key_here\\n';
            break;
          case 'ollama':
            envContent += 'OLLAMA_BASE_URL=http://localhost:11434\\n';
            break;
        }
      });
      envContent += `TUI_AI_DEFAULT_PROVIDER=\\{preset.config.ai.defaultProvider}
TUI_AI_DEBUG=0
TUI_AI_TIMEOUT_MS=30000
TUI_AI_MAX_RETRIES=2

`;
    }

    if (preset.config.database) {
      envContent += `# Database Configuration
DATABASE_TYPE=\\{preset.config.database.type}
DATABASE_URL=your_database_connection_string_here

`;
    }

    if (preset.config.monitoring) {
      envContent += `# Monitoring Configuration
MONITORING_ENABLED=true
LOG_LEVEL=info
METRICS_PORT=9090

`;
    }

    envContent += `# Application Configuration
NODE_ENV=development
PORT=3000
`;

    return envContent;
  }

  private generateReadme(preset: PresetTemplate, options: GeneratorOptions): string {
    return `# \\{preset.name}

\\{preset.description}

## Features

\\{preset.features.map(feature => \`- \\{feature}\`).join('\\n')}

## Components Used

\\{preset.components.map(comp => \`- \\{comp}\`).join('\\n')}

## Installation

\`\`\`bash
npm install
\`\`\`

## Configuration

1. Copy the example environment file:
\`\`\`bash
cp .env.example .env
\`\`\`

2. Edit \`.env\` with your configuration values.

## Usage

### Development
\`\`\`bash
npm run dev
\`\`\`

### Production
\`\`\`bash
npm run build
npm start
\`\`\`

\\{preset.examples ? \`## Examples

\\{preset.examples.map(ex => \`### \\{ex.name}
\\{ex.description}

\\\`\\\`\\\`bash
\\{ex.runCommand}
\\\`\\\`\\\`
\`).join('\\n\\n')}\` : ''}

## Architecture

This application is built with:
- **TUI-Kit-AI Core**: Terminal UI components
- **TUI-Kit-AI AI**: AI integration and services
\\{preset.config.ai ? '- **Multi-provider AI support**: OpenAI, Anthropic, Ollama' : ''}
\\{preset.config.monitoring ? '- **Real-time monitoring**: System metrics and alerts' : ''}
\\{preset.config.database ? '- **Database integration**: Data persistence and querying' : ''}

## Development

### Adding New Features

1. Create new components in \`src/components/\`
2. Add services in \`src/services/\`  
3. Update configuration in \`src/config/\`

### Customization

- Modify UI layouts in the main application file
- Add new AI providers in the configuration
- Extend monitoring capabilities as needed

## Support

For issues and questions:
- Check the TUI-Kit-AI documentation
- Review the example applications
- Open an issue on the project repository

Built with ❤️ using [TUI-Kit-AI](https://github.com/anthropics/tui-kit-ai)
`;
  }

  private showNextSteps(preset: PresetTemplate, options: GeneratorOptions): void {
    console.log(chalk.cyan('\\n🎉 Next Steps:\\n'));
    
    console.log(chalk.white('1. Navigate to your project:'));
    console.log(chalk.gray(`   cd ${path.relative(process.cwd(), this.targetDir)}`));
    
    console.log(chalk.white('\\n2. Install dependencies:'));
    console.log(chalk.gray('   npm install'));
    
    console.log(chalk.white('\\n3. Configure environment:'));
    console.log(chalk.gray('   cp .env.example .env'));
    console.log(chalk.gray('   # Edit .env with your API keys and settings'));
    
    console.log(chalk.white('\\n4. Start development:'));
    console.log(chalk.gray('   npm run dev'));

    if (preset.examples && preset.examples.length > 0) {
      console.log(chalk.white('\\n5. Try the examples:'));
      preset.examples.forEach(example => {
        console.log(chalk.gray(`   ${example.runCommand}  # ${example.description}`));
      });
    }

    console.log(chalk.yellow('\\n💡 Pro Tips:'));
    console.log(chalk.gray('- Use npm run type-check to validate TypeScript'));
    console.log(chalk.gray('- Check README.md for detailed documentation'));
    console.log(chalk.gray('- Explore src/components/ for UI customization'));
    
    if (preset.config.ai) {
      console.log(chalk.gray('- Configure AI providers in .env file'));
    }
  }
}

export type GeneratorOptions = {
  projectName?: string;
  author?: string;
  force?: boolean;
  skipInstall?: boolean;
  verbose?: boolean;
};
