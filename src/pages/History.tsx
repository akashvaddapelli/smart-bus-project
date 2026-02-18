import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { format, parseISO, isAfter, isBefore } from "date-fns";
import FilterControls from "@/components/booking/FilterControls";
import BookingTabs from "@/components/booking/BookingTabs";
import { BookingType } from "@/components/booking/BookingCard";

// Mock data with Indian locations
const mockBookings = [
  {
    id: "BUS-123456",
    busName: "Telangana Express",
    busType: "Executive Coach",
    departureDate: "2023-07-20",
    departureTime: "08:30",
    arrivalTime: "11:45",
    departureLocation: "Hyderabad",
    arrivalLocation: "Warangal",
    seatNumbers: ["A3", "A4"],
    price: 450,
    status: "upcoming",
  },
  {
    id: "BUS-234567",
    busName: "City Hopper",
    busType: "Standard Coach",
    departureDate: "2023-07-15",
    departureTime: "10:15",
    arrivalTime: "13:50",
    departureLocation: "Secunderabad",
    arrivalLocation: "Nizamabad",
    seatNumbers: ["C2"],
    price: 350,
    status: "completed",
  },
  {
    id: "BUS-345678",
    busName: "Luxury Transit",
    busType: "Premium Coach",
    departureDate: "2023-07-10",
    departureTime: "12:00",
    arrivalTime: "15:10",
    departureLocation: "Karimnagar",
    arrivalLocation: "Hyderabad",
    seatNumbers: ["F1", "F2"],
    price: 550,
    status: "completed",
  },
  {
    id: "BUS-456789",
    busName: "Night Rider",
    busType: "Standard Coach",
    departureDate: "2023-08-05",
    departureTime: "15:30",
    arrivalTime: "18:50",
    departureLocation: "Hyderabad",
    arrivalLocation: "Khammam",
    seatNumbers: ["D3"],
    price: 380,
    status: "cancelled",
  },
  {
    id: "BUS-567890",
    busName: "Telangana Express",
    busType: "Executive Coach",
    departureDate: "2023-08-15",
    departureTime: "09:00",
    arrivalTime: "12:20",
    departureLocation: "Warangal",
    arrivalLocation: "Hyderabad",
    seatNumbers: ["B2", "B3"],
    price: 450,
    status: "upcoming",
  },
];

const History = () => {
  const [bookings, setBookings] = useState<BookingType[]>(mockBookings);
  const [filteredBookings, setFilteredBookings] = useState<BookingType[]>(mockBookings);
  const [activeTab, setActiveTab] = useState("all");
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [dateRange, setDateRange] = useState<[Date | undefined, Date | undefined]>([
    undefined,
    undefined,
  ]);
  const [isFiltersVisible, setIsFiltersVisible] = useState(false);

  useEffect(() => {
    // Simulate loading data
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Filter bookings based on active tab, search query and date range
    let result = [...bookings];
    
    // Filter by tab
    if (activeTab !== "all") {
      result = result.filter(booking => booking.status === activeTab);
    }
    
    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(booking => 
        booking.id.toLowerCase().includes(query) ||
        booking.departureLocation.toLowerCase().includes(query) ||
        booking.arrivalLocation.toLowerCase().includes(query) ||
        booking.busName.toLowerCase().includes(query)
      );
    }
    
    // Filter by date range
    if (dateRange[0] && dateRange[1]) {
      result = result.filter(booking => {
        const bookingDate = parseISO(booking.departureDate);
        return (
          isAfter(bookingDate, dateRange[0] as Date) && 
          isBefore(bookingDate, dateRange[1] as Date)
        );
      });
    }
    
    setFilteredBookings(result);
  }, [bookings, activeTab, searchQuery, dateRange]);

  const resetFilters = () => {
    setSearchQuery("");
    setDateRange([undefined, undefined]);
    setIsFiltersVisible(false);
  };

  return (
    <div className="page-transition pt-24 pb-12 min-h-screen">
      <div className="container px-4 mx-auto">
        <div className="mb-8">
          <Link 
            to="/"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Home
          </Link>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">My Bookings</h1>
              <p className="text-muted-foreground">
                View and manage all your bus bookings
              </p>
            </div>
            
            <FilterControls 
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              dateRange={dateRange}
              setDateRange={setDateRange}
              isFiltersVisible={isFiltersVisible}
              setIsFiltersVisible={setIsFiltersVisible}
              resetFilters={resetFilters}
            />
          </div>
        </div>

        <BookingTabs 
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          isLoading={isLoading}
          filteredBookings={filteredBookings}
        />
      </div>
    </div>
  );
};

export default History;
