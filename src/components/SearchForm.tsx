import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Calendar, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { format } from "date-fns";
import { cn, telanganaLocations } from "@/lib/utils";

const popularLocations = [
  ...telanganaLocations.hyderabad.slice(0, 5),
  ...telanganaLocations.otherDistricts.slice(0, 3)
];

type SearchFormProps = {
  className?: string;
};

const SearchForm = ({ className }: SearchFormProps) => {
  const navigate = useNavigate();
  const [departure, setDeparture] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [time, setTime] = useState("09:00");
  const [isFromFocused, setIsFromFocused] = useState(false);
  const [isToFocused, setIsToFocused] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!departure || !destination || !date) return;
    
    navigate("/buses", {
      state: {
        departure,
        destination,
        date: date ? format(date, "yyyy-MM-dd") : "",
        time,
      },
    });
  };

  const LocationSuggestions = ({
    setLocation,
    closeFn,
    excludeLocation,
  }: {
    setLocation: (location: string) => void;
    closeFn: () => void;
    excludeLocation?: string;
  }) => {
    const hyderabadLocations = telanganaLocations.hyderabad.filter(
      loc => loc !== excludeLocation
    );
    const otherLocations = telanganaLocations.otherDistricts.filter(
      loc => loc !== excludeLocation
    );

    return (
      <div className="mt-2 space-y-3">
        <div>
          <p className="text-xs text-muted-foreground mb-2 font-medium">Hyderabad Area</p>
          <div className="grid grid-cols-2 gap-1">
            {hyderabadLocations.map((loc) => (
              <button
                key={loc}
                className="text-sm py-1 px-2 text-left rounded hover:bg-accent hover:text-accent-foreground transition-colors"
                onClick={() => {
                  setLocation(loc);
                  closeFn();
                }}
              >
                {loc}
              </button>
            ))}
          </div>
        </div>
        
        <div>
          <p className="text-xs text-muted-foreground mb-2 font-medium">Other Districts</p>
          <div className="grid grid-cols-2 gap-1">
            {otherLocations.slice(0, 6).map((loc) => (
              <button
                key={loc}
                className="text-sm py-1 px-2 text-left rounded hover:bg-accent hover:text-accent-foreground transition-colors"
                onClick={() => {
                  setLocation(loc);
                  closeFn();
                }}
              >
                {loc}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <form
      onSubmit={handleSearch}
      className={cn(
        "glass-panel rounded-xl p-5 md:p-6 max-w-4xl mx-auto transition-all duration-300 shadow-glass",
        className
      )}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">From</label>
          <Popover
            open={isFromFocused}
            onOpenChange={setIsFromFocused}
          >
            <PopoverTrigger asChild>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Departure city"
                  className="pl-10"
                  value={departure}
                  onChange={(e) => setDeparture(e.target.value)}
                  onFocus={() => setIsFromFocused(true)}
                />
              </div>
            </PopoverTrigger>
            <PopoverContent className="w-full p-3" align="start">
              <LocationSuggestions
                setLocation={setDeparture}
                closeFn={() => setIsFromFocused(false)}
                excludeLocation={destination}
              />
            </PopoverContent>
          </Popover>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">To</label>
          <Popover
            open={isToFocused}
            onOpenChange={setIsToFocused}
          >
            <PopoverTrigger asChild>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Destination city"
                  className="pl-10"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  onFocus={() => setIsToFocused(true)}
                />
              </div>
            </PopoverTrigger>
            <PopoverContent className="w-full p-3" align="start">
              <LocationSuggestions
                setLocation={setDestination}
                closeFn={() => setIsToFocused(false)}
                excludeLocation={departure}
              />
            </PopoverContent>
          </Popover>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Date</label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !date && "text-muted-foreground"
                )}
              >
                <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
                {date ? format(date, "PPP") : <span>Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0 pointer-events-auto" align="start">
              <CalendarComponent
                mode="single"
                selected={date}
                onSelect={setDate}
                initialFocus
                disabled={(date) => date < new Date()}
              />
            </PopoverContent>
          </Popover>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Time</label>
          <div className="relative">
            <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              type="time"
              className="pl-10"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <Button
          type="submit"
          className="w-full md:w-auto transition-all duration-300 hover:shadow-lg"
          size="lg"
          disabled={!departure || !destination || !date}
        >
          Search Buses
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </form>
  );
};

export default SearchForm;
