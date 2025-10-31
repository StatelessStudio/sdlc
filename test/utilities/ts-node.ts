import { register } from 'ts-node';

let isRegistered = false;

/* eslint-disable-next-line */
// @ts-ignore
if (process[Symbol.for('ts-node.register.instance')]) {
	isRegistered = true;
}

// Register ts-node to handle .ts imports
if (!isRegistered) {
	register({
		transpileOnly: true,
		compilerOptions: {
			module: 'commonjs',
		},
	});

	isRegistered = true;
}
