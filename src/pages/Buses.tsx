import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Filter, SlidersHorizontal, Bus } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import BusCard from "@/components/BusCard";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";

// Mock data for buses in Telangana
const mockBuses = [
  {
    id: "1",
    name: "Telangana Express",
    type: "Executive Coach",
    departureTime: "08:30",
    arrivalTime: "10:15",
    duration: "1h 45m",
    departureLocation: "Hyderabad",
    arrivalLocation: "Warangal",
    price: 350,
    availableSeats: 28,
    totalSeats: 40,
    rating: 4.7,
    amenities: ["WiFi", "Power", "Security"],
  },
  {
    id: "2",
    name: "TSRTC Super Luxury",
    type: "Standard Coach",
    departureTime: "10:15",
    arrivalTime: "12:00",
    duration: "1h 45m",
    departureLocation: "Secunderabad",
    arrivalLocation: "Karimnagar",
    price: 290,
    availableSeats: 12,
    totalSeats: 36,
    rating: 4.3,
    amenities: ["WiFi"],
  },
  {
    id: "3",
    name: "Hyderabad Tourism",
    type: "Premium Coach",
    departureTime: "12:00",
    arrivalTime: "13:45",
    duration: "1h 45m",
    departureLocation: "HITEC City",
    arrivalLocation: "Nizamabad",
    price: 430,
    availableSeats: 6,
    totalSeats: 32,
    rating: 4.9,
    amenities: ["WiFi", "Power", "Security", "Refreshments"],
  },
  {
    id: "4",
    name: "Deccan Voyager",
    type: "Standard Coach",
    departureTime: "15:30",
    arrivalTime: "17:20",
    duration: "1h 50m",
    departureLocation: "Gachibowli",
    arrivalLocation: "Khammam",
    price: 310,
    availableSeats: 22,
    totalSeats: 38,
    rating: 4.1,
    amenities: ["WiFi", "Power"],
  },
  {
    id: "5",
    name: "Telangana Deluxe",
    type: "Executive Coach",
    departureTime: "09:30",
    arrivalTime: "11:00",
    duration: "1h 30m",
    departureLocation: "LB Nagar",
    arrivalLocation: "Nalgonda",
    price: 325,
    availableSeats: 15,
    totalSeats: 40,
    rating: 4.5,
    amenities: ["WiFi", "Power", "Security"],
  },
  {
    id: "6",
    name: "Hyderabad Metro Express",
    type: "Premium Coach",
    departureTime: "14:00",
    arrivalTime: "16:15",
    duration: "2h 15m",
    departureLocation: "Kukatpally",
    arrivalLocation: "Mahabubnagar",
    price: 390,
    availableSeats: 8,
    totalSeats: 32,
    rating: 4.8,
    amenities: ["WiFi", "Power", "Security", "Refreshments", "Entertainment"],
  },
];

type FilterState = {
  sort: string;
  busType: string[];
  priceRange: [number, number];
  departureTime: string[];
  amenities: string[];
};

