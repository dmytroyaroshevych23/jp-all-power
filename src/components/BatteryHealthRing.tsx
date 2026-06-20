'use client';
import { getHealthBgColor, getHealthLabel } from '@/lib/utils';

interface BatteryHealthRingProps {
  health: number; // 0–100
  size?: number;  // default 120
}

export default function BatteryHealthRing({
  health,
  size = 120,
}: BatteryHealthRingProps) {
  const clampedHealth = Math.min(100, Math.max(0, health));
  const color = getHealthBgColor(clampedHealth);
  const label = getHealthLabel(clampedHealth);

  // SVG circle geometry
  const strokeWidth = size * 0.09; // ~9% of size
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  // Arc starts at top (rotate -90deg). Full circle = 100%
  const dashOffset = circumference - (clampedHealth / 100) * circumference;

  // Font sizes relative to ring size
  const pctFontSize = size * 0.22;
  const labelFontSize = size * 0.095;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8,
        fontFamily: "'Sarabun', sans-serif",
      }}
    >
      {/* SVG Ring */}
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        aria-label={`สุขภาพแบตเตอรี่ ${clampedHealth}%`}
        role="img"
      >
        {/* Background track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#F0F0F4"
          strokeWidth={strokeWidth}
        />

        {/* Progress arc */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ transition: 'stroke-dashoffset 0.6s ease, stroke 0.4s ease' }}
        />

        {/* เปอร์เซ็นต์ตรงกลาง */}
        <text
          x="50%"
          y="50%"
          dominantBaseline="central"
          textAnchor="middle"
          fontSize={pctFontSize}
          fontWeight={800}
          fill={color}
          fontFamily="'Inter', 'Sarabun', sans-serif"
        >
          {clampedHealth}%
        </text>
      </svg>

      {/* ป้ายสถานะ */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 5,
          background: `${color}18`,
          borderRadius: 20,
          padding: '4px 14px',
        }}
      >
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: color,
            flexShrink: 0,
          }}
        />
        <span
          style={{
            fontSize: labelFontSize,
            fontWeight: 700,
            color: color,
          }}
        >
          {label}
        </span>
      </div>
    </div>
  );
}
