import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  return `฿${price.toLocaleString("th-TH")}`;
}

export function getHealthColor(health: number): string {
  if (health >= 71) return "text-green-500";
  if (health >= 41) return "text-yellow-500";
  return "text-red-500";
}

export function getHealthLabel(health: number): string {
  if (health >= 71) return "สุขภาพดี";
  if (health >= 41) return "ควรตรวจสอบ";
  return "ควรเปลี่ยน";
}

export function getHealthBgColor(health: number): string {
  if (health >= 71) return "#00A857";
  if (health >= 41) return "#F59E0B";
  return "#DC2626";
}

export function getStatusBadge(statusCode: string): { label: string; color: string } {
  const map: Record<string, { label: string; color: string }> = {
    received: { label: "รับงานแล้ว", color: "badge-gray" },
    inspecting: { label: "กำลังตรวจสอบ", color: "badge-blue" },
    quote: { label: "เสนอราคา", color: "badge-orange" },
    approved: { label: "อนุมัติแล้ว", color: "badge-green" },
    repairing: { label: "กำลังซ่อม", color: "badge-blue" },
    testing: { label: "ทดสอบ", color: "badge-blue" },
    ready: { label: "พร้อมส่งมอบ", color: "badge-green" },
    delivered: { label: "ส่งคืนแล้ว", color: "badge-gray" },
  };
  return map[statusCode] || { label: statusCode, color: "badge-gray" };
}

export function getRepairProgress(progress: number): { label: string; pct: number } {
  const steps = [
    "รับงานแล้ว",
    "กำลังตรวจสอบ",
    "เสนอราคา",
    "กำลังซ่อม",
    "ทดสอบ",
    "พร้อมส่งมอบ",
    "ส่งคืนแล้ว",
  ];
  return {
    label: steps[progress - 1] || "",
    pct: Math.round(((progress - 1) / (steps.length - 1)) * 100),
  };
}
