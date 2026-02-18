
import { Link } from "react-router-dom";
import { ArrowRight, Ticket } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyBookingStateProps {
  activeTab: string;
}

const EmptyBookingState = ({ activeTab }: EmptyBookingStateProps) => {
  return (
    <div className="glass-panel rounded-xl p-12 text-center animate-fade-in">
      <div className="mx-auto w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
        <Ticket className="h-8 w-8 text-primary/70" />
      </div>
      <h3 className="text-xl font-medium mb-2">No bookings found</h3>
      <p className="text-muted-foreground mb-6">
        {activeTab === "all" 
          ? "You don't have any bookings yet" 
          : `You don't have any ${activeTab} bookings`}
      </p>
      <Link to="/">
        <Button>
          Book a Bus <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </Link>
    </div>
  );
};

export default EmptyBookingState;
