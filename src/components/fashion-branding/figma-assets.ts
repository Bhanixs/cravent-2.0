// Layer order and geometry from Branding’s Figma export.
export type Layer = readonly [file: string, top: number, right: number, bottom: number, left: number, mask?: string];

export const pitchLayers = [
  ["3d90f0c8f91ba584.svg", 42.93, 41.72, 19.7, 2.5],
  ["1ca983b21dc8667f.svg", 44.99, 92.2, 52.31, 5.11],
  ["8589a882b986dded.svg", 44.99, 88.72, 52.31, 8.58],
  ["ba81c17cfa48a569.svg", 44.99, 85.27, 52.31, 12.04],
  ["38efe60a00be2f88.svg", 16.4403, 2.4992, 46.1914, 41.7187],
  ["84c17a7923abf34f.svg", 18.5035, 52.9593, 78.8058, 44.3479],
  ["c36f8bd50db18c3e.svg", 18.5035, 49.5006, 78.8058, 47.8067],
  ["84ed23c27cfbfd10.svg", 18.5035, 46.0418, 78.8058, 51.2599],
  ["766e59c7c05be1e7.svg", 27.91, 15.52, 50.38, 62.8],
  ["79e676894b612b69.svg", 77.6, 72.76, 17.26, 20.73],
  ["04f6c95143484924.svg", 77.6, 75.4, 16.44, 18.47],
  ["a39d066963ee02ab.svg", 77.62, 77.79, 16.81, 16.21],
  ["c26a7c5619a5f0f7.svg", 77.6, 80.19, 17.35, 14.06],
  ["f672d21274121c5c.svg", 64.46, 78.07, 20.09, 7.28],
  ["885a77d62d2a5870.svg", 43.79, 29.83, 19.92, 32.77],
  ["b98e73b4f2af775c.svg", 35.84, 62.94, 29.22, 15.95],
  ["3da144d75cb06bf7.svg", 55.4, 49.83, 36.95, 44.37],
] as const satisfies readonly Layer[];

export const rocketLayers = [
  ["f0b96a15031a5213.svg", 0, 25.25, 0.28, 25.25],
  ["275e8e2ff834b88a.svg", 59.16, 60.64, 0.28, 25.25],
  ["29bebf9575eb5c10.svg", 58.46, 25.25, 0.28, 60.64],
  ["53d66fd96d6fb03b.svg", 66.05, 46.61, 1.67, 45.61],
  ["4f3ab2f506b7f59d.svg", 29.66, 44.55, 56.5, 43.25],
] as const satisfies readonly Layer[];

export const assets = {
  spiralLeft: "/assets/fashion-branding/62d93a137358940f.svg",
  spiralRight: "/assets/fashion-branding/58846c2480e36a2e.svg",
  strategy: "/assets/fashion-branding/0662b8763fb4436e.svg",
  identity: "/assets/fashion-branding/3011901e7a4d4be3.svg",
  understand: "/assets/fashion-branding/07e6af609d92c215.png",
  smoke: "/assets/fashion-branding/13f5678dc7cfed22.svg",
  commentCard: "/assets/fashion-branding/6a589f6996058b0b.svg",
  commentDot1: "/assets/fashion-branding/130d483029ac03e5.svg",
  commentDot2: "/assets/fashion-branding/1e57cc30512bad97.svg",
  commentDot3: "/assets/fashion-branding/d33353e77d7b6ed8.svg",
  commentLabel: "/assets/fashion-branding/9e5b58ddddbf8320.svg",
  commentBadge: "/assets/fashion-branding/5cdd555f113fc63d.svg",
  commentLine1: "/assets/fashion-branding/23a6e011e9d563a5.svg",
  commentLine2: "/assets/fashion-branding/5f1956207703fdca.svg",
  commentLine3: "/assets/fashion-branding/7bd9dbb58488f8f6.svg",
  commentAvatar: "/assets/fashion-branding/cc6fe82fa114074a.svg",
  commentRight: "/assets/fashion-branding/b7350fc1ee854c3d.svg",
  commentLeft: "/assets/fashion-branding/5f9f10c2474ef0a7.svg",
  commentStars: "/assets/fashion-branding/7abe52e20e85c212.svg",
} as const;
