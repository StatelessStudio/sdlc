import { npmInit } from '../../../src/npm';
import { TestUtils } from '../../utilities';

describe('npm init', () => {
	it('can initialize an npm package', async () => {
		await TestUtils.useDirectory('npm-init-basic');
		await npmInit();

		await TestUtils.assertExists('package.json');
	});
});
