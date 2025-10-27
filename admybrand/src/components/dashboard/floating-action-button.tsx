"use client";

import React, { useState } from "react";
import { Download, FileSpreadsheet, FileText, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface FloatingActionButtonProps {
  onExportCSV: () => void;
  onExportPDF: () => void;
  className?: string;
}

export function FloatingActionButton({ 
  onExportCSV, 
  onExportPDF, 
  className 
}: FloatingActionButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={cn("fixed bottom-6 right-6 z-50 lg:hidden", className)}>
      {/* Action buttons */}
      <div className={cn(
        "mb-4 flex flex-col gap-3 transition-all duration-300",
        isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      )}>
        <Button
          size="lg"
          className="h-12 w-12 rounded-full bg-white text-gray-700 shadow-lg hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
          onClick={() => {
            onExportPDF();
            setIsOpen(false);
          }}
        >
          <FileText className="h-5 w-5" />
        </Button>
        <Button
          size="lg"
          className="h-12 w-12 rounded-full bg-white text-gray-700 shadow-lg hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
          onClick={() => {
            onExportCSV();
            setIsOpen(false);
          }}
        >
          <FileSpreadsheet className="h-5 w-5" />
        </Button>
      </div>

      {/* Main FAB */}
      <Button
        size="lg"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "h-14 w-14 rounded-full bg-primary-600 text-white shadow-lg hover:bg-primary-700 transition-transform",
          isOpen && "rotate-45"
        )}
      >
        {isOpen ? <X className="h-6 w-6" /> : <Download className="h-6 w-6" />}
      </Button>

      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/20 -z-10"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}