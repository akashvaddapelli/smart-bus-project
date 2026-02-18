
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { BookingType } from "./BookingCard";
import BookingCard from "./BookingCard";
import EmptyBookingState from "./EmptyBookingState";

interface BookingTabsProps {
  activeTab: string;
  setActiveTab: (value: string) => void;
  isLoading: boolean;
  filteredBookings: BookingType[];
}

const BookingTabs = ({ 
  activeTab, 
  setActiveTab, 
  isLoading, 
  filteredBookings 
}: BookingTabsProps) => {
  return (
    <Tabs defaultValue="all" className="space-y-6" onValueChange={setActiveTab}>
      <TabsList>
        <TabsTrigger value="all">All Bookings</TabsTrigger>
        <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
        <TabsTrigger value="completed">Completed</TabsTrigger>
        <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
      </TabsList>
      
      <TabsContent value={activeTab} className="space-y-6 animate-fade-in">
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div 
                key={i} 
                className={cn(
                  "glass-card rounded-xl p-6 h-36 animate-pulse",
                  i === 1 ? "opacity-90" : i === 2 ? "opacity-70" : "opacity-50"
                )}
              />
            ))}
          </div>
        ) : filteredBookings.length > 0 ? (
          filteredBookings.map((booking) => (
            <BookingCard key={booking.id} booking={booking} />
          ))
        ) : (
          <EmptyBookingState activeTab={activeTab} />
        )}
      </TabsContent>
    </Tabs>
  );
};

export default BookingTabs;
