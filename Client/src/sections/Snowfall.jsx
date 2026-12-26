export default function Snowfall() {
  const snowflakes = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left: `${(i * 37) % 100}%`,
    size: `${6 + (i % 5) * 2}px`,
    duration: `${10 + (i % 12)}s`,
    delay: `${-(i % 15)}s`,
    opacity: 0.3 + (i % 5) * 0.12,
  }));

  return (
    <div className="snowfall" aria-hidden="true">
      {snowflakes.map((snow) => (
        <span
          key={snow.id}
          className="snowflake"
          style={{
            left: snow.left,
            fontSize: snow.size,
            animationDuration: snow.duration,
            animationDelay: snow.delay,
            opacity: snow.opacity,
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
}