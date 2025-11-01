import { TestUtils } from '../../utilities/test-utilities';
import { git } from '../../../src/git';

describe('git', () => {
	let testDir: string;

	it('should handle invalid git commands gracefully', async () => {
		testDir = await TestUtils.useDirectory('git-invalid');

		await expectAsync(
			git('invalidcmd', [], { cwd: testDir })
		).toBeRejectedWithError(
			'git invalidcmd failed (exit code: 1): git: \'invalidcmd\' ' +
				'is not a git command. See \'git --help\'.\n'
		);
	});

	it('should return stdout when git command succeeds', async () => {
		testDir = await TestUtils.useDirectory('git-status');
		await git('init', ['.'], { cwd: testDir });

		const result = await git('status', ['--porcelain'], { cwd: testDir });

		expect(typeof result).toBe('string');
		expect(result).toBeDefined();
	});

	it('should pass arguments correctly to git command', async () => {
		testDir = await TestUtils.useDirectory('git-args');
		await git('init', ['.'], { cwd: testDir });

		await git('config', ['user.name', 'Test User'], {
			cwd: testDir,
		});

		const configResult = await git('config', ['user.name'], {
			cwd: testDir,
		});

		expect(configResult.trim()).toBe('Test User');
	});

	it('should handle spawn errors', async () => {
		const invalidOptions = { cwd: '/nonexistent/path' };

		await expectAsync(git('init', ['.'], invalidOptions)).toBeRejected();
	});

	it('should trim whitespace from stdout', async () => {
		testDir = await TestUtils.useDirectory('git-trim');
		await git('init', ['.'], { cwd: testDir });

		const result = await git('rev-parse', ['--git-dir'], { cwd: testDir });

		expect(result).toBe('.git');
		expect(result).not.toMatch(/^\s|\s$/);
	});

	it('should work with no arguments', async () => {
		testDir = await TestUtils.useDirectory('git-no-args');

		const result = await git('--version');

		expect(result).toContain('git version');
	});
});
