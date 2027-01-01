import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { cn } from "@/lib/utils";

export const resumePath = "/resume/Gadi_Kishore_Resume.pdf";

interface ResumeDownloadProps {
  className?: string;
  compact?: boolean;
}

export function ResumeDownload({ className, compact = false }: ResumeDownloadProps) {
  const [isAvailable, setIsAvailable] = useState(false);

  useEffect(() => {
    let cancelled = false;

    fetch(resumePath, { method: "GET" })
      .then((response) => {
        const contentType = response.headers.get("content-type") ?? "";
        if (!cancelled) setIsAvailable(response.ok && contentType.includes("application/pdf"));
      })
      .catch(() => {
        if (!cancelled) setIsAvailable(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (!isAvailable) return null;

  return (
    <a
      href={resumePath}
      download="Gadi_Kishore_Resume.pdf"
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-md border border-[#121212] dark:border-white/20 text-[#121212] dark:text-[#F4F4F2] hover:bg-[#121212] hover:text-white dark:hover:bg-white dark:hover:text-[#121212] transition-colors",
        compact ? "px-3 py-1.5 font-display text-sm tracking-wider" : "px-6 py-3 font-display text-lg tracking-wider",
        className
      )}
    >
      <span>DOWNLOAD RESUME</span>
      <Download className="w-4 h-4" />
    </a>
  );
}
