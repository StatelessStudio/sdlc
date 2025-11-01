import { execSync } from 'child_process';

export function syscall(command: string) {
	return async function (
		subcommand: string,
		args: string[] = [],
		options: { cwd?: string } = {}
	): Promise<string> {
		try {
			const cwd = options.cwd || process.cwd();
			args = args.map((arg) => `"${arg.replace(/"/g, '\\"')}"`);
			const cmd = [command, subcommand, ...args].join(' ');
			const stdout = execSync(cmd, {
				cwd,
				encoding: 'utf8',
				stdio: ['pipe', 'pipe', 'pipe'],
			});
			return stdout.trim();
		}
		catch (error) {
			const exitCode =
				error && typeof error === 'object' && 'status' in error
					? (error as { status?: number }).status
					: undefined;
			const stderr =
				error &&
				typeof error === 'object' &&
				'stderr' in error &&
				error.stderr
					? String((error as { stderr?: Buffer }).stderr)
					: (error as Error).message;
			const errMsg =
				`${command} ${subcommand} failed` +
				(exitCode !== undefined ? ` (exit code: ${exitCode})` : '') +
				`: ${stderr}`;
			throw new Error(errMsg);
		}
	};
}
