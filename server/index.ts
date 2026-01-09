import loadProgram from './src/loader.js';
import hookExit from './src/shutdown.js';

await loadProgram();
await hookExit();
