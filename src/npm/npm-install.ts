import { npm } from './npm';

export async function npmInstall(options: {
	package: string;
	isDev?: boolean;
}): Promise<void> {
	const args = [options.package];

	if (options.isDev) {
		args.push('--save-dev');
	}

	await npm('install', args);
}
