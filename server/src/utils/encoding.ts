export const encode = (obj: Record<string, string>) =>
	Buffer.from(JSON.stringify(obj)).toString('base64');

export const decode = (str: string) => {
	const raw = Buffer.from(str, 'base64').toString('utf8');
	return JSON.parse(raw);
};
