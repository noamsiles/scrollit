import { Composition } from "remotion";
import { CAROUSEL_DEFAULTS, CarouselReel, type CarouselProps } from "./CarouselReel";
import { DEFAULT_PROPS, NewsReel, type NewsReelProps } from "./NewsReel";

export const FPS = 30;
export const REEL_SECONDS = 11;

export const RemotionRoot: React.FC = () => (
	<>
		<Composition
			id="NewsReel"
			component={NewsReel}
			durationInFrames={FPS * REEL_SECONDS}
			fps={FPS}
			width={1080}
			height={1920}
			defaultProps={DEFAULT_PROPS as NewsReelProps}
		/>
		<Composition
			id="CarouselReel"
			component={CarouselReel}
			durationInFrames={FPS * 10}
			fps={FPS}
			width={1080}
			height={1920}
			defaultProps={CAROUSEL_DEFAULTS as CarouselProps}
			// Length follows the voice: the sum of every slide's frames.
			calculateMetadata={({ props }) => ({
				durationInFrames: Math.max(1, props.slides.reduce((n, s) => n + s.frames, 0)),
			})}
		/>
	</>
);
