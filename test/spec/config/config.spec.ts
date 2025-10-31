import { defaultConfig, SDLCConfig } from '../../../src/config';

describe('Config Module', () => {
	describe('defaultConfig', () => {
		it('should have valid default configuration', () => {
			expect(defaultConfig).toBeDefined();
			expect(defaultConfig.branching).toBeDefined();
		});

		it('should have feature branching configuration', () => {
			const feature = defaultConfig.branching.feature;

			expect(feature.baseBranch).toBe('dev');
			expect(feature.branchName).toBe('issue-{ticket}');
			expect(feature.mergeStrategy).toBe('squash');
			expect(feature.pushUpstream).toBe(true);
			expect(feature.deleteAfterMerge).toBe(false);
		});

		it('should have release branching configuration', () => {
			const release = defaultConfig.branching.release;

			expect(release.baseBranch).toBe('dev');
			expect(release.branchName).toBe('v{major}.{minor}.{patch}');
			expect(release.mergeStrategy).toBe('merge');
			expect(release.pushUpstream).toBe(true);
			expect(release.deleteAfterMerge).toBe(true);
			expect(release.startSteps).toEqual([
				'npm i',
				'npm update',
				'npm audit fix',
			]);
		});

		it('should have hotfix branching configuration', () => {
			const hotfix = defaultConfig.branching.hotfix;

			expect(hotfix.baseBranch).toBe('main');
			expect(hotfix.branchName).toBe('hotfix-{ticket}');
			expect(hotfix.mergeStrategy).toBe('merge');
			expect(hotfix.pushUpstream).toBe(true);
			expect(hotfix.deleteAfterMerge).toBe(false);
		});
	});

	describe('Type Definitions', () => {
		it('should create valid SDLCConfig object', () => {
			const customConfig: SDLCConfig = {
				branching: {
					feature: {
						baseBranch: 'development',
						branchName: 'feat-{ticket}',
						mergeStrategy: 'squash',
						pushUpstream: false,
						deleteAfterMerge: true,
					},
					release: {
						baseBranch: 'development',
						branchName: 'release-{major}.{minor}.{patch}',
						mergeStrategy: 'merge',
						pushUpstream: true,
						deleteAfterMerge: false,
					},
					hotfix: {
						baseBranch: 'master',
						branchName: 'fix-{ticket}',
						mergeStrategy: 'merge',
						pushUpstream: true,
						deleteAfterMerge: true,
					},
				},
			};

			expect(customConfig).toBeDefined();
			expect(customConfig.branching.feature.baseBranch).toBe(
				'development'
			);
		});
	});
});
