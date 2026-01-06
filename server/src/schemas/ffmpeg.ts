const FONT_PATH = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'; // WSL Ubuntu
const DURATION_SECONDS = 8;
const WIDTH = 720;
const HEIGHT = 1280;

// escape caption for ffmpeg drawtext
// FFmpeg drawtext escaping is quirky. This covers the common breakers.
export const escapeForDrawtext = (text: string) =>
	text
		// Keep \n for multiline drawtext; escape special chars for ffmpeg
		.replace(/\\/g, '\\\\')
		.replace(/:/g, '\\:')
		.replace(/'/g, "\\'")
		.replace(/\r/g, '')
		.replace(/[^\S\r\n]+/g, ' ') // normalize spaces but keep newlines
		.trim();

// Build a simple “Ken Burns” zoom on the background + caption overlay
// - loop image into video
// - scale/crop to 9:16
// - slight zoom
// - draw semi-transparent box + text at bottom
export const getVF = (caption: string, imgPath?: string) => {
	const overlay = [
		`drawtext=` +
			`fontfile=${FONT_PATH}:` +
			`text='${caption}':` +
			`x=(w-text_w)/2:` +
			`y=h-text_h-550:` + // ✅ ALWAYS above bottom
			`fontsize=16:` +
			`fontcolor=white:` +
			`line_spacing=10:` +
			`box=1:` +
			`boxcolor=black@0.45:` +
			`boxborderw=26:` +
			`shadowcolor=black@0.6:` +
			`shadowx=2:shadowy=2`,
	];
	return imgPath
		? [
				// scale to cover
				`scale=${WIDTH}:${HEIGHT}:force_original_aspect_ratio=increase`,
				`crop=${WIDTH}:${HEIGHT}`,
				// zoom effect
				`zoompan=z='min(zoom+0.0008,1.10)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=${DURATION_SECONDS * 30}:s=${WIDTH}x${HEIGHT}:fps=30`,
				...overlay,
			].join(',')
		: // We generate a base color + add a slow noise layer and slight blur.
			// Then apply overlay box + text.
			[
				// build a vertical gradient using geq (works in ffmpeg 4.4)
				`format=rgba`,
				`geq=` + `r='12+18*Y/H':` + `g='18+28*Y/H':` + `b='40+55*Y/H':` + `a='255'`,
				// very light motion texture
				`noise=alls=6:allf=t`,
				`vignette=PI/8`,
				...overlay,
			].join(',');
};
// Add a silent audio track so browsers behave nicely
// (especially on some mobile/auto-play combos)
export const getFFMPEGArgs = (vf: string, outFile: string, bgPath?: string) =>
	bgPath
		? [
				'-y',
				'-loop',
				'1',
				'-i',
				bgPath,
				'-f',
				'lavfi',
				'-i',
				'anullsrc=channel_layout=stereo:sample_rate=44100',
				'-t',
				String(DURATION_SECONDS),
				'-vf',
				vf,
				'-r',
				'30',
				'-c:v',
				'libx264',
				'-preset',
				'veryfast',
				'-pix_fmt',
				'yuv420p',
				'-movflags',
				'+faststart',
				'-profile:v',
				'baseline',
				'-level',
				'3.1',
				'-crf',
				'28',
				'-maxrate',
				'2000k',
				'-bufsize',
				'4000k',
				'-c:a',
				'aac',
				'-shortest',
				outFile,
			]
		: [
				'-y',
				'-f',
				'lavfi',
				'-i',
				`nullsrc=s=${WIDTH}x${HEIGHT}:r=30`,
				'-f',
				'lavfi',
				'-i',
				'anullsrc=channel_layout=stereo:sample_rate=44100',
				'-t',
				String(DURATION_SECONDS),
				'-vf',
				vf,
				'-r',
				'30',
				'-c:v',
				'libx264',
				'-preset',
				'veryfast',
				'-pix_fmt',
				'yuv420p',
				'-movflags',
				'+faststart',
				'-profile:v',
				'baseline',
				'-level',
				'3.1',
				'-crf',
				'28',
				'-maxrate',
				'2000k',
				'-bufsize',
				'4000k',
				'-c:a',
				'aac',
				'-shortest',
				outFile,
			];
