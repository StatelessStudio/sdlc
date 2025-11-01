import { TestUtils } from '../../utilities/test-utilities';
import { npm } from '../../../src/npm';

describe('npm', () => {
	let testDir: string;

	it('should return stdout when npm command succeeds', async () => {
		testDir = await TestUtils.useDirectory('npm-status');
		const result = await npm('info', ['ts-tiny-log'], { cwd: testDir });

		expect(typeof result).toBe('string');
		expect(result).toBeDefined();
	});
});
