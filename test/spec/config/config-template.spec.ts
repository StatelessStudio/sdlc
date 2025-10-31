import { promises as fs } from 'fs';
import { join } from 'path';
import { configFileTemplate } from '../../../src/config/config-file-template';
import { TestUtils } from '../../utilities/test-utilities';

describe('Config File Template', () => {
	let testDir: string;

	describe('configFileTemplate', () => {
		it('should contain valid TypeScript imports and exports', () => {
			expect(configFileTemplate).toContain('SDLCConfig');
			expect(configFileTemplate).toContain('defaultConfig');
			expect(configFileTemplate).toContain('export default function');
			expect(configFileTemplate).toContain('makeConfig()');
		});

		it('should create a functional configuration file', async () => {
			// Create and enter test directory
			testDir = await TestUtils.useDirectory('config-functional-file');

			const configPath = join(testDir, '.sdlc.ts');
			await fs.writeFile(configPath, configFileTemplate);

			// Verify file was created
			const configExists = await fs
				.access(configPath)
				.then(() => true)
				.catch(() => false);
			expect(configExists).toBe(true);

			// Read and verify content structure
			const content = await fs.readFile(configPath, 'utf-8');
			expect(content).toContain('import { SDLCConfig, defaultConfig }');
			expect(content).toContain('const config: SDLCConfig');
			expect(content).toContain('return config;');
		});

		it('should have proper TypeScript syntax', () => {
			// Check for common TypeScript patterns
			expect(configFileTemplate).toMatch(/const\s+config:\s*SDLCConfig/);
			expect(configFileTemplate).toMatch(/return\s+config;/);
			expect(configFileTemplate).toMatch(/export\s+default\s+function/);
		});

		it('should include customization comment', () => {
			expect(configFileTemplate).toContain(
				'// Customize configuration here'
			);
		});

		it('should be valid when written to multiple files', async () => {
			// Create and enter test directory
			testDir = await TestUtils.useDirectory('config-multiple-files');

			// Test creating multiple config files simultaneously
			const configPaths = [
				join(testDir, 'config1.ts'),
				join(testDir, 'config2.ts'),
				join(testDir, 'config3.ts'),
			];

			// Create all config files
			await Promise.all(
				configPaths.map(
					async (path) => await fs.writeFile(path, configFileTemplate)
				)
			);

			// Verify all files exist and have correct content
			for (const configPath of configPaths) {
				const exists = await fs
					.access(configPath)
					.then(() => true)
					.catch(() => false);
				expect(exists).toBe(true);

				const content = await fs.readFile(configPath, 'utf-8');
				expect(content).toContain('SDLCConfig');
				expect(content).toContain('defaultConfig');
			}
		});
	});

	describe('template customization', () => {
		it('should allow easy modification of config values', async () => {
			// Create and enter test directory
			testDir = await TestUtils.useDirectory('config-custom-values');

			const configPath = join(testDir, 'custom.ts');

			// Create modified template
			const customTemplate = configFileTemplate.replace(
				'// Customize configuration here',
				`// Custom feature branch naming
	config.branching.feature.branchName = 'custom-{ticket}';`
			);

			await fs.writeFile(configPath, customTemplate);

			const content = await fs.readFile(configPath, 'utf-8');
			expect(content).toContain('custom-{ticket}');
		});
	});
});
