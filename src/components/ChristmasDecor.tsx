import { useMemo } from 'react';

/** Shows decorations from 1 Dec to 6 Jan only, so you never have to remember to remove them. */
function isFestiveSeason() {
  const now = new Date();
  const month = now.getMonth(); // 0 = Jan, 11 = Dec
  return month === 11 || (month === 0 && now.getDate() <= 6);
}

const BULB_COLORS = ['#ef4444', '#22c55e', '#f59e0b', '#3b82f6'];

const STYLES = `
@keyframes xmas-fall {
  0%   { transform: translate3d(0, -10vh, 0) rotate(0deg); }
  100% { transform: translate3d(var(--xmas-drift), 110vh, 0) rotate(360deg); }
}
@keyframes xmas-twinkle {
  0%, 100% { opacity: 1;   filter: brightness(1.15); }
  50%      { opacity: 0.45; filter: brightness(0.8); }
}
.xmas-flake { position: absolute; top: 0; animation: xmas-fall linear infinite; will-change: transform; }
.xmas-bulb  { animation: xmas-twinkle 1.6s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) {
  .xmas-snow  { display: none; }
  .xmas-bulb  { animation: none; }
}
`;

/** Gentle snowfall overlay. Purely visual: never blocks clicks or screen readers. */
export function Snowfall({ count = 35 }: { count?: number }) {
  const flakes = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        left: Math.random() * 100,
        size: 10 + Math.random() * 10,
        duration: 9 + Math.random() * 10,
        delay: -Math.random() * 19, // negative = already mid-fall on load
        drift: (Math.random() - 0.5) * 80,
        opacity: 0.35 + Math.random() * 0.45,
      })),
    [count],
  );

  if (!isFestiveSeason()) return null;

  return (
    <>
      <style>{STYLES}</style>
      <div
        aria-hidden="true"
        className="xmas-snow pointer-events-none fixed inset-0 overflow-hidden z-40"
      >
        {flakes.map((f, i) => (
          <span
            key={i}
            className="xmas-flake select-none"
            style={{
              left: `${f.left}%`,
              fontSize: f.size,
              opacity: f.opacity,
              color: '#93c5fd',
              animationDuration: `${f.duration}s`,
              animationDelay: `${f.delay}s`,
              ['--xmas-drift' as string]: `${f.drift}px`,
            }}
          >
            ❄
          </span>
        ))}
      </div>
    </>
  );
}

/** A string of twinkling fairy lights. Put it inside a `relative` container (e.g. the header). */
export function ChristmasLights({ bulbs = 28 }: { bulbs?: number }) {
  if (!isFestiveSeason()) return null;

  return (
    <>
      <style>{STYLES}</style>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 right-0 -bottom-2 h-4 overflow-hidden"
      >
        {/* the wire */}
        <div className="absolute top-1 left-0 right-0 h-px bg-emerald-900/30" />
        <div className="flex justify-between px-2">
          {Array.from({ length: bulbs }, (_, i) => {
            const color = BULB_COLORS[i % BULB_COLORS.length];
            return (
              <div key={i} className="flex flex-col items-center">
                <span className="block w-1 h-1 bg-emerald-900/50 rounded-sm" />
                <span
                  className="xmas-bulb block w-2 h-2.5 rounded-full"
                  style={{
                    backgroundColor: color,
                    boxShadow: `0 0 6px ${color}`,
                    animationDelay: `${(i % 4) * 0.4}s`,
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}