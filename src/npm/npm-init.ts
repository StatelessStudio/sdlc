import { npm } from './npm';

export async function npmInit(): Promise<void> {
	await npm('init', ['-y']);
}
