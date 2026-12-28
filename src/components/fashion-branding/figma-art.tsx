import type { CSSProperties, ReactNode } from "react";
import { IllustrationMotion, RocketMotion } from "@/components/service-motion/illustrations";
import { assets, pitchLayers, rocketLayers, type Layer } from "./figma-assets";

function Layers({ layers }: { layers: readonly Layer[] }) {
  return layers.map(([file, top, right, bottom, left, mask]) => {
    const style: CSSProperties = {
      inset: `${top}% ${right}% ${bottom}% ${left}%`,
      ...(mask
        ? {
            maskImage: `url(/assets/fashion-branding/${mask})`,
            maskMode: "luminance",
            maskSize: "100% 100%",
          }
        : {}),
    };
    return (
      <div className="art-layer absolute" key={`${file}-${top}-${left}`} style={style}>
        <img
          loading="lazy"
          decoding="async"
          src={`/assets/fashion-branding/${file}`}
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
        <span className="hero-shape hero-shape-disc" />
        <span className="hero-shape hero-shape-diamond" />
        <span className="hero-shape hero-shape-small-diamond" />
        <span className="hero-shape hero-shape-square" />
        <ArtGroup className="hero-sparks">
          <span className="hero-spark hero-spark-left" />
          <span className="hero-spark hero-spark-right" />
        </ArtGroup>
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
        loading="lazy"
        decoding="async"
        className="rocket-smoke"
        src={assets.smoke}
        alt=""
        width={152}
        height={58}
      />
    </RocketMotion>
  );
}

const commentLayers = [
  [assets.commentCard, 117, 82, 159, 107],
  [assets.commentDot1, 124.46, 87.9, 7.75, 7.78],
  [assets.commentDot2, 134.28, 87.9, 7.73, 7.78],
  [assets.commentDot3, 144.17, 87.9, 7.75, 7.78],
  [assets.commentLabel, 130, 110, 22.15, 8.06],
  [assets.commentBadge, 156.95, 110.14, 7.6, 7.92],
  [assets.commentLine1, 163.41, 133.1, 87.74, 1.87],
  [assets.commentLine2, 163.41, 141.88, 87.74, 1.87],
  [assets.commentLine3, 163.41, 150.58, 32.69, 1.87],
  [assets.commentAvatar, 130.07, 131.73, 25.59, 25.69],
  [assets.commentRight, 241.32, 67.49, 105.14, 49.33],
  [assets.commentStars, 270.32, 86.49, 40, 10],
  [assets.commentLeft, 24.48, 100.86, 105.14, 49.43],
  [assets.commentStars, 50.48, 119.86, 40, 10],
] as const;

export function CommentsArt() {
  const layers = commentLayers.map<Layer>(([src, x, y, width, height]) => [
    src.slice("/assets/fashion-branding/".length),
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
