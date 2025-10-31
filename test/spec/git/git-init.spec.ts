import { gitInit } from '../../../src/git';
import { TestUtils } from '../../utilities';

describe('initializeGitRepository', () => {
	let testDir: string;

	it('should create a git repository', async () => {
		// Create and enter test directory
		testDir = await TestUtils.useDirectory('git.init');

		await gitInit();

		// Verify .git directory exists
		const gitDirExists = await TestUtils.assertExists(testDir + '/.git');
		expect(gitDirExists).toBe(true);

		// Verify it's a proper git repository by checking config
		const gitConfigExists = await TestUtils.assertExists(
			testDir + '/.git/config'
		);
		expect(gitConfigExists).toBe(true);
	});
});
