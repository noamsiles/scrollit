import { loadFont } from "@remotion/google-fonts/Heebo";
import React from "react";
import {
	AbsoluteFill,
	Audio,
	Easing,
	Img,
	interpolate,
	random,
	Sequence,
	spring,
	useCurrentFrame,
	useVideoConfig,
} from "remotion";
import bed1 from "./music/bed1.mp3";
import bed2 from "./music/bed2.mp3";
import bed3 from "./music/bed3.mp3";
import bed4 from "./music/bed4.mp3";

const { fontFamily } = loadFont("normal", {
	weights: ["400", "700", "900"],
	subsets: ["hebrew", "latin"],
});

export type Slide = {
	kind: "photo" | "chart";
	/** What the voice says on this slide; also the on-screen caption. */
	text: string;
	/** Bigger line above the caption, used on the opening slide. */
	title?: string;
	audioUrl: string;
	/** Frames this slide stays on screen, from the voice clip's duration. */
	frames: number;
	/** Frames of actual speech inside `frames`, for word timing. */
	speechFrames: number;
	imageUrl?: string;
	imageCredit?: string;
	/** Which part of the photo to frame, so slides do not repeat one shot. */
	focus?: string;
	/** Chart slides only. */
	closes?: number[];
	price?: string;
	change?: string;
	changeUp?: boolean;
};

export type CarouselProps = {
	ticker: string;
	source: string;
	dateLabel: string;
	slides: Slide[];
	/** Background music bed under the voice. Off until decided otherwise. */
	music?: boolean;
};

export const CAROUSEL_DEFAULTS: CarouselProps = {
	ticker: "STE",
	source: "fiscal.ai",
	dateLabel: "13.12.2026",
	slides: [],
};

/** Frames the swipe between two slides takes. */
export const SWIPE = 12;

const BG = "#0A0E14";
const DIM = "#8A94A6";
const BEDS = [bed1, bed2, bed3, bed4];

const ltr = (s: string) => `⁦${s}⁩`;
const HEBREW = /[֐-׿]/;
const ltrIfLatin = (s: string) => (HEBREW.test(s) ? s : ltr(s));

const accentFor = (ticker: string) => {
	const hues = [152, 199, 262, 28, 340, 180];
	return `hsl(${hues[Math.floor(random(`hue-${ticker}`) * hues.length)]} 78% 55%)`;
};

/** Frame at which each slide starts. */
const startsOf = (slides: Slide[]) => {
	const starts: number[] = [];
	let at = 0;
	for (const s of slides) {
		starts.push(at);
		at += s.frames;
	}
	return starts;
};

/**
 * Word-by-word highlight. There are no word timestamps from the voice model, so
 * each word's start is estimated from its share of the characters. Close
 * enough to read along; not lip-sync.
 */
const Karaoke: React.FC<{ text: string; speechFrames: number; size: number; accent: string; lead: number }> = ({
	text,
	speechFrames,
	size,
	accent,
	lead,
}) => {
	// The slide mounts `lead` frames early, during the swipe; speech starts after.
	const frame = useCurrentFrame() - lead;
	const words = text.split(/\s+/).filter(Boolean);
	const total = words.reduce((n, w) => n + w.length + 1, 0);
	let seen = 0;

	return (
		<div
			dir="ltr"
			style={{
				fontSize: size,
				fontWeight: 700,
				lineHeight: 1.28,
				color: "white",
				textAlign: "left",
				textShadow: "0 2px 18px rgba(0,0,0,0.55)",
			}}
		>
			{words.map((w, i) => {
				const at = (seen / total) * speechFrames;
				seen += w.length + 1;
				const spoken = frame >= at;
				const current = spoken && frame < at + 9;
				return (
					<span
						key={i}
						style={{
							opacity: spoken ? 1 : 0.32,
							color: current ? accent : "white",
						}}
					>
						{w}{" "}
					</span>
				);
			})}
		</div>
	);
};

const captionSize = (text: string) => (text.length < 90 ? 62 : text.length < 160 ? 54 : 46);

