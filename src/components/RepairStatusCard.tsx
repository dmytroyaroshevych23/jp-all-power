'use client';
import { ChevronRight, Wrench } from 'lucide-react';
import { getStatusBadge } from '@/lib/utils';

export interface Repair {
  id: string;
  product: string;
  status: string;
  date: string;
  progress: number; // 1–7
}

interface RepairStatusCardProps {
  repair: Repair;
  onDetail?: (repair: Repair) => void;
}

const STEP_LABELS = [
  'รับงาน',
  'ตรวจสอบ',
  'เสนอราคา',
  'ซ่อม',
  'ทดสอบ',
  'พร้อมส่ง',
  'ส่งคืน',
];

const BADGE_COLORS: Record<string, { bg: string; text: string }> = {
  'badge-gray': { bg: '#F1F5F9', text: '#64748B' },
  'badge-blue': { bg: '#EEF4FF', text: '#0057D9' },
  'badge-orange': { bg: '#FEF3C7', text: '#D97706' },
  'badge-green': { bg: '#E8FFF2', text: '#00A857' },
};

export default function RepairStatusCard({
  repair,
  onDetail,
}: RepairStatusCardProps) {
  const { label: statusLabel, color: statusColor } = getStatusBadge(repair.status);
  const badgeStyle = BADGE_COLORS[statusColor] ?? BADGE_COLORS['badge-gray'];
  const totalSteps = STEP_LABELS.length;
  const currentStep = Math.min(Math.max(repair.progress, 1), totalSteps);

  return (
    <div
      style={{
        background: 'white',
        borderRadius: 14,
        boxShadow: '0 2px 10px rgba(0,0,0,0.07)',
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        fontFamily: "'Sarabun', sans-serif",
      }}
    >
      {/* หัวการ์ด: ไอคอน + รหัส + วันที่ + badge */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
        {/* ไอคอน */}
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 10,
            background: '#E6F0FF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <Wrench size={20} color="#0057D9" strokeWidth={2} />
        </div>

        {/* ข้อมูลหลัก */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
            <span
              style={{
                fontSize: 12,
                color: '#94A3B8',
                fontWeight: 500,
              }}
            >
              รหัส {repair.id}
            </span>
            {/* Status Badge */}
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                borderRadius: 20,
                padding: '2px 10px',
                background: badgeStyle.bg,
                color: badgeStyle.text,
                whiteSpace: 'nowrap',
              }}
            >
              {statusLabel}
            </span>
          </div>

          {/* ชื่อสินค้า */}
          <p
            style={{
              margin: '3px 0 2px',
              fontSize: 14,
              fontWeight: 700,
              color: '#0F172A',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {repair.product}
          </p>

          {/* วันที่ */}
          <span style={{ fontSize: 12, color: '#94A3B8' }}>
            วันที่รับงาน: {repair.date}
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div>
        {/* Step dots + connectors */}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          {STEP_LABELS.map((label, idx) => {
            const stepNum = idx + 1;
            const done = stepNum < currentStep;
            const active = stepNum === currentStep;
            const dotColor = done || active ? '#0057D9' : '#E2E8F0';

            return (
              <div
                key={label}
                style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}
              >
                {/* Connector line before (skip first) */}
                {idx > 0 && (
                  <div
                    style={{
                      position: 'absolute',
                      left: '-50%',
                      top: 7,
                      width: '100%',
                      height: 3,
                      background: done ? '#0057D9' : '#E2E8F0',
                      zIndex: 0,
                    }}
                  />
                )}
                {/* Dot */}
                <div
                  style={{
                    width: active ? 16 : 14,
                    height: active ? 16 : 14,
                    borderRadius: '50%',
                    background: dotColor,
                    border: active ? '3px solid #0057D9' : 'none',
                    outline: active ? '2px solid #E0ECFF' : 'none',
                    zIndex: 1,
                    position: 'relative',
                    flexShrink: 0,
                    boxSizing: 'border-box',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {done && (
                    <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                      <path
                        d="M1.5 4L3 5.5L6.5 2"
                        stroke="white"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Step labels (แสดงเฉพาะจุดเริ่ม กลาง ปลาย เพื่อประหยัดพื้นที่) */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
          <span style={{ fontSize: 10, color: '#94A3B8' }}>{STEP_LABELS[0]}</span>
          <span
            style={{
              fontSize: 10,
              color: '#0057D9',
              fontWeight: 600,
            }}
          >
            {STEP_LABELS[currentStep - 1]}
          </span>
          <span style={{ fontSize: 10, color: '#94A3B8' }}>{STEP_LABELS[totalSteps - 1]}</span>
        </div>
      </div>

      {/* ปุ่มดูรายละเอียด */}
      <button
        onClick={() => onDetail?.(repair)}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 4,
          background: 'white',
          color: '#0057D9',
          border: '1.5px solid #0057D9',
          borderRadius: 8,
          padding: '8px 0',
          fontSize: 13,
          fontWeight: 600,
          cursor: 'pointer',
          width: '100%',
          fontFamily: "'Sarabun', sans-serif",
          transition: 'background 0.2s ease',
        }}
      >
        ดูรายละเอียด
        <ChevronRight size={15} strokeWidth={2.5} />
      </button>
    </div>
  );
}