const Buses = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const searchParams = new URLSearchParams(location.search);
  const fromParam = searchParams.get("from") || location.state?.departure || "";
  const toParam = searchParams.get("to") || location.state?.destination || "";
  const dateParam = searchParams.get("date") || location.state?.date || format(new Date(), "yyyy-MM-dd");
  
  const [isLoading, setIsLoading] = useState(true);
  const [buses, setBuses] = useState(mockBuses);
  const [filteredBuses, setFilteredBuses] = useState(mockBuses);
  
  const [filters, setFilters] = useState<FilterState>({
    sort: "departure",
    busType: [],
    priceRange: [200, 1000],
    departureTime: [],
    amenities: [],
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    let result = [...buses];
    
    if (filters.busType.length > 0) {
      result = result.filter(bus => 
        filters.busType.some(type => bus.type.toLowerCase().includes(type.toLowerCase()))
      );
    }
    
    result = result.filter(bus => 
      bus.price >= filters.priceRange[0] && bus.price <= filters.priceRange[1]
    );
    
    if (filters.departureTime.length > 0) {
      result = result.filter(bus => {
        const hour = parseInt(bus.departureTime.split(':')[0]);
        return filters.departureTime.some(timeRange => {
          if (timeRange === "morning") return hour >= 6 && hour < 12;
          if (timeRange === "afternoon") return hour >= 12 && hour < 18;
          if (timeRange === "evening") return hour >= 18 && hour < 22;
          if (timeRange === "night") return hour >= 22 || hour < 6;
          return false;
        });
      });
    }
    
    if (filters.amenities.length > 0) {
      result = result.filter(bus => 
        filters.amenities.every(amenity => 
          bus.amenities.some(a => a.toLowerCase() === amenity.toLowerCase())
        )
      );
    }
    
    result.sort((a, b) => {
      switch (filters.sort) {
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "duration":
          return a.duration.localeCompare(b.duration);
        case "rating":
          return b.rating - a.rating;
        default: // departure
          return a.departureTime.localeCompare(b.departureTime);
      }
    });
    
    setFilteredBuses(result);
  }, [buses, filters]);

  const handleFilterChange = (key: keyof FilterState, value: any) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleCheckboxChange = (key: keyof FilterState, value: string) => {
    setFilters(prev => {
      const currentValues = prev[key] as string[];
      return {
        ...prev,
        [key]: currentValues.includes(value)
          ? currentValues.filter(v => v !== value)
          : [...currentValues, value]
      };
    });
  };

  const resetFilters = () => {
    setFilters({
      sort: "departure",
      busType: [],
      priceRange: [200, 1000],
      departureTime: [],
      amenities: [],
    });
    
    toast({
      title: "Filters reset",
      description: "All filters have been reset to default values.",
    });
  };

  return (
    <div className="page-transition pt-24 pb-12 min-h-screen">
      <div className="container px-4 mx-auto">
        <div className="mb-8">
          <button 
            onClick={() => navigate(-1)}
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back
          </button>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">
                {fromParam} to {toParam}
              </h1>
              <p className="text-muted-foreground">
                {dateParam} • {filteredBuses.length} buses available
              </p>
            </div>
            
            <div className="flex flex-wrap items-center gap-3 mt-4 md:mt-0">
              <Select
                value={filters.sort}
                onValueChange={(value) => handleFilterChange("sort", value)}
              >
                <SelectTrigger className="w-[160px]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="departure">Departure Time</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="duration">Duration</SelectItem>
                  <SelectItem value="rating">Rating</SelectItem>
                </SelectContent>
              </Select>
              
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" className="gap-1.5">
                    <Filter className="h-4 w-4" />
                    Filters
                  </Button>
                </SheetTrigger>
                <SheetContent>
                  <SheetHeader>
                    <SheetTitle>Filter Options</SheetTitle>
                  </SheetHeader>
                  
                  <div className="py-4 space-y-6">
                    <Accordion type="single" collapsible className="w-full">
                      <AccordionItem value="item-1">
                        <AccordionTrigger>Bus Type</AccordionTrigger>
                        <AccordionContent>
                          <div className="space-y-2">
                            {["Standard Coach", "Executive Coach", "Premium Coach"].map((type) => (
                              <div key={type} className="flex items-center space-x-2">
                                <Checkbox 
                                  id={`type-${type}`} 
                                  checked={filters.busType.includes(type)}
                                  onCheckedChange={() => handleCheckboxChange("busType", type)}
                                />
                                <label 
                                  htmlFor={`type-${type}`}
                                  className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                >
                                  {type}
                                </label>
                              </div>
                            ))}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                      
                      <AccordionItem value="item-2">
                        <AccordionTrigger>Price Range (₹)</AccordionTrigger>
                        <AccordionContent>
                          <div className="space-y-4">
                            <Slider
                              defaultValue={[200, 1000]}
                              min={200}
                              max={1000}
                              step={10}
                              value={filters.priceRange}
                              onValueChange={(value) => handleFilterChange("priceRange", value)}
                            />
                            <div className="flex justify-between">
                              <span className="text-sm">₹{filters.priceRange[0]}</span>
                              <span className="text-sm">₹{filters.priceRange[1]}</span>
                            </div>
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                      
                      <AccordionItem value="item-3">
                        <AccordionTrigger>Departure Time</AccordionTrigger>
                        <AccordionContent>
                          <div className="space-y-2">
                            {[
                              { id: "morning", label: "Morning (6AM - 12PM)" },
                              { id: "afternoon", label: "Afternoon (12PM - 6PM)" },
                              { id: "evening", label: "Evening (6PM - 10PM)" },
                              { id: "night", label: "Night (10PM - 6AM)" },
                            ].map((time) => (
                              <div key={time.id} className="flex items-center space-x-2">
                                <Checkbox 
                                  id={`time-${time.id}`} 
                                  checked={filters.departureTime.includes(time.id)}
                                  onCheckedChange={() => handleCheckboxChange("departureTime", time.id)}
                                />
                                <label 
                                  htmlFor={`time-${time.id}`}
                                  className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                >
                                  {time.label}
                                </label>
                              </div>
                            ))}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                      
                      <AccordionItem value="item-4">
                        <AccordionTrigger>Amenities</AccordionTrigger>
                        <AccordionContent>
                          <div className="space-y-2">
                            {["WiFi", "Power", "Security", "Refreshments"].map((amenity) => (
                              <div key={amenity} className="flex items-center space-x-2">
                                <Checkbox 
                                  id={`amenity-${amenity}`} 
                                  checked={filters.amenities.includes(amenity)}
                                  onCheckedChange={() => handleCheckboxChange("amenities", amenity)}
                                />
                                <label 
                                  htmlFor={`amenity-${amenity}`}
                                  className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                >
                                  {amenity}
                                </label>
                              </div>
                            ))}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                    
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
          </div>
        </div>

        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div 
                key={i} 
                className={cn(
                  "glass-card rounded-xl p-6 h-48 animate-pulse",
                  i === 1 ? "opacity-90" : i === 2 ? "opacity-70" : "opacity-50"
                )}
              />
            ))}
          </div>
        ) : filteredBuses.length > 0 ? (
          <div className="space-y-6">
            {filteredBuses.map((bus, index) => (
              <BusCard 
                key={bus.id} 
                bus={bus} 
                className={`animate-fade-in delay-${index * 100}`} 
              />
            ))}
          </div>
        ) : (
          <div className="glass-panel rounded-xl p-12 text-center animate-fade-in">
            <div className="mx-auto w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Bus className="h-8 w-8 text-primary/70" />
            </div>
            <h3 className="text-xl font-medium mb-2">No buses found</h3>
            <p className="text-muted-foreground mb-6">
              Try adjusting your filters or search for a different route.
            </p>
            <Button onClick={resetFilters}>Reset Filters</Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Buses;

