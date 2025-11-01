import '../../utilities/ts-node';
import { TestUtils } from '../../utilities';
import { MockConsole } from 'ts-jasmine-spies';
import { InitCommand } from '../../../src/commands/init.command';
import {
	defaultConfig,
	SDLCConfig,
	SDLCConfigFunction,
} from '../../../src/config';

import { tsimport } from 'ts-import-ts';

describe('InitCommand', () => {
	let testDir: string;
	let mockConsole: MockConsole;
	let initCommand: InitCommand;

	beforeEach(async () => {
		// Set up console capture and command instance
		mockConsole = new MockConsole();
		initCommand = new InitCommand();
	});

	describe('handle', () => {
		it('should initialize git repo and create config file', async () => {
			// Create and enter test directory
			testDir = await TestUtils.useDirectory('init-handle');

			// Create a marker file to ensure directory persists
			await TestUtils.createMarkerFile(testDir, 'init handle');

			await initCommand.handle({});

			// Verify git repository was initialized
			const gitDirExists = await TestUtils.assertExists(
				testDir + '/.git'
			);
			expect(gitDirExists).toBe(true);

			// Verify config file was created
			const configPath = testDir + '/.sdlc.ts';
			const configExists = await TestUtils.assertExists(configPath);
			expect(configExists).toBe(true);

			await TestUtils.replaceSdlcImportPath(testDir, configPath);

			// Verify config file content
			const config: SDLCConfig =
				await tsimport<SDLCConfigFunction>('.sdlc.ts')();
			expect(config).toBeDefined();
			expect(config).toEqual(defaultConfig);

			// Verify console output
			expect(mockConsole.stdout).toEqual('');

			// Verify package.json was created and sdlc dependency added
			const packageJsonPath = testDir + '/package.json';
			const packageJsonExists =
				await TestUtils.assertExists(packageJsonPath);
			expect(packageJsonExists).toBe(true);

			const packageJsonContent = JSON.parse(
				await TestUtils.getFileContent(packageJsonPath)
			);
			expect(packageJsonContent.devDependencies).toBeDefined();
			expect(packageJsonContent.devDependencies['sdlc']).toBeDefined();
			expect(packageJsonContent.devDependencies['sdlc']).toMatch(
				/^\^\d+\.\d+\.\d+$/
			);
		});
	});

	describe('command properties', () => {
		it('should have correct key and description', () => {
			expect(initCommand.key).toBe('init');
			expect(initCommand.description).toBe(
				'Initialize a new SDLC project'
			);
		});
	});
});
