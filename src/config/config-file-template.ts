export const configFileTemplate =
	// Config file
	`import { SDLCConfig, defaultConfig } from 'sdlc';

export default function makeConfig(): SDLCConfig {
	const config: SDLCConfig = defaultConfig;

	// Customize configuration here

	return config;
}
`;
