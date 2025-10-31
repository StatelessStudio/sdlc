import 'jasmine';

import { promises as fs } from 'fs';
import { join } from 'path';
import { git } from '../../src/git';

const TEST_FS_DIR = join(process.cwd(), 'test', 'fs');

/**
 * Test directory management utilities
 */
export class TestUtils {
	/**
	 * Creates a unique test directory with timestamp and optional prefix
	 */
	static async createDirectory(prefix = 'test'): Promise<string> {
		const timestamp = Date.now();
		const random = Math.random().toString(36).substring(2, 8);
		const dirName = `${prefix}-${timestamp}-${random}`;
		const fullPath = join(TEST_FS_DIR, dirName);

		await fs.mkdir(fullPath, { recursive: true });
		return fullPath;
	}

	/**
	 * Creates and enters a test directory with the given prefix
	 */
	static async useDirectory(prefix: string): Promise<string> {
		const testDir = await this.createDirectory(prefix);
		process.chdir(testDir);

		return testDir;
	}

	/**
	 * Cleans up all test directories except .gitignore
	 */
	static async cleanupTestDirectories(): Promise<void> {
		await fs.rm(join(TEST_FS_DIR), {
			recursive: true,
			force: true,
		});

		await fs.mkdir(TEST_FS_DIR, { recursive: true });
	}

	/**
	 * Creates a marker file to ensure test directory persists
	 */
	static async createMarkerFile(
		testDir: string,
		content = ''
	): Promise<void> {
		const markerContent =
			content || `${testDir} marked at ${new Date().toISOString()}`;
		await fs.writeFile(join(testDir, 'TEST_MARKER.txt'), markerContent);
	}

	/**
	 * Asserts that a file or directory exists
	 */
	static async assertExists(path: string): Promise<boolean> {
		try {
			await fs.access(path);
			return true;
		}
		catch {
			return false;
		}
	}

	/**
	 * Gets file content
	 */
	static async getFileContent(filePath: string): Promise<string> {
		return await fs.readFile(filePath, 'utf-8');
	}

	/**
	 * Writes content to a file
	 */
	static async writeFileContent(
		filePath: string,
		content: string
	): Promise<void> {
		await fs.writeFile(filePath, content, 'utf-8');
	}

	/**
	 * Replace sdlc import path in a file with a relative path
	 */
	static async replaceSdlcImportPath(
		testDir: string,
		configPath: string
	): Promise<void> {
		// Modify import path to be relative to test directory
		const fileContents = await TestUtils.getFileContent(configPath);

		if (!fileContents) {
			throw new Error('Config file is empty');
		}

		const modifiedContents = fileContents.replace(
			'from \'sdlc\'',
			'from \'' +
				join(testDir, '../../../src/config').replace(/\\/g, '/') +
				'\''
		);

		await TestUtils.writeFileContent(configPath, modifiedContents);
	}

	static async getGitBranches(testDir: string): Promise<string[]> {
		const branchOutput = await git('branch', ['-v'], { cwd: testDir });
		const branchLines = branchOutput.split('\n');

		return branchLines.map((line) => line.trim());
	}
}
