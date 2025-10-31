import { promises as fs } from 'fs';
import { join } from 'path';
import { configFileTemplate } from '../config';

export async function createConfigFile(): Promise<void> {
	const configPath = join(process.cwd(), '.sdlc.ts');

	await fs.writeFile(configPath, configFileTemplate);
}
