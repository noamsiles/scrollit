import loadProgram from './src/loader';
import hookExit from './src/shutdown';

await loadProgram();
await hookExit();
