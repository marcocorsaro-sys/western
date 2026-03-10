"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function GlossaryAccordion({
  glossary,
}: {
  glossary: { term: string; definition: string }[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      {glossary.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={item.term}
            className="border border-border rounded-xl overflow-hidden transition-all"
          >
            <button
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="w-full flex items-center justify-between px-5 py-4 text-left bg-card hover:bg-muted/50 transition-colors"
            >
              <span className="font-serif font-semibold text-card-foreground">
                {item.term}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-muted-foreground flex-shrink-0 transition-transform duration-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ${
                isOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              <div className="px-5 pb-4 text-sm text-muted-foreground leading-relaxed border-t border-border/50 pt-3">
                {item.definition}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
