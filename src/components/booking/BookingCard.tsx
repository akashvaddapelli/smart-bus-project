
import { Link } from "react-router-dom";
import { Clock, Bus, Star, Ticket } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { format, parseISO, isToday } from "date-fns";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export type BookingType = {
  id: string;
  busName: string;
  busType: string;
  departureDate: string;
  departureTime: string;
  arrivalTime: string;
  departureLocation: string;
  arrivalLocation: string;
  seatNumbers: string[];
  price: number;
  status: string;
};

interface BookingCardProps {
  booking: BookingType;
}

const BookingCard = ({ booking }: BookingCardProps) => {
  // Helper function to get badge variant based on booking status
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "upcoming":
        return <Badge variant="outline" className="bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-700">Upcoming</Badge>;
      case "completed":
        return <Badge variant="outline" className="bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 border-green-200 dark:border-green-700">Completed</Badge>;
      case "cancelled":
        return <Badge variant="outline" className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border-red-200 dark:border-red-700">Cancelled</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  // Helper function to check if the booking is today
  const isBookingToday = (date: string) => {
    return isToday(parseISO(date));
  };

  return (
    <div
      className={cn(
        "glass-card rounded-xl p-4 md:p-6 transition-all duration-300 hover:shadow-glass",
        isBookingToday(booking.departureDate) && booking.status === "upcoming"
          ? "border-blue-300 dark:border-blue-700"
          : ""
      )}
    >
      <div className="flex flex-col md:flex-row justify-between">
        <div className="flex items-start gap-4">
          <div className="hidden sm:block p-2.5 rounded-full bg-primary/10">
            <Bus className="h-5 w-5 text-primary" />
          </div>
          
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-medium">{booking.departureLocation} to {booking.arrivalLocation}</h3>
              {getStatusBadge(booking.status)}
              {isBookingToday(booking.departureDate) && booking.status === "upcoming" && (
                <Badge variant="default" className="bg-blue-500">Today</Badge>
              )}
            </div>
            
            <p className="text-sm text-muted-foreground">
              {format(parseISO(booking.departureDate), "EEEE, MMMM d, yyyy")}
            </p>
            
            <div className="flex flex-wrap items-center gap-y-2 gap-x-4 mt-2">
              <div className="flex items-center">
                <Clock className="h-4 w-4 text-muted-foreground mr-1.5" />
                <span className="text-sm">
                  {booking.departureTime} - {booking.arrivalTime}
                </span>
              </div>
              
              <div className="flex items-center">
                <Bus className="h-4 w-4 text-muted-foreground mr-1.5" />
                <span className="text-sm">{booking.busName}</span>
              </div>
              
              <div className="flex items-center">
                <Ticket className="h-4 w-4 text-muted-foreground mr-1.5" />
                <span className="text-sm">
                  {booking.seatNumbers.length === 1
                    ? `Seat ${booking.seatNumbers[0]}`
                    : `${booking.seatNumbers.length} Seats`}
                </span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-4 md:mt-0 flex items-center gap-2">
          <div className="text-right mr-4">
            <p className="text-sm text-muted-foreground">Booking ID</p>
            <p className="font-medium">{booking.id}</p>
          </div>
          
          {booking.status === "upcoming" && (
            <div className="flex flex-col sm:flex-row gap-2">
              <Link to={`/tracking/${booking.id.split('-')[1]}`}>
                <Button variant="outline" size="sm">
                  Track Bus
                </Button>
              </Link>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button size="sm">
                      View Ticket
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="bottom">
                    Opens e-ticket
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          )}
          
          {booking.status === "completed" && (
            <Button variant="outline" size="sm">
              View Receipt
            </Button>
          )}
          
          {booking.status === "cancelled" && (
            <Button variant="outline" size="sm">
              Book Again
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingCard;
