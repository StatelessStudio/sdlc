export type MergeStrategy = 'squash' | 'merge';

export interface BranchFlow {
	// Branch to create new branch from (e.g., 'dev')
	baseBranch: string;

	// Naming pattern (e.g., 'PROJ-{ticket}')
	branchName: string;

	// How to merge back to base
	mergeStrategy: MergeStrategy;

	// Auto-push branch to remote
	pushUpstream: boolean;

	// Delete branch after successful merge
	deleteAfterMerge: boolean;

	// Steps
	startSteps?: string[];
	finishSteps?: string[];
}

export interface SDLCConfig {
	branching: {
		feature: BranchFlow;
		release: BranchFlow;
		hotfix: BranchFlow;
	};
}

export const defaultConfig: SDLCConfig = {
	branching: {
		feature: {
			baseBranch: 'dev',
			branchName: 'issue-{ticket}',
			mergeStrategy: 'squash',
			pushUpstream: true,
			deleteAfterMerge: false,
		},
		release: {
			baseBranch: 'dev',
			branchName: 'v{major}.{minor}.{patch}',
			mergeStrategy: 'merge',
			pushUpstream: true,
			deleteAfterMerge: true,
			startSteps: ['npm i', 'npm update', 'npm audit fix'],
		},
		hotfix: {
			baseBranch: 'main',
			branchName: 'hotfix-{ticket}',
			mergeStrategy: 'merge',
			pushUpstream: true,
			deleteAfterMerge: false,
		},
	},
};

export type SDLCConfigFunction = () => SDLCConfig | Promise<SDLCConfig>;
