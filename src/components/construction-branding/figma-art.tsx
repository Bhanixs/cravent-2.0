import type { CSSProperties, ReactNode } from "react";
import { CONSTRUCTION_ASSET_BASE } from "./data";
import {
  FIGMA_ASSET_BASE,
  figmaAssets,
  pitchLayers,
  rocketLayers,
  type Layer,
} from "./figma-assets";
import { IllustrationMotion, RocketMotion } from "@/components/service-motion/illustrations";

function Layers({ layers }: { layers: readonly Layer[] }) {
  return layers.map(([file, top, right, bottom, left, mask]) => {
    const style: CSSProperties = {
      inset: `${top}% ${right}% ${bottom}% ${left}%`,
      ...(mask
        ? {
            maskImage: `url(${FIGMA_ASSET_BASE}/${mask})`,
            maskMode: "luminance",
            maskSize: "100% 100%",
          }
        : {}),
    };
    return (
      <div className="art-layer absolute" key={`${file}-${top}-${left}`} style={style}>
        <img
          decoding="async"
          loading="lazy"
          src={`${FIGMA_ASSET_BASE}/${file}`}
          alt=""
          className="fill-image"
        />
      </div>
    );
  });
}

function ArtGroup({ className, children }: { className: string; children: ReactNode }) {
  return <div className={`art-group ${className}`}>{children}</div>;
}

export function HeroArt() {
  return (
    <IllustrationMotion className="hero-art">
      <ArtGroup className="hero-drift">
        <img
          decoding="async"
          src={`${CONSTRUCTION_ASSET_BASE}/hero.webp`}
          alt=""
          width={440}
          height={425}
          className="fill-image"
          loading="eager"
          fetchPriority="high"
        />
      </ArtGroup>
    </IllustrationMotion>
  );
}

export function PitchArt() {
  return (
    <IllustrationMotion className="pitch-art">
      <Layers layers={pitchLayers.slice(0, 4)} />
      <ArtGroup className="pitch-window">
        <Layers layers={pitchLayers.slice(4, 8)} />
      </ArtGroup>
      <ArtGroup className="pitch-tile">
        <Layers layers={pitchLayers.slice(8, 9)} />
      </ArtGroup>
      <ArtGroup className="pitch-person">
        <Layers layers={pitchLayers.slice(9)} />
      </ArtGroup>
    </IllustrationMotion>
  );
}

export function RocketArt() {
  return (
    <RocketMotion>
      <div className="rocket-body">
        <Layers layers={rocketLayers} />
      </div>
      <img
        decoding="async"
        loading="lazy"
        className="rocket-smoke"
        src={figmaAssets.smoke}
        alt=""
        width={152}
        height={58}
      />
    </RocketMotion>
  );
}

const commentLayers = [
  [figmaAssets.commentCard, 117, 82, 159, 107],
  [figmaAssets.commentDot1, 124.46, 87.9, 7.75, 7.78],
  [figmaAssets.commentDot2, 134.28, 87.9, 7.73, 7.78],
  [figmaAssets.commentDot3, 144.17, 87.9, 7.75, 7.78],
  [figmaAssets.commentLabel, 130, 110, 22.15, 8.06],
  [figmaAssets.commentBadge, 156.95, 110.14, 7.6, 7.92],
  [figmaAssets.commentLine1, 163.41, 133.1, 87.74, 1.87],
  [figmaAssets.commentLine2, 163.41, 141.88, 87.74, 1.87],
  [figmaAssets.commentLine3, 163.41, 150.58, 32.69, 1.87],
  [figmaAssets.commentAvatar, 130.07, 131.73, 25.59, 25.69],
  [figmaAssets.commentRight, 241.32, 67.49, 105.14, 49.33],
  [figmaAssets.commentStars, 270.32, 86.49, 40, 10],
  [figmaAssets.commentLeft, 24.48, 100.86, 105.14, 49.43],
  [figmaAssets.commentStars, 50.48, 119.86, 40, 10],
] as const;

export function CommentsArt() {
  const layers = commentLayers.map<Layer>(([file, x, y, width, height]) => [
    file,
    y / 2.45,
    (402 - x - width) / 4.02,
    (245 - y - height) / 2.45,
    x / 4.02,
  ]);

  return (
    <IllustrationMotion className="comments-art">
      <ArtGroup className="comments-window">
        <Layers layers={layers.slice(0, 10)} />
      </ArtGroup>
      <ArtGroup className="comments-reply comments-reply-right">
        <Layers layers={layers.slice(10, 12)} />
      </ArtGroup>
      <ArtGroup className="comments-reply comments-reply-left">
        <Layers layers={layers.slice(12)} />
      </ArtGroup>
    </IllustrationMotion>
  );
}
