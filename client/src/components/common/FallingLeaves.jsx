import { useMemo } from 'react';

const COLORS = ['#ff6b6b', '#ff8a4a', '#ffd93d', '#e05555', '#ffa05e'];
const LEAF_COUNT = 20;

export default function FallingLeaves({ contained = false }) {
  const leaves = useMemo(() =>
    Array.from({ length: LEAF_COUNT }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 8 + Math.random() * 12,
      delay: Math.random() * 14,
      duration: 12 + Math.random() * 10,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    })),
  []);

  return (
    <div className={`${contained ? 'absolute inset-0 z-0' : 'fixed inset-0 z-40'} pointer-events-none overflow-hidden`}>
      {leaves.map((leaf) => (
        <div
          key={leaf.id}
          className="leaf"
          style={{
            left: `${leaf.left}%`,
            width: leaf.size,
            height: leaf.size * 1.3,
            background: leaf.color,
            animation: `leaf-fall ${leaf.duration}s linear ${leaf.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
