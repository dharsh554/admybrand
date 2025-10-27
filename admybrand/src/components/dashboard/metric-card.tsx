"use client";

import React from "react";
import { TrendingUp, TrendingDown, DollarSign, Users, Target, Percent } from "lucide-react";
import { cn, formatNumber, formatCurrency, formatPercentage } from "@/lib/utils";

interface MetricCardProps {
  title: string;
  value: number;
  change: number;
  trend: "up" | "down";
  type: "currency" | "number" | "percentage";
  icon?: React.ReactNode;
  className?: string;
}

// Icon mapping for different metric types
// const iconMap = {
//   revenue: DollarSign,
//   users: Users,
//   conversions: Target,
//   growth: Percent,
// };

export function MetricCard({ 
  title, 
  value, 
  change, 
  trend, 
  type, 
  icon,
  className 
}: MetricCardProps) {
  const formatValue = (val: number) => {
    switch (type) {
      case "currency":
        return formatCurrency(val);
      case "percentage":
        return `${val}%`;
      default:
        return formatNumber(val);
    }
  };

  const TrendIcon = trend === "up" ? TrendingUp : TrendingDown;
  const trendColor = trend === "up" ? "text-success-600" : "text-error-600";
  const trendBg = trend === "up" ? "bg-success-50 dark:bg-success-900/20" : "bg-error-50 dark:bg-error-900/20";

  return (
    <div className={cn(
      "rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md dark:border-gray-800 dark:bg-gray-900",
      className
    )}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {icon && (
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50 text-primary-600 dark:bg-primary-900/20 dark:text-primary-400">
              {icon}
            </div>
          )}
          <div>
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
              {title}
            </p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {formatValue(value)}
            </p>
          </div>
        </div>
        
        <div className={cn(
          "flex items-center gap-1 rounded-full px-2 py-1 text-sm font-medium",
          trendBg,
          trendColor
        )}>
          <TrendIcon className="h-4 w-4" />
          <span>{formatPercentage(Math.abs(change))}</span>
        </div>
      </div>
      
      <div className="mt-4 flex items-center text-xs text-gray-500 dark:text-gray-400">
        <span>vs. last month</span>
      </div>
    </div>
  );
}

interface MetricCardsProps {
  data: {
    revenue: { value: number; change: number; trend: "up" | "down" };
    users: { value: number; change: number; trend: "up" | "down" };
    conversions: { value: number; change: number; trend: "up" | "down" };
    growth: { value: number; change: number; trend: "up" | "down" };
  };
}

export function MetricCards({ data }: MetricCardsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <MetricCard
        title="Total Revenue"
        value={data.revenue.value}
        change={data.revenue.change}
        trend={data.revenue.trend}
        type="currency"
        icon={<DollarSign className="h-5 w-5" />}
      />
      <MetricCard
        title="Active Users"
        value={data.users.value}
        change={data.users.change}
        trend={data.users.trend}
        type="number"
        icon={<Users className="h-5 w-5" />}
      />
      <MetricCard
        title="Conversions"
        value={data.conversions.value}
        change={data.conversions.change}
        trend={data.conversions.trend}
        type="number"
        icon={<Target className="h-5 w-5" />}
      />
      <MetricCard
        title="Growth Rate"
        value={data.growth.value}
        change={data.growth.change}
        trend={data.growth.trend}
        type="percentage"
        icon={<Percent className="h-5 w-5" />}
      />
    </div>
  );
}