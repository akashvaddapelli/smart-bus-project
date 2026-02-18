
import { cn } from "@/lib/utils";

const PageLoader = ({ className }: { className?: string }) => {
  return (
    <div className={cn("flex items-center justify-center h-screen", className)}>
      <div className="relative">
        <div className="h-16 w-16 rounded-full border-t-4 border-b-4 border-primary animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-8 w-8 rounded-full bg-primary/10 animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};

export default PageLoader;
