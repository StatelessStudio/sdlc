import 'jasmine';
import { TestUtils } from '../utilities';

jasmine.DEFAULT_TIMEOUT_INTERVAL = 60000;

beforeAll(async () => {
	await TestUtils.cleanupTestDirectories();
});
