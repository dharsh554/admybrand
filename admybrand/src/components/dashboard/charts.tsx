"use client";

import React, { useState } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ChartContainerProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  actions?: React.ReactNode;
}

function ChartContainer({ title, children, className, actions }: ChartContainerProps) {
  return (
    <div className={cn(
      "rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900",
      className
    )}>
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          {title}
        </h3>
        {actions}
      </div>
      {children}
    </div>
  );
}

interface LineChartProps {
  data: Array<{ date: string; revenue: number; users: number }>;
}

export function CustomLineChart({ data }: LineChartProps) {
  const [activeMetric, setActiveMetric] = useState<"revenue" | "users">("revenue");

  return (
    <ChartContainer
      title="Performance Overview"
      actions={
        <div className="flex gap-2">
          <Button
            size="sm"
            variant={activeMetric === "revenue" ? "default" : "outline"}
            onClick={() => setActiveMetric("revenue")}
          >
            Revenue
          </Button>
          <Button
            size="sm"
            variant={activeMetric === "users" ? "default" : "outline"}
            onClick={() => setActiveMetric("users")}
          >
            Users
          </Button>
        </div>
      }
    >
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis 
              dataKey="date" 
              className="text-xs text-gray-500"
              tickFormatter={(value) => new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
            />
            <YAxis className="text-xs text-gray-500" />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgb(31 41 55)",
                border: "1px solid rgb(75 85 99)",
                borderRadius: "8px",
                color: "white",
              }}
              formatter={(value: number, name: string) => [
                activeMetric === "revenue" ? `$${value.toLocaleString()}` : value.toLocaleString(),
                name === "revenue" ? "Revenue" : "Users"
              ]}
              labelFormatter={(label) => new Date(label).toLocaleDateString()}
            />
            <Line
              type="monotone"
              dataKey={activeMetric}
              stroke="#0ea5e9"
              strokeWidth={3}
              dot={{ fill: "#0ea5e9", strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: "#0ea5e9", strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </ChartContainer>
  );
}

interface BarChartProps {
  data: Array<{ name: string; value: number }>;
}

export function CustomBarChart({ data }: BarChartProps) {
  return (
    <ChartContainer title="Monthly Performance">
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis dataKey="name" className="text-xs text-gray-500" />
            <YAxis className="text-xs text-gray-500" />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgb(31 41 55)",
                border: "1px solid rgb(75 85 99)",
                borderRadius: "8px",
                color: "white",
              }}
              formatter={(value: number) => [`$${value.toLocaleString()}`, "Revenue"]}
            />
            <Bar 
              dataKey="value" 
              fill="#0ea5e9"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartContainer>
  );
}

interface PieChartProps {
  data: Array<{ name: string; value: number; color: string }>;
}

export function CustomPieChart({ data }: PieChartProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <ChartContainer title="Traffic Sources">
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={2}
              dataKey="value"
              onMouseEnter={(_, index) => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.color}
                  stroke={activeIndex === index ? "#fff" : "none"}
                  strokeWidth={activeIndex === index ? 2 : 0}
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "rgb(31 41 55)",
                border: "1px solid rgb(75 85 99)",
                borderRadius: "8px",
                color: "white",
              }}
              formatter={(value: number) => [`${value}%`, "Share"]}
            />
            <Legend 
              verticalAlign="bottom" 
              height={36}
              formatter={(value, entry) => (
                <span style={{ color: entry.color }}>{value}</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </ChartContainer>
  );
}

interface ChartsGridProps {
  lineData: Array<{ date: string; revenue: number; users: number }>;
  barData: Array<{ name: string; value: number }>;
  pieData: Array<{ name: string; value: number; color: string }>;
}

export function ChartsGrid({ lineData, barData, pieData }: ChartsGridProps) {
  return (
    <div className="space-y-6">
      {/* Line Chart - Full Width */}
      <CustomLineChart data={lineData} />
      
      {/* Bar and Pie Charts - Side by Side on Desktop */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <CustomBarChart data={barData} />
        <CustomPieChart data={pieData} />
      </div>
    </div>
  );
}