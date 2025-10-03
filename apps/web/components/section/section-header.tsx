import { cn } from "@motio/ui/lib/utils";

export default function SectionHeader({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center p-12 text-center gap-4",
        className
      )}
    >
      {children}
    </div>
  );
}
