import { Command, ParsedArguments } from 'ts-commands';
import { createConfigFile } from '../config/create-config-file';
import { gitInit } from '../git/git-init';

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
	}
}
