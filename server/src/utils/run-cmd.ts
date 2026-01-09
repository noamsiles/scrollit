import { spawn } from 'node:child_process';
import logger from './logger.js';

export const runCmd = async (bin: string, args: string[]) =>
	await new Promise<string>((res, rej) => {
		const child = spawn(bin, args, { shell: false });

		let stdout = '';
		let stderr = '';

		child.stdout?.on('data', (chunk) => {
			stdout += chunk.toString();
		});

		child.stderr?.on('data', (chunk) => {
			stderr += chunk.toString();
		});

		child.on('error', (err) => {
			logger.error({ err });
			rej(err);
		});

		child.on('close', (code) => {
			if (code && code !== 0) {
				const err = new Error(`Command failed with exit code ${code}`);
				logger.error({ err, stderr });
				return rej(err);
			}

			res(stdout);
		});
	});

export default runCmd;
