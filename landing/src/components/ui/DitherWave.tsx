import foamField from "@/assets/wave-foam.png";
import seaField from "@/assets/wave-sea.png";

const WIDTH = 1920;

const HEIGHT = 320;

const LAYERS = [
  { name: "foam", field: foamField },
  { name: "sea", field: seaField },
];

function WaveLayer({ name, field }: { name: string; field: string }) {
  const id = `wave-${name}`;

  return (
    <svg
      className={`dither-wave-layer dither-wave-${name}`}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMidYMax slice"
    >
      <defs>
        <linearGradient
          id={`${id}-tone`}
          x1="0"
          y1="40"
          x2="0"
          y2={HEIGHT}
          gradientUnits="userSpaceOnUse"
        >
          <stop className="dither-wave-crest" offset="0" />
          <stop className="dither-wave-body" offset="0.55" />
          <stop className="dither-wave-fade" offset="1" />
        </linearGradient>
        <pattern
          id={`${id}-dots`}
          width="4"
          height="4"
          patternUnits="userSpaceOnUse"
        >
          <rect width="2" height="2" fill="white" />
        </pattern>
        <mask
          id={`${id}-grid`}
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width={WIDTH}
          height={HEIGHT}
        >
          <rect
            width={WIDTH}
            height={HEIGHT}
            fill={`url(#${id}-dots)`}
            shapeRendering="crispEdges"
          />
        </mask>
        <mask
          id={`${id}-mask`}
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width={WIDTH}
          height={HEIGHT}
        >
          <image
            href={field}
            width={WIDTH}
            height={HEIGHT}
            preserveAspectRatio="none"
            mask={`url(#${id}-grid)`}
            style={{ imageRendering: "pixelated" }}
          />
        </mask>
      </defs>
      <rect
        width={WIDTH}
        height={HEIGHT}
        fill={`url(#${id}-tone)`}
        mask={`url(#${id}-mask)`}
      />
    </svg>
  );
}

export default function DitherWave() {
  return (
    <div className="dither-wave" aria-hidden="true">
      {LAYERS.map((layer) => (
        <WaveLayer key={layer.name} {...layer} />
      ))}
    </div>
  );
}
