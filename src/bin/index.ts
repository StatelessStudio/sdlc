#! /usr/bin/env node

import { CommandDispatcher } from 'ts-commands';
import { InitCommand } from '../commands';

new CommandDispatcher({
	commands: [InitCommand],
}).run();
