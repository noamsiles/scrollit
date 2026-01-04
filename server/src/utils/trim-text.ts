export const normalize = (text: string) => text.replace(/\s+/g, ' ').trim();

export const trimText = (text: string, maxChars: number) => {
	const t = normalize(text);
	if (t.length <= maxChars) return t;
	return `${t.slice(0, maxChars).trim()}${'…'}`;
};

export const keepMaxTwoSentences = (text: string) => {
	const cleaned = normalize(text);
	if (!cleaned) return cleaned;

	const parts = cleaned.split(/(?<=[.!?])\s+/);
	const two = parts.slice(0, 2).join(' ').trim();
	return trimText(two, 700);
};
