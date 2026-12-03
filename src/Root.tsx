import React from "react";
import { Composition } from "remotion";
import { AmulTeaser, TEASER_FRAMES } from "./AmulTeaser";
import { MuskTeaser, MUSK_FRAMES } from "./v2/MuskTeaser";
import { MuskTeaserV2, MUSK2_FRAMES } from "./v2/MuskTeaserV2";
import { MuskTeaserV3, MUSK3_FRAMES } from "./v2/MuskTeaserV3";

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
    <Composition id="MuskTeaser" component={MuskTeaser} durationInFrames={MUSK_FRAMES} fps={24} width={1080} height={1920} />
    <Composition
      id="MuskTeaserSafe"
      component={MuskTeaser}
      durationInFrames={MUSK_FRAMES}
      fps={24}
      width={1080}
      height={1920}
      defaultProps={{ showSafe: true }}
    />
    <Composition id="MuskTeaserV2" component={MuskTeaserV2} durationInFrames={MUSK2_FRAMES} fps={24} width={1080} height={1920} />
    <Composition id="MuskTeaserV2Safe" component={MuskTeaserV2} durationInFrames={MUSK2_FRAMES} fps={24} width={1080} height={1920} defaultProps={{ showSafe: true }} />
    <Composition id="MuskTeaserV3" component={MuskTeaserV3} durationInFrames={MUSK3_FRAMES} fps={24} width={1080} height={1920} />
    <Composition id="MuskTeaserV3Safe" component={MuskTeaserV3} durationInFrames={MUSK3_FRAMES} fps={24} width={1080} height={1920} defaultProps={{ showSafe: true }} />
  </>
);
