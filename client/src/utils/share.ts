export const shareReel = async (args: { title: string; text?: string; url: string }) => {
	if (navigator.share) {
		try {
			await navigator.share(args);
			return;
		} catch {
			// user canceled or unsupported
		}
	}
	try {
		await navigator.clipboard.writeText(args.url);
	} catch {
		// ignore
	}
};
