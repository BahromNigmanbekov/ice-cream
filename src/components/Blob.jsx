// The white shapes that sit behind each scoop. Three silhouettes, cycled by
// position so neighbouring cards never repeat: a four-lobe cloud, a plain
// circle, and an eight-point burst.

const PATHS = [
  // cloud / four lobes
  "M50 8c11.6 0 21 7.5 23.4 17.6C83.5 28 91 37.4 91 49s-7.5 21-17.6 23.4C71 82.5 61.6 90 50 90S29 82.5 26.6 72.4C16.5 70 9 60.6 9 49s7.5-21 17.6-23.4C29 15.5 38.4 8 50 8z",
  // circle
  "M50 6a44 44 0 1 1 0 88 44 44 0 0 1 0-88z",
  // burst
  "M50 4l9.9 12.2 15-5.4-1.2 15.9 15.6 3.3-9.6 12.7 12.5 9.9-14.4 6.9 5.3 15.1-15.8-1.4-3.2 15.7L51.4 84 41.6 96.4 34.6 82l-15 5.4 1.3-15.9L5.3 68.2l9.6-12.7L2.4 45.6l14.4-6.9-5.3-15.1 15.8 1.4L30.5 9.3 43.2 18 50 4z",
];

export default function Blob({ index = 0, className = "", color = "var(--paper)" }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
      preserveAspectRatio="xMidYMid meet"
    >
      <path d={PATHS[index % PATHS.length]} fill={color} />
    </svg>
  );
}

export const BLOB_COUNT = PATHS.length;
