let running = false;
let pending = false;

export const NINUTES_MS = 60000;

const tick = async (func: () => Promise<void>) => {
	if (running) {
		pending = true;
		return;
	}

	running = true;

	await func();

	running = false;

	if (pending) {
		pending = false;
		await tick(func);
	}
};

export default tick;
