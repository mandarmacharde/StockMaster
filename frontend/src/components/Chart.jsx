export default function Chart({ width = 600, height = 200, data = [] }) {
  const pad = 10;
  const xs = data.map((d) => d.x);
  const ys = data.map((d) => d.y);
  const minX = 0; const maxX = data.length - 1;
  const minY = 0; const maxY = Math.max(...ys, 1);
  const sx = (i) => pad + (i - minX) * ((width - 2 * pad) / Math.max(maxX - minX, 1));
  const sy = (v) => height - pad - (v - minY) * ((height - 2 * pad) / Math.max(maxY - minY, 1));
  const path = data.map((d, i) => `${i === 0 ? "M" : "L"}${sx(i)},${sy(d.y)}`).join(" ");
  return (
    <svg width={width} height={height} className="bg-white rounded border">
      <path d={path} fill="none" stroke="#2563eb" strokeWidth="2" />
      {data.map((d, i) => (
        <circle key={i} cx={sx(i)} cy={sy(d.y)} r={3} fill="#2563eb" />
      ))}
    </svg>
  );
}
