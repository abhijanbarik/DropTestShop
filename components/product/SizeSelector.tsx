"use client";

import { useState } from "react";
import { Ruler } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface SizeSelectorProps {
  sizes: string[];
  sizeType: "clothing" | "shoes" | "watches";
  selectedSize: string | null;
  onSizeSelect: (size: string) => void;
}

const clothingSizeChart = [
  { size: "XS", chest: "81–86", waist: "66–71", hip: "86–91" },
  { size: "S", chest: "86–91", waist: "71–76", hip: "91–96" },
  { size: "M", chest: "91–96", waist: "76–81", hip: "96–101" },
  { size: "L", chest: "96–101", waist: "81–86", hip: "101–106" },
  { size: "XL", chest: "101–106", waist: "86–91", hip: "106–111" },
  { size: "XXL", chest: "106–111", waist: "91–96", hip: "111–116" },
];

const shoesSizeChart = [
  { uk: "6", eu: "39", us: "7", cm: "24.5" },
  { uk: "7", eu: "40", us: "8", cm: "25.4" },
  { uk: "8", eu: "41", us: "9", cm: "26.2" },
  { uk: "9", eu: "42", us: "10", cm: "27.1" },
  { uk: "10", eu: "43", us: "11", cm: "27.9" },
];

const watchSizeChart = [
  { size: "S", wrist: "< 16 cm", fit: "Snug fit" },
  { size: "M", wrist: "16–18 cm", fit: "Standard fit" },
  { size: "L", wrist: "> 18 cm", fit: "Loose fit" },
];

export default function SizeSelector({
  sizes,
  sizeType,
  selectedSize,
  onSizeSelect,
}: SizeSelectorProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">
          Size{selectedSize ? `: ${selectedSize}` : ""}
        </span>
        <Dialog>
          <DialogTrigger
            render={
              <button className="flex items-center gap-1.5 text-xs text-brand hover:underline underline-offset-4 transition-colors" />
            }
          >
            <Ruler className="w-3.5 h-3.5" />
            Size Guide
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="font-heading">
                {sizeType === "clothing"
                  ? "Clothing Size Guide"
                  : sizeType === "shoes"
                  ? "Shoe Size Guide"
                  : "Watch Size Guide"}
              </DialogTitle>
            </DialogHeader>
            <div className="mt-2">
              {sizeType === "clothing" && (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="py-2 pr-3 text-left font-semibold text-muted-foreground">Size</th>
                        <th className="py-2 px-3 text-left font-semibold text-muted-foreground">Chest (cm)</th>
                        <th className="py-2 px-3 text-left font-semibold text-muted-foreground">Waist (cm)</th>
                        <th className="py-2 pl-3 text-left font-semibold text-muted-foreground">Hip (cm)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {clothingSizeChart.map((row) => (
                        <tr key={row.size} className="border-b border-border/50">
                          <td className="py-2 pr-3 font-medium">{row.size}</td>
                          <td className="py-2 px-3 text-muted-foreground">{row.chest}</td>
                          <td className="py-2 px-3 text-muted-foreground">{row.waist}</td>
                          <td className="py-2 pl-3 text-muted-foreground">{row.hip}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {sizeType === "shoes" && (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="py-2 pr-3 text-left font-semibold text-muted-foreground">UK</th>
                        <th className="py-2 px-3 text-left font-semibold text-muted-foreground">EU</th>
                        <th className="py-2 px-3 text-left font-semibold text-muted-foreground">US</th>
                        <th className="py-2 pl-3 text-left font-semibold text-muted-foreground">Foot (cm)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {shoesSizeChart.map((row) => (
                        <tr key={row.uk} className="border-b border-border/50">
                          <td className="py-2 pr-3 font-medium">{row.uk}</td>
                          <td className="py-2 px-3 text-muted-foreground">{row.eu}</td>
                          <td className="py-2 px-3 text-muted-foreground">{row.us}</td>
                          <td className="py-2 pl-3 text-muted-foreground">{row.cm}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {sizeType === "watches" && (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="py-2 pr-3 text-left font-semibold text-muted-foreground">Size</th>
                        <th className="py-2 px-3 text-left font-semibold text-muted-foreground">Wrist</th>
                        <th className="py-2 pl-3 text-left font-semibold text-muted-foreground">Fit</th>
                      </tr>
                    </thead>
                    <tbody>
                      {watchSizeChart.map((row) => (
                        <tr key={row.size} className="border-b border-border/50">
                          <td className="py-2 pr-3 font-medium">{row.size}</td>
                          <td className="py-2 px-3 text-muted-foreground">{row.wrist}</td>
                          <td className="py-2 pl-3 text-muted-foreground">{row.fit}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              <p className="text-[11px] text-muted-foreground mt-3 italic">
                Sizes follow Indian standard measurements
              </p>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Size Pills */}
      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => (
          <button
            key={size}
            onClick={() => onSizeSelect(size)}
            className={cn(
              "min-w-[44px] min-h-[44px] px-4 py-2 rounded-xl text-sm font-medium border-2 transition-all duration-200",
              selectedSize === size
                ? "border-brand bg-brand/10 text-brand"
                : "border-border bg-card text-muted-foreground hover:border-brand/40 hover:text-foreground"
            )}
            aria-pressed={selectedSize === size}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
}
