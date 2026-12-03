import React from "react";
import { Composition } from "remotion";
import { AmulTeaser, TEASER_FRAMES } from "./AmulTeaser";

export const FPS = 30;

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="AmulTeaser"
      component={AmulTeaser}
      durationInFrames={TEASER_FRAMES}
      fps={FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="AmulTeaserSafe"
      component={AmulTeaser}
      durationInFrames={TEASER_FRAMES}
      fps={FPS}
      width={1080}
      height={1920}
      defaultProps={{ showSafe: true }}
    />
  </>
);
