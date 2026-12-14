/**
 * Build-time preparation, run from the Dockerfile.
 * Uses the Node API rather than `npx remotion`, so @remotion/cli is not needed
 * as a dependency of the server.
 */
import path from 'node:path';
import { bundle } from '@remotion/bundler';
import { ensureBrowser } from '@remotion/renderer';

await ensureBrowser();
console.log('Chrome Headless Shell ready');

const out = await bundle({
	entryPoint: path.resolve('remotion/index.ts'),
	outDir: path.resolve('remotion-build'),
	webpackOverride: (c) => c,
});
console.log('Remotion bundle ready at ' + out);
