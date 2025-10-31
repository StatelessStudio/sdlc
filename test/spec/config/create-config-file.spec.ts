import '../../utilities/ts-node';
import { TestUtils } from '../../utilities';
import { createConfigFile } from '../../../src/config';

describe('createConfigurationFiles', () => {
	let testDir: string;

	it('should create valid .sdlc.ts configuration file', async () => {
		// Create and enter test directory
		testDir = await TestUtils.useDirectory('create-config-file');

		await createConfigFile();

		const configPath = testDir + '/.sdlc.ts';
		const configContent = await TestUtils.getFileContent(configPath);

		// Check for essential imports and exports
		expect(configContent).toContain('SDLCConfig');
		expect(configContent).toContain('defaultConfig');
		expect(configContent).toContain('function makeConfig()');

		// Check for proper TypeScript syntax
		expect(configContent).toContain('const config: SDLCConfig');
		expect(configContent).toContain('return config;');
	});

	it('should overwrite existing config file', async () => {
		// Create and enter test directory
		testDir = await TestUtils.useDirectory('init-overwrite-config');

		const configPath = testDir + '/.sdlc.ts';

		// Create initial config using TestDirectoryManager
		await TestUtils.createMarkerFile(testDir, 'initial content');

		// Write the initial content to config file
		const { promises: fs } = await import('fs');
		await fs.writeFile(configPath, 'initial content');

		// Run createConfigurationFiles
		await createConfigFile();

		// Verify content was overwritten
		const configContent = await TestUtils.getFileContent(configPath);
		expect(configContent).not.toBe('initial content');
		expect(configContent).toContain('SDLCConfig');
	});
});
