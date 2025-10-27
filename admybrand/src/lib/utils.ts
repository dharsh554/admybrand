import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + "M";
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + "K";
  }
  return num.toString();
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export function formatPercentage(value: number): string {
  return `${value >= 0 ? "+" : ""}${value.toFixed(1)}%`;
}

export function generateMockData() {
  return {
    metrics: {
      revenue: {
        value: 124500,
        change: 12.5,
        trend: "up" as const,
      },
      users: {
        value: 8420,
        change: -2.3,
        trend: "down" as const,
      },
      conversions: {
        value: 342,
        change: 8.7,
        trend: "up" as const,
      },
      growth: {
        value: 15.8,
        change: 3.2,
        trend: "up" as const,
      },
    },
    chartData: {
      line: Array.from({ length: 30 }, (_, i) => ({
        date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
        revenue: Math.floor(Math.random() * 5000) + 3000,
        users: Math.floor(Math.random() * 500) + 200,
      })),
      bar: [
        { name: "Jan", value: 4000 },
        { name: "Feb", value: 3000 },
        { name: "Mar", value: 5000 },
        { name: "Apr", value: 4500 },
        { name: "May", value: 6000 },
        { name: "Jun", value: 5500 },
      ],
      pie: [
        { name: "Direct", value: 35, color: "#0ea5e9" },
        { name: "Social", value: 25, color: "#a855f7" },
        { name: "Email", value: 20, color: "#22c55e" },
        { name: "Referral", value: 15, color: "#f59e0b" },
        { name: "Other", value: 5, color: "#ef4444" },
      ],
    },
    tableData: Array.from({ length: 100 }, (_, i) => ({
      id: i + 1,
      campaign: `Campaign ${i + 1}`,
      impressions: Math.floor(Math.random() * 100000) + 10000,
      clicks: Math.floor(Math.random() * 5000) + 500,
      conversions: Math.floor(Math.random() * 100) + 10,
      cost: Math.floor(Math.random() * 1000) + 100,
      date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    })),
  };
}