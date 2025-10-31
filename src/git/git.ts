import { spawn, SpawnOptionsWithoutStdio } from 'child_process';

export async function git(
	command: string,
	args: string[] = [],
	options: SpawnOptionsWithoutStdio = {}
): Promise<string> {
	return new Promise((resolve, reject) => {
		const git = spawn('git', [command, ...args], options);

		let stdout = '';
		let stderr = '';

		git.stdout.on('data', (data: Buffer) => {
			stdout += data.toString();
		});

		git.stderr.on('data', (data: Buffer) => {
			stderr += data.toString();
		});

		git.on('close', (code: number) => {
			if (code === 0) {
				resolve(stdout.trim());
			}
			else {
				reject(
					new Error(`Git command failed with code ${code}: ${stderr}`)
				);
			}
		});

		git.on('error', (error: Error) => {
			reject(error);
		});
	});
}
