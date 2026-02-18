
import { X, Search, Filter, CalendarDays } from "lucide-react";
import { Dispatch, SetStateAction } from "react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

interface FilterControlsProps {
  searchQuery: string;
  setSearchQuery: Dispatch<SetStateAction<string>>;
  dateRange: [Date | undefined, Date | undefined];
  setDateRange: Dispatch<SetStateAction<[Date | undefined, Date | undefined]>>;
  isFiltersVisible: boolean;
  setIsFiltersVisible: Dispatch<SetStateAction<boolean>>;
  resetFilters: () => void;
}

const FilterControls = ({
  searchQuery,
  setSearchQuery,
  dateRange,
  setDateRange,
  isFiltersVisible,
  setIsFiltersVisible,
  resetFilters,
}: FilterControlsProps) => {
  return (
    <div className="flex flex-col sm:flex-row gap-2">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <Input
          placeholder="Search bookings..."
          className="pl-10 w-full sm:w-64"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {searchQuery && (
          <button
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
            onClick={() => setSearchQuery("")}
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
      
      <Sheet open={isFiltersVisible} onOpenChange={setIsFiltersVisible}>
        <SheetTrigger asChild>
          <Button variant="outline" className="gap-1.5">
            <Filter className="h-4 w-4" />
            Filters
          </Button>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Filter Bookings</SheetTitle>
          </SheetHeader>
          
          <div className="py-6 space-y-6">
            <div className="space-y-2">
              <h3 className="font-medium text-sm">Date Range</h3>
              <div className="grid gap-2">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "justify-start text-left",
                        !dateRange[0] && "text-muted-foreground"
                      )}
                    >
                      <CalendarDays className="h-4 w-4 mr-2" />
                      {dateRange[0] ? format(dateRange[0], "PPP") : "Start date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={dateRange[0]}
                      onSelect={(date) => setDateRange([date, dateRange[1]])}
                      initialFocus
                      className="pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>
                
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "justify-start text-left",
                        !dateRange[1] && "text-muted-foreground"
                      )}
                    >
                      <CalendarDays className="h-4 w-4 mr-2" />
                      {dateRange[1] ? format(dateRange[1], "PPP") : "End date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={dateRange[1]}
                      onSelect={(date) => setDateRange([dateRange[0], date])}
                      initialFocus
                      className="pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
            
            <Button 
              variant="outline" 
              className="w-full"
              onClick={resetFilters}
            >
              Reset Filters
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default FilterControls;
