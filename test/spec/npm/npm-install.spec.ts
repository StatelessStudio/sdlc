import { npmInit, npmInstall } from '../../../src/npm';
import { TestUtils } from '../../utilities';

describe('npm install', () => {
	it('can install a package', async () => {
		await TestUtils.useDirectory('npm-install-basic');
		await npmInit();
		await npmInstall({ package: 'ts-tiny-log' });

		await TestUtils.assertExists('node_modules/ts-tiny-log');
	});

	it('can install dev dependencies', async () => {
		await TestUtils.useDirectory('npm-install-dev');
		await npmInit();
		await npmInstall({ package: 'ts-tiny-log', isDev: true });

		await TestUtils.assertExists('node_modules/ts-tiny-log');
	});
});
