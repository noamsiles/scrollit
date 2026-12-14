import { loadFont } from "@remotion/google-fonts/Heebo";
import React from "react";
import bed1 from "./music/bed1.mp3";
import bed2 from "./music/bed2.mp3";
import bed3 from "./music/bed3.mp3";
import bed4 from "./music/bed4.mp3";
import {
	AbsoluteFill,
	Audio,
	Img,
	interpolate,
	random,
	Sequence,
	spring,
	useCurrentFrame,
	useVideoConfig,
} from "remotion";

const { fontFamily } = loadFont("normal", {
	weights: ["400", "700", "900"],
	subsets: ["hebrew", "latin"],
});

export type NewsReelProps = {
	ticker: string;
	headline: string;
	caption: string;
	source: string;
	dateLabel: string;
	/** 'he' when headline/caption are Hebrew, 'en' otherwise. */
	lang: "he" | "en";
	/** Headquarters photograph, when one is licensed for this ticker. */
	imageUrl?: string;
	/** Photographer and licence. Required by CC BY and CC BY-SA. */
	imageCredit?: string;
	/** Background music bed under the content. Off until decided otherwise. */
	music?: boolean;
};

export const DEFAULT_PROPS: NewsReelProps = {
	ticker: "STE",
	headline: "STERIS Completes Acquisition of Xodus Medical",
	caption:
		"STERIS plc completed its acquisition of Xodus Medical, a specialty surgical products business, for $2.1 billion in cash.",
	source: "fiscal.ai",
	dateLabel: "13.12.2026",
	lang: "en",
};

/** LTR isolate. Needed for any Latin token inside Hebrew text (8-K, S&P 500). */
const ltr = (s: string) => `⁦${s}⁩`;

/**
 * Isolates only strings that are actually Latin. Wrapping Hebrew in an LTR
 * isolate orders its segments left to right and breaks the line, which is
 * what happened when a Hebrew source name went through ltr() unconditionally.
 */
const HEBREW = /[֐-׿]/;
const ltrIfLatin = (s: string) => (HEBREW.test(s) ? s : ltr(s));

const BG = "#0A0E14";
const DIM = "#8A94A6";

/**
 * Deterministic accent per ticker, so the same stock always looks the same and
 * the feed does not strobe. random() from remotion, never Math.random().
 */
const accentFor = (ticker: string) => {
	const hues = [152, 199, 262, 28, 340, 180];
	return `hsl(${hues[Math.floor(random(`hue-${ticker}`) * hues.length)]} 78% 55%)`;
};

/** There are no article images in the feed, so the ticker IS the artwork. */
const TickerMark: React.FC<{ ticker: string; accent: string }> = ({ ticker, accent }) => {
	const frame = useCurrentFrame();
	const { durationInFrames } = useVideoConfig();
	const drift = interpolate(frame, [0, durationInFrames], [0, 1]);

	return (
		<AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
			<div
				style={{
					fontFamily,
					fontWeight: 900,
					fontSize: 560,
					color: accent,
					opacity: 0.1,
					letterSpacing: -14,
					transform: `translateY(${-60 + drift * 40}px) rotate(-6deg)`,
					whiteSpace: "nowrap",
				}}
			>
				{ltr(ticker)}
			</div>
		</AbsoluteFill>
	);
};

/** Four beds, picked by ticker so one stock always sounds the same. */
const BEDS = [bed1, bed2, bed3, bed4];
const bedFor = (ticker: string) => BEDS[Math.floor(random(`bed-${ticker}`) * BEDS.length)];

/**
 * The headquarters photograph, slowly pushed in. The scrim is what makes the
 * headline readable over an arbitrary photo: without it a bright sky swallows
 * white text.
 */
const PhotoBackdrop: React.FC<{ src: string; accent: string }> = ({ src, accent }) => {
	const frame = useCurrentFrame();
	const { durationInFrames } = useVideoConfig();
	const zoom = interpolate(frame, [0, durationInFrames], [1.08, 1.18]);

	return (
		<AbsoluteFill>
			<AbsoluteFill style={{ overflow: "hidden" }}>
				<Img
					src={src}
					style={{
						width: "100%",
						height: "100%",
						objectFit: "cover",
						transform: `scale(${zoom})`,
					}}
				/>
			</AbsoluteFill>
			{/* darken, then tint, so text sits on a predictable background */}
			<AbsoluteFill style={{ backgroundColor: "rgba(10,14,20,0.42)" }} />
			<AbsoluteFill
				style={{
					background: `linear-gradient(180deg, ${BG}E6 0%, ${BG}40 26%, ${BG}D9 58%, ${BG}F7 100%)`,
				}}
			/>
			<AbsoluteFill style={{ background: `radial-gradient(circle at 50% 18%, ${accent}24, transparent 62%)` }} />
		</AbsoluteFill>
	);
};

const Backdrop: React.FC<{ accent: string }> = ({ accent }) => {
	const frame = useCurrentFrame();
	const { durationInFrames } = useVideoConfig();
	const drift = interpolate(frame, [0, durationInFrames], [0, 1]);

	return (
		<AbsoluteFill style={{ backgroundColor: BG }}>
			<AbsoluteFill
				style={{
					background: `radial-gradient(circle at ${46 + drift * 16}% ${
						20 + drift * 12
					}%, ${accent}2E, transparent 60%)`,
				}}
			/>
		</AbsoluteFill>
	);
};

