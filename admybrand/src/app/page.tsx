"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Sidebar } from "@/components/layout/sidebar";
import { MetricCards } from "@/components/dashboard/metric-card";
import { ChartsGrid } from "@/components/dashboard/charts";
import { DataTable } from "@/components/dashboard/data-table";
import { FloatingActionButton } from "@/components/dashboard/floating-action-button";
import { generateMockData } from "@/lib/utils";
import { cn } from "@/lib/utils";

export default function Dashboard() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Generate mock data
  const mockData = generateMockData();

  const handleExportCSV = () => {
    // CSV export logic would go here
    console.log("Exporting CSV...");
  };

  const handleExportPDF = () => {
    // PDF export logic would go here
    console.log("Exporting PDF...");
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Navbar */}
      <Navbar
        onMobileMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        isMobileMenuOpen={isMobileMenuOpen}
      />

      {/* Sidebar */}
      <Sidebar
        isCollapsed={isSidebarCollapsed}
        onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        isMobileOpen={isMobileMenuOpen}
        onMobileClose={() => setIsMobileMenuOpen(false)}
      />

      {/* Main Content */}
      <main
        className={cn(
          "transition-all duration-300 pt-16",
          isSidebarCollapsed ? "lg:ml-16" : "lg:ml-64"
        )}
      >
        <div className="p-4 lg:p-6 space-y-6">
          {/* Header */}
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                Analytics Dashboard
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Monitor your marketing performance and campaign insights
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
              <div className="h-2 w-2 rounded-full bg-success-500 animate-pulse"></div>
              <span>Live data • Updated 2 min ago</span>
            </div>
          </div>

          {/* Metric Cards */}
          <section className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Key Metrics
            </h2>
            <MetricCards data={mockData.metrics} />
          </section>

          {/* Charts */}
          <section className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Performance Analytics
            </h2>
            <ChartsGrid
              lineData={mockData.chartData.line}
              barData={mockData.chartData.bar}
              pieData={mockData.chartData.pie}
            />
          </section>

          {/* Data Table */}
          <section className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Campaign Details
            </h2>
            <DataTable data={mockData.tableData} />
          </section>

          {/* Mobile Charts - Swipeable on mobile */}
          <section className="lg:hidden space-y-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Quick Charts
            </h2>
            <div className="flex gap-4 overflow-x-auto pb-4">
              <div className="flex-shrink-0 w-80">
                <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                  <h3 className="font-medium text-gray-900 dark:text-white mb-2">
                    Traffic Sources
                  </h3>
                  <div className="space-y-2">
                    {mockData.chartData.pie.map((item, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div 
                            className="w-3 h-3 rounded-full" 
                            style={{ backgroundColor: item.color }}
                          />
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            {item.name}
                          </span>
                        </div>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          {item.value}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="flex-shrink-0 w-80">
                <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                  <h3 className="font-medium text-gray-900 dark:text-white mb-2">
                    Monthly Revenue
                  </h3>
                  <div className="space-y-2">
                    {mockData.chartData.bar.map((item, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          {item.name}
                        </span>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          ${item.value.toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Floating Action Button (Mobile only) */}
      <FloatingActionButton
        onExportCSV={handleExportCSV}
        onExportPDF={handleExportPDF}
      />
    </div>
  );
}
