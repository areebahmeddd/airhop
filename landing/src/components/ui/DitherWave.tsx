const SWELL =
  "M-200 480V130C100 124 360 186 620 220C820 246 1000 226 1180 182C1360 138 1480 82 1650 76C1810 70 1960 96 2120 120V480Z";

const WIDTH = 1920;

const HEIGHT = 320;

const BLUR = 24;

const BLUR_REACH = BLUR * 3;

const LAYERS = [
  { name: "foam", seed: 23, lift: -28 },
  { name: "sea", seed: 11, lift: 0 },
];

function WaveLayer({ name, seed, lift }: { name: string; seed: number; lift: number }) {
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
        <pattern id={`${id}-dots`} width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="2" height="2" fill="white" />
        </pattern>
        <filter
          id={`${id}-dither`}
          filterUnits="userSpaceOnUse"
          x={-BLUR_REACH}
          y={-BLUR_REACH}
          width={WIDTH + BLUR_REACH * 2}
          height={HEIGHT + BLUR_REACH * 2}
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur in="SourceAlpha" stdDeviation={BLUR} result="blur" />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.21"
            numOctaves={1}
            seed={seed}
            result="noise"
          />
          <feColorMatrix
            in="noise"
            type="matrix"
            values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.7 0 0 0 -0.35"
            result="grain"
          />
          <feComposite
            in="blur"
            in2="grain"
            operator="arithmetic"
            k1="0"
            k2="1"
            k3="1"
            k4="-1"
            result="sum"
          />
          <feComponentTransfer in="sum">
            <feFuncA type="linear" slope="60" intercept="0" />
          </feComponentTransfer>
        </filter>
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
          style={{ maskType: "alpha" }}
        >
          <g mask={`url(#${id}-grid)`}>
            <path
              d={SWELL}
              transform={`translate(0 ${lift})`}
              filter={`url(#${id}-dither)`}
              fill="white"
            />
          </g>
        </mask>
      </defs>
      <rect width={WIDTH} height={HEIGHT} fill={`url(#${id}-tone)`} mask={`url(#${id}-mask)`} />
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
