import React from "react";
import Link from "next/link";
import { Download, Mail } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/utils";

interface CvActionProps {
  className?: string;
  compact?: boolean;
  onSubpage?: boolean;
}

export function CvAction({ className, compact = false, onSubpage = false }: CvActionProps) {
  const hasCv = Boolean(siteConfig.cvUrl);
  const label = hasCv ? (compact ? "CV" : "Resume / CV") : compact ? "Request CV" : "Request CV";
  const href = hasCv ? (siteConfig.cvUrl as string) : onSubpage ? "/#contact" : "#contact";

  if (hasCv) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        download
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-full font-mono text-xs uppercase tracking-wider font-semibold transition-all duration-200",
          className
        )}
      >
        <span>{label}</span>
        <Download className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-mono text-xs uppercase tracking-wider font-semibold transition-all duration-200",
        className
      )}
    >
      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
      <span>{label}</span>
    </Link>
  );
}
