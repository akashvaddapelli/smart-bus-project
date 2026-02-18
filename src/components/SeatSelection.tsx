
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Info } from "lucide-react";

type Seat = {
  id: string;
  number: string;
  price: number;
  status: "available" | "reserved" | "selected" | "unavailable";
};

type SeatSelectionProps = {
  seats: Seat[];
  onSeatSelect: (seats: Seat[]) => void;
  maxSelectableSeats?: number;
  className?: string;
};

const SeatSelection = ({
  seats,
  onSeatSelect,
  maxSelectableSeats = 5,
  className,
}: SeatSelectionProps) => {
  const [selectedSeats, setSelectedSeats] = useState<Seat[]>([]);

  const handleSeatClick = (seat: Seat) => {
    if (seat.status === "unavailable" || seat.status === "reserved") {
      return;
    }

    const isSelected = selectedSeats.some((s) => s.id === seat.id);
    let newSelectedSeats: Seat[];

    if (isSelected) {
      newSelectedSeats = selectedSeats.filter((s) => s.id !== seat.id);
    } else {
      if (selectedSeats.length >= maxSelectableSeats) {
        return; // Max seats already selected
      }
      newSelectedSeats = [...selectedSeats, seat];
    }

    setSelectedSeats(newSelectedSeats);
    onSeatSelect(newSelectedSeats);
  };

  // Group seats into rows (assuming 4 seats per row)
  const rows: Seat[][] = [];
  const seatsPerRow = 4;
  
  for (let i = 0; i < seats.length; i += seatsPerRow) {
    rows.push(seats.slice(i, i + seatsPerRow));
  }

  return (
    <div className={cn("", className)}>
      <div className="mb-4 p-3 bg-primary/5 rounded-lg text-sm flex items-start">
        <Info className="h-5 w-5 mr-2 mt-0.5 text-primary flex-shrink-0" />
        <p>
          Select up to {maxSelectableSeats} seats. Click on an available seat to select it.
          Selected seats will be reserved for 10 minutes while you complete your booking.
        </p>
      </div>
      
      <div className="flex justify-center mb-8">
        <div className="flex space-x-4">
          <div className="flex items-center">
            <div className="w-4 h-4 rounded-sm bg-primary mr-1.5"></div>
            <span className="text-xs">Available</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 rounded-sm bg-gray-300 mr-1.5"></div>
            <span className="text-xs">Unavailable</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 rounded-sm bg-primary/30 mr-1.5"></div>
            <span className="text-xs">Selected</span>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 dark:bg-gray-800/30 rounded-xl p-8 max-w-md mx-auto mb-6">
        {/* Bus front illustration */}
        <div className="mb-8 relative">
          <div className="h-16 w-32 mx-auto relative overflow-hidden">
            <div className="absolute inset-0 rounded-t-3xl border-2 border-gray-300 border-b-0"></div>
            <div className="absolute bottom-0 left-0 right-0 h-8 bg-gray-200 rounded-t-xl"></div>
            <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full border-2 border-gray-300"></div>
          </div>
          <p className="text-center text-sm mt-1 text-muted-foreground">Driver</p>
        </div>

        {/* Seat grid */}
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-3">
            {rows.map((row, rowIndex) => (
              <div key={`row-left-${rowIndex}`} className="flex space-x-3">
                {row.slice(0, 2).map((seat) => {
                  const isSelected = selectedSeats.some((s) => s.id === seat.id);
                  return (
                    <button
                      key={seat.id}
                      className={cn(
                        "w-12 h-10 rounded-t-lg border flex items-center justify-center transition-all duration-200 relative",
                        seat.status === "unavailable" && "bg-gray-300 cursor-not-allowed",
                        seat.status === "reserved" && "bg-gray-400 cursor-not-allowed",
                        seat.status === "available" && !isSelected && "bg-primary cursor-pointer hover:opacity-90",
                        isSelected && "bg-primary/30"
                      )}
                      onClick={() => handleSeatClick(seat)}
                      disabled={seat.status === "unavailable" || seat.status === "reserved"}
                    >
                      <span className="text-xs font-medium text-white">
                        {seat.number}
                      </span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
          <div className="space-y-3">
            {rows.map((row, rowIndex) => (
              <div key={`row-right-${rowIndex}`} className="flex space-x-3">
                {row.slice(2, 4).map((seat) => {
                  const isSelected = selectedSeats.some((s) => s.id === seat.id);
                  return (
                    <button
                      key={seat.id}
                      className={cn(
                        "w-12 h-10 rounded-t-lg border flex items-center justify-center transition-all duration-200",
                        seat.status === "unavailable" && "bg-gray-300 cursor-not-allowed",
                        seat.status === "reserved" && "bg-gray-400 cursor-not-allowed",
                        seat.status === "available" && !isSelected && "bg-primary cursor-pointer hover:opacity-90",
                        isSelected && "bg-primary/30"
                      )}
                      onClick={() => handleSeatClick(seat)}
                      disabled={seat.status === "unavailable" || seat.status === "reserved"}
                    >
                      <span className="text-xs font-medium text-white">
                        {seat.number}
                      </span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6">
        <h3 className="text-sm font-medium mb-2">Selected Seats ({selectedSeats.length})</h3>
        {selectedSeats.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {selectedSeats.map((seat) => (
              <div 
                key={seat.id}
                className="px-3 py-1.5 bg-primary/10 rounded-md flex items-center"
              >
                <span className="text-sm font-medium">Seat {seat.number}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 ml-1.5 text-muted-foreground hover:text-foreground"
                  onClick={() => handleSeatClick(seat)}
                >
                  <span className="text-xs">×</span>
                </Button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No seats selected</p>
        )}
      </div>
    </div>
  );
};

export default SeatSelection;