const Rise: React.FC<{ delay: number; children: React.ReactNode }> = ({ delay, children }) => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();
	const s = spring({
		frame: frame - delay,
		fps,
		config: { damping: 18, mass: 0.6 },
		durationInFrames: 26,
	});
	return (
		<div
			style={{
				opacity: s,
				transform: `translateY(${interpolate(s, [0, 1], [30, 0])}px)`,
				width: "100%",
			}}
		>
			{children}
		</div>
	);
};

/**
 * Headlines vary from 30 to 140+ characters, so the size is computed from the
 * length and the block is clamped. A fixed size would either clip the long ones
 * or waste half the frame on the short ones.
 */
const headlineSize = (text: string) => {
	if (text.length <= 45) return 84;
	if (text.length <= 70) return 70;
	if (text.length <= 100) return 58;
	return 48;
};

const clamp = (lines: number): React.CSSProperties => ({
	display: "-webkit-box",
	WebkitLineClamp: lines,
	WebkitBoxOrient: "vertical",
	overflow: "hidden",
});

export const NewsReel: React.FC<NewsReelProps> = ({
	ticker,
	headline,
	caption,
	source,
	dateLabel,
	lang,
	imageUrl,
	imageCredit,
	music = false,
}) => {
	const accent = accentFor(ticker);
	const frame = useCurrentFrame();
	const { fps, durationInFrames } = useVideoConfig();
	const chip = spring({ frame, fps, config: { damping: 14 }, durationInFrames: 22 });
	const bar = interpolate(frame, [0, durationInFrames], [0, 100]);

	// The chrome (labels, source line) is Hebrew and RTL. The article text keeps
	// its own direction in its own block, rather than being isolated inside an
	// RTL paragraph, which is what breaks mixed-direction layout.
	const contentDir = lang === "he" ? "rtl" : "ltr";

	return (
		<AbsoluteFill style={{ backgroundColor: BG, fontFamily }}>
			{/* Off by default: no music. Faded out over the last 45 frames when on. */}
			{music ? (
				<Audio
					src={bedFor(ticker)}
					volume={(f) => 0.55 * interpolate(f, [durationInFrames - 45, durationInFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
				/>
			) : null}

			{imageUrl ? (
				<PhotoBackdrop src={imageUrl} accent={accent} />
			) : (
				<>
					<Backdrop accent={accent} />
					<TickerMark ticker={ticker} accent={accent} />
				</>
			)}

			{/* progress bar */}
			<div
				style={{
					position: "absolute",
					top: 0,
					left: 0,
					height: 8,
					width: `${bar}%`,
					backgroundColor: accent,
				}}
			/>

			<AbsoluteFill
				style={{
					direction: "rtl",
					padding: "140px 80px 150px",
					justifyContent: "space-between",
					alignItems: "flex-start", // the RIGHT edge in RTL
				}}
			>
				{/* header: ticker chip first in the DOM, so it lands on the right */}
				<div
					style={{
						display: "flex",
						alignItems: "center",
						justifyContent: "flex-start",
						gap: 18,
						transform: `scale(${chip})`,
						flexWrap: "nowrap",
						whiteSpace: "nowrap",
					}}
				>
					<div
						style={{
							fontWeight: 900,
							fontSize: 52,
							color: BG,
							backgroundColor: accent,
							padding: "12px 30px",
							borderRadius: 16,
						}}
					>
						{ltr(ticker)}
					</div>
					<div style={{ fontSize: 34, color: DIM, fontWeight: 700 }}>
						{ltr(dateLabel)}
					</div>
				</div>

				<div style={{ width: "100%" }}>
					<Rise delay={10}>
						<div
							dir={contentDir}
							style={{
								direction: contentDir,
								textAlign: contentDir === "rtl" ? "right" : "left",
								fontSize: headlineSize(headline),
								fontWeight: 900,
								color: "white",
								lineHeight: 1.12,
								...clamp(5),
							}}
						>
							{headline}
						</div>
					</Rise>

					<Rise delay={30}>
						<div
							dir={contentDir}
							style={{
								direction: contentDir,
								textAlign: contentDir === "rtl" ? "right" : "left",
								fontSize: 40,
								color: "#D4DAE6",
								lineHeight: 1.4,
								marginTop: 34,
								...clamp(5),
							}}
						>
							{caption}
						</div>
					</Rise>
				</div>

				<Rise delay={52}>
					<div
						style={{
							borderTop: "2px solid rgba(255,255,255,0.15)",
							paddingTop: 26,
							width: "100%",
							fontSize: 30,
							color: DIM,
							lineHeight: 1.45,
						}}
					>
						<div>המקור: {ltrIfLatin(source)} · אין באמור ייעוץ השקעות</div>
						{imageCredit ? (
							<div style={{ fontSize: 24, marginTop: 8, opacity: 0.75 }}>
								צילום: {ltrIfLatin(imageCredit)}
							</div>
						) : null}
					</div>
				</Rise>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

export default NewsReel;
