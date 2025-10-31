import { git } from './git';

export async function gitInit(): Promise<void> {
	await git('init', ['.']);
}
