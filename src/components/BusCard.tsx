
import { useState } from "react";
import { Link } from "react-router-dom";
import { Clock, MapPin, Bus, Star, User, Shield, Wifi, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

type BusType = {
  id: string;
  name: string;
  type: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  departureLocation: string;
  arrivalLocation: string;
  price: number;
  availableSeats: number;
  totalSeats: number;
  rating: number;
  amenities: string[];
  image?: string;
};

type BusCardProps = {
  bus: BusType;
  className?: string;
};

const BusCard = ({ bus, className }: BusCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  // Format amenities to icons
  const amenityIcons: Record<string, JSX.Element> = {
    wifi: <Wifi className="h-4 w-4" />,
    power: <Zap className="h-4 w-4" />,
    security: <Shield className="h-4 w-4" />,
  };

  // Calculate seat availability percentage
  const availabilityPercentage = Math.round(
    (bus.availableSeats / bus.totalSeats) * 100
  );

  // Determine availability status and color
  const getAvailabilityStatus = () => {
    if (availabilityPercentage > 50) return { status: "Available", color: "bg-green-500" };
    if (availabilityPercentage > 20) return { status: "Filling Fast", color: "bg-amber-500" };
    return { status: "Almost Full", color: "bg-red-500" };
  };

  const { status, color } = getAvailabilityStatus();

  return (
    <div
      className={cn(
        "glass-card rounded-xl p-4 transition-all duration-300",
        isHovered && "shadow-glass-lg transform -translate-y-1",
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="lg:col-span-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
            <div className="flex items-center mb-2 sm:mb-0">
              <div className="p-2.5 rounded-full bg-primary/10 mr-3">
                <Bus className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-medium">{bus.name}</h3>
                <p className="text-xs text-muted-foreground">{bus.type}</p>
              </div>
            </div>
            <div className="flex items-center">
              <div className="flex items-center space-x-1 px-2 py-1 bg-primary/5 rounded">
                <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
                <span className="text-xs font-medium">{bus.rating.toFixed(1)}</span>
              </div>
              <Badge 
                variant="outline" 
                className="ml-2 text-xs border-none bg-primary/10"
              >
                {bus.amenities.length} amenities
              </Badge>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-4">
            <div className="space-y-3">
              <div className="flex">
                <div className="w-16 flex justify-center">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="font-medium text-sm">{bus.departureTime}</span>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium">{bus.departureLocation}</p>
                  <div className="flex items-center text-xs text-muted-foreground">
                    <Clock className="h-3 w-3 mr-1" />
                    <span>Departure</span>
                  </div>
                </div>
              </div>
              
              <div className="flex">
                <div className="w-16 flex flex-col items-center">
                  <div className="h-14 border-l-2 border-dashed border-primary/30"></div>
                </div>
                <div className="text-sm text-muted-foreground italic">
                  Journey duration: {bus.duration}
                </div>
              </div>
              
              <div className="flex">
                <div className="w-16 flex justify-center">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="font-medium text-sm">{bus.arrivalTime}</span>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium">{bus.arrivalLocation}</p>
                  <div className="flex items-center text-xs text-muted-foreground">
                    <Clock className="h-3 w-3 mr-1" />
                    <span>Arrival</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between">
              <div>
                <div className="mb-2">
                  <div className="flex items-center space-x-1 mb-1">
                    <User className="h-3.5 w-3.5 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">
                      {bus.availableSeats} seats available
                    </span>
                  </div>
                  <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${color} transition-all duration-500`} 
                      style={{ width: `${availabilityPercentage}%` }} 
                    />
                  </div>
                </div>

                <div className="hidden md:flex flex-wrap gap-1.5 mb-3">
                  {bus.amenities.map((amenity) => (
                    <TooltipProvider key={amenity}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <div className="h-7 w-7 rounded-full bg-secondary flex items-center justify-center">
                            {amenityIcons[amenity.toLowerCase()] || 
                              <span className="text-xs">{amenity.charAt(0)}</span>}
                          </div>
                        </TooltipTrigger>
                        <TooltipContent side="bottom" className="text-xs">
                          {amenity}
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:border-l lg:pl-4 flex flex-col justify-between">
          <div className="mb-4 text-center">
            <p className="text-2xl font-bold text-foreground">
              ₹{bus.price}
            </p>
            <p className="text-xs text-muted-foreground">per person</p>
          </div>

          <div className="space-y-2">
            <Link to={`/booking/${bus.id}`}>
              <Button className="w-full" size="lg">
                Select Seats
              </Button>
            </Link>
            <Link to={`/tracking/${bus.id}`}>
              <Button variant="outline" className="w-full" size="sm">
                Track Route
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusCard;
