import { Command, ParsedArguments } from 'ts-commands';
import { createConfigFile } from '../config/create-config-file';
import { gitInit } from '../git/git-init';
import { npmInit, npmInstall } from '../npm';

/**
 * Initialize a new SDLC project
 */
export class InitCommand extends Command {
	public override key = 'init';
	public override description = 'Initialize a new SDLC project';

	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	public async handle(args: ParsedArguments): Promise<void> {
		await gitInit();
		await createConfigFile();
		await npmInit();
		await npmInstall({
			package: 'sdlc@^1.0.0',
			isDev: true,
		});
	}
}