const PhotoSlide: React.FC<{ slide: Slide; index: number; accent: string; lead: number }> = ({ slide, index, accent, lead }) => {
	const frame = useCurrentFrame() - lead;
	// The opening slide shows the whole photo; later slides punch in on a
	// different corner of it, so each swipe lands on what reads as a new shot.
	const base = index === 0 ? 1.1 : 1.55;
	const zoom = interpolate(frame, [0, slide.frames], index % 2 === 0 ? [base, base + 0.14] : [base + 0.16, base]);

	return (
		<AbsoluteFill style={{ backgroundColor: BG }}>
			{slide.imageUrl ? (
				<AbsoluteFill style={{ overflow: "hidden" }}>
					<Img
						src={slide.imageUrl}
						style={{
							width: "100%",
							height: "100%",
							objectFit: "cover",
							transform: `scale(${zoom})`,
							transformOrigin: slide.focus ?? "50% 50%",
						}}
					/>
				</AbsoluteFill>
			) : (
				<AbsoluteFill style={{ background: `radial-gradient(circle at 50% 30%, ${accent}40, ${BG} 70%)` }} />
			)}
			<AbsoluteFill
				style={{
					background: `linear-gradient(180deg, ${BG}CC 0%, ${BG}26 24%, ${BG}33 44%, ${BG}E6 66%, ${BG} 100%)`,
				}}
			/>
			<AbsoluteFill style={{ padding: "0 80px 330px", justifyContent: "flex-end" }}>
				{slide.title ? (
					<div
						dir="ltr"
						style={{
							fontSize: slide.title.length < 60 ? 82 : 68,
							fontWeight: 900,
							lineHeight: 1.08,
							color: "white",
							marginBottom: 34,
							textShadow: "0 3px 24px rgba(0,0,0,0.6)",
						}}
					>
						{slide.title}
					</div>
				) : null}
				{slide.title ? null : (
					<Karaoke text={slide.text} speechFrames={slide.speechFrames} size={captionSize(slide.text)} accent={accent} lead={lead} />
				)}
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

const ChartSlide: React.FC<{ slide: Slide; accent: string; lead: number }> = ({ slide, accent, lead }) => {
	const frame = useCurrentFrame() - lead;
	const closes = slide.closes ?? [];
	const up = slide.changeUp ?? true;
	const lineColor = up ? "#16E07A" : "#FF5A5F";
	const W = 920;
	const H = 520;
	const min = Math.min(...closes);
	const max = Math.max(...closes);
	const pts = closes.map((c, i) => [
		(i / Math.max(1, closes.length - 1)) * W,
		H - ((c - min) / Math.max(1e-9, max - min)) * (H - 40) - 20,
	]);
	const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
	const draw = interpolate(frame, [6, 50], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
	const last = pts[pts.length - 1] ?? [W, H / 2];

	return (
		<AbsoluteFill style={{ backgroundColor: BG }}>
			<AbsoluteFill style={{ background: `radial-gradient(circle at 50% 35%, ${lineColor}22, transparent 62%)` }} />
			<AbsoluteFill style={{ padding: "300px 80px 330px", justifyContent: "space-between" }}>
				<div dir="ltr">
					<div style={{ fontSize: 34, color: DIM, fontWeight: 700, letterSpacing: 2 }}>30 DAYS</div>
					<div style={{ display: "flex", alignItems: "baseline", gap: 26, marginTop: 8 }}>
						<div style={{ fontSize: 120, fontWeight: 900, color: "white" }}>{slide.price}</div>
						<div
							style={{
								fontSize: 48,
								fontWeight: 900,
								color: BG,
								backgroundColor: lineColor,
								padding: "6px 22px",
								borderRadius: 14,
							}}
						>
							{slide.change}
						</div>
					</div>
				</div>
				<svg width={W} height={H} style={{ overflow: "visible" }}>
					<path
						d={d}
						fill="none"
						stroke={lineColor}
						strokeWidth={8}
						strokeLinejoin="round"
						strokeLinecap="round"
						pathLength={1}
						strokeDasharray={1}
						strokeDashoffset={1 - draw}
					/>
					{/* the dot lands with the line, not before it */}
					<circle cx={last[0]} cy={last[1]} r={16 * interpolate(draw, [0.92, 1], [0, 1], { extrapolateLeft: "clamp" })} fill={lineColor} />
				</svg>
				<Karaoke text={slide.text} speechFrames={slide.speechFrames} size={48} accent={accent} lead={lead} />
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

export const CarouselReel: React.FC<CarouselProps> = ({ ticker, source, dateLabel, slides, music = false }) => {
	const frame = useCurrentFrame();
	const { fps, width, durationInFrames } = useVideoConfig();
	const accent = accentFor(ticker);
	const starts = startsOf(slides);

	// Continuous slide position: 1.5 means halfway between slides 1 and 2. Each
	// swipe finishes exactly when its slide's voice starts.
	let pos = 0;
	for (let i = 1; i < slides.length; i++) {
		pos += interpolate(frame, [starts[i]! - SWIPE, starts[i]!], [0, 1], {
			extrapolateLeft: "clamp",
			extrapolateRight: "clamp",
			easing: Easing.inOut(Easing.cubic),
		});
	}
	const current = Math.min(slides.length - 1, Math.round(pos));
	const credit = slides[current]?.imageCredit;
	const chip = spring({ frame, fps, config: { damping: 14 }, durationInFrames: 20 });
	const nudge = Math.sin(frame / 6) * 8;

	return (
		<AbsoluteFill style={{ backgroundColor: BG, fontFamily }}>
			{/* Off by default for now: voice only. Kept low and faded out when on. */}
			{music ? (
				<Audio
					src={BEDS[Math.floor(random(`bed-${ticker}`) * BEDS.length)]!}
					volume={(f) => 0.12 * interpolate(f, [durationInFrames - 30, durationInFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
				/>
			) : null}

			{slides.map((s, i) => (
				<Sequence key={`a${i}`} from={starts[i]!} durationInFrames={s.frames} layout="none">
					<Audio src={s.audioUrl} volume={1} />
				</Sequence>
			))}

			{slides.map((s, i) => {
				const offset = (i - pos) * width;
				if (Math.abs(offset) >= width) return null;
				// Mount early so the slide is already drawn while it swipes in.
				const lead = i === 0 ? 0 : SWIPE;
				return (
					<AbsoluteFill key={i} style={{ transform: `translateX(${offset}px)` }}>
						<Sequence from={starts[i]! - lead} layout="none">
							{s.kind === "chart" ? (
								<ChartSlide slide={s} accent={accent} lead={lead} />
							) : (
								<PhotoSlide slide={s} index={i} accent={accent} lead={lead} />
							)}
						</Sequence>
					</AbsoluteFill>
				);
			})}

			{/* story-style progress: one segment per slide */}
			<div style={{ position: "absolute", top: 46, left: 40, right: 40, display: "flex", gap: 10 }}>
				{slides.map((s, i) => {
					const fill = interpolate(frame, [starts[i]!, starts[i]! + s.frames], [0, 100], {
						extrapolateLeft: "clamp",
						extrapolateRight: "clamp",
					});
					return (
						<div key={i} style={{ flex: 1, height: 8, borderRadius: 4, backgroundColor: "rgba(255,255,255,0.25)", overflow: "hidden" }}>
							<div style={{ width: `${fill}%`, height: "100%", backgroundColor: "white" }} />
						</div>
					);
				})}
			</div>

			{/* header: ticker chip on the right, slide counter on the left */}
			<div
				style={{
					position: "absolute",
					top: 100,
					left: 60,
					right: 60,
					display: "flex",
					justifyContent: "space-between",
					alignItems: "center",
					direction: "rtl",
				}}
			>
				<div style={{ display: "flex", alignItems: "center", gap: 18, transform: `scale(${chip})` }}>
					<div style={{ fontWeight: 900, fontSize: 50, color: BG, backgroundColor: accent, padding: "10px 28px", borderRadius: 16 }}>
						{ltr(ticker)}
					</div>
					<div style={{ fontSize: 32, color: "white", fontWeight: 700, opacity: 0.85 }}>{ltr(dateLabel)}</div>
				</div>
				<div style={{ fontSize: 34, fontWeight: 900, color: "white", backgroundColor: "rgba(0,0,0,0.45)", padding: "8px 20px", borderRadius: 30 }}>
					{ltr(`${current + 1}/${slides.length}`)}
				</div>
			</div>

			{/* swipe cue: there is another slide waiting */}
			{current < slides.length - 1 ? (
				<div
					style={{
						position: "absolute",
						right: 30 - nudge,
						top: "50%",
						fontSize: 90,
						fontWeight: 900,
						color: "white",
						opacity: 0.55,
						transform: "translateY(-50%)",
					}}
				>
					›
				</div>
			) : null}

			<div
				style={{
					position: "absolute",
					left: 80,
					right: 80,
					bottom: 120,
					direction: "rtl",
					borderTop: "2px solid rgba(255,255,255,0.18)",
					paddingTop: 22,
					color: DIM,
					fontSize: 28,
					lineHeight: 1.45,
				}}
			>
				<div>המקור: {ltrIfLatin(source)} · אין באמור ייעוץ השקעות</div>
				{credit ? <div style={{ fontSize: 23, opacity: 0.8, marginTop: 6 }}>צילום: {ltrIfLatin(credit)}</div> : null}
			</div>
		</AbsoluteFill>
	);
};

export default CarouselReel;
