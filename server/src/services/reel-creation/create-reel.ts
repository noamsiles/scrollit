import { existsSync } from 'node:fs';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { downloadImage } from '../../api/alpaca.js';
import { escapeForDrawtext, getFFMPEGArgs, getVF } from '../../schemas/ffmpeg.js';
import runCmd from '../../utils/run-cmd.js';
import { normalize } from '../../utils/trim-text.js';

const getBackground = async (imageUrl: string, tmpImage: string) => {
	try {
		const ext = path.extname(new URL(imageUrl).pathname) || '.jpg';
		const imgPath = `${tmpImage}${ext}`;
		const downloadImageRes = await downloadImage.get<ArrayBuffer>(imageUrl);
		await fs.writeFile(imgPath, Buffer.from(downloadImageRes.data));
		return imgPath;
	} catch {
		return;
	}
};

const wrapCaption = (text: string, maxLineLen = 26, maxLines = 30) => {
	const words = normalize(text).split(' ');

	const lines: string[] = [];
	let line = '';
	let i = 0;

	while (i < words.length && lines.length < maxLines) {
		const word = words[i]!;
		const candidate = line ? `${line} ${word}` : word;

		if (candidate.length <= maxLineLen) {
			line = candidate;
			i += 1;
		} else {
			if (line) {
				lines.push(line);
				line = '';
			} else {
				lines.push(word);
				i += 1;
			}
		}
	}

	if (line && lines.length < maxLines) lines.push(line);

	// add ellipsis if not all words were used
	const usedWords = lines.join(' ').split(' ').length;
	if (usedWords < words.length)
		lines[lines.length - 1] = `${lines[lines.length - 1]!.replace(/\.*$/, '')}${'…'}`;

	return lines.join('\n');
};

const createReelVideo = async (id: string, caption: string, imageUrl?: string) => {
	try {
		const serverRoot = process.cwd();
		const publicDir = path.join(serverRoot, 'public');
		const reelsDir = path.join(publicDir, 'reels');
		const outFile = path.join(reelsDir, `${id}.mp4`);
		const outUrl = `/reels/${id}.mp4`;

		await fs.mkdir(reelsDir, { recursive: true });

		if (existsSync(outFile)) return outUrl;

		const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'reel-'));
		const tmpImage = path.join(tmpDir, 'bg');

		let bgPath: string | undefined;

		if (imageUrl) {
			const background = await getBackground(imageUrl, tmpImage);
			if (background) bgPath = background;
		}

		const formattedCaption = escapeForDrawtext(wrapCaption(caption));
		const vf = getVF(formattedCaption, bgPath);
		const args = getFFMPEGArgs(vf, outFile, bgPath);

		await runCmd('ffmpeg', args);

		await fs.rm(tmpDir, { recursive: true, force: true });

		return outUrl;
	} catch (err) {
		throw new Error(`Unable to create video: ${err}`);
	}
};

export default createReelVideo;
