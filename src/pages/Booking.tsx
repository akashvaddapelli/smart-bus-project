
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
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
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Calendar } from "@/components/ui/calendar";
import { CalendarDays } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/context/AuthContext";

// Define types for our bus data
interface BusDetails {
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
  departureDate: Date;
}

// Define a schema for the booking form
const bookingSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  phone: z.string().regex(/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/, {
    message: "Please enter a valid phone number.",
  }),
  address: z.string().min(5, {
    message: "Address must be at least 5 characters.",
  }),
  city: z.string().min(2, {
    message: "City must be at least 2 characters.",
  }),
  state: z.string().min(2, {
    message: "State must be at least 2 characters.",
  }),
  zip: z.string().regex(/^[0-9]{5}(?:-[0-9]{4})?$/, {
    message: "Please enter a valid ZIP code.",
  }),
  country: z.string().min(2, {
    message: "Country must be at least 2 characters.",
  }),
});

// Mock API function (replace with your actual API call)
const fetchBusDetails = async (id: string): Promise<BusDetails> => {
  try {
    // In a real app, this would be a Supabase query
    // const { data, error } = await supabase
    //   .from('buses')
    //   .select('*')
    //   .eq('id', id)
    //   .single();
    
    // if (error) throw error;
    // return data;
    
    // For now, return mock data
    return {
      id: id,
      name: "Express Liner",
      type: "Executive Coach",
      departureTime: "08:30",
      arrivalTime: "11:45",
      duration: "3h 15m",
      departureLocation: "New York",
      arrivalLocation: "Boston",
      price: 84,
      availableSeats: 20,
      totalSeats: 30,
      rating: 4.5,
      amenities: ["wifi", "power", "security"],
      image: "/images/bus-1.webp",
      departureDate: new Date(),
    };
  } catch (error) {
    console.error("Error fetching bus details:", error);
    throw error;
  }
};

const Booking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const [step, setStep] = useState<"contact-info" | "select-seats" | "confirmation">("contact-info");
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [departureDate, setDepartureDate] = useState<Date | undefined>(new Date());

  // Fetch bus details using react-query
  const { data: bus, isLoading, isError } = useQuery({
    queryKey: ["bus", id],
    queryFn: () => fetchBusDetails(id || ""),
    enabled: !!id, // Only run the query if the ID is available
  });

  // React Hook Form setup
  const form = useForm<z.infer<typeof bookingSchema>>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: user?.user_metadata?.username || "",
      email: user?.email || "",
      phone: "",
      address: "",
      city: "",
      state: "",
      zip: "",
      country: "",
    },
  });

  useEffect(() => {
    if (isError) {
      // Redirect to a 404 page or display an error message
      navigate("/404");
    }
  }, [isError, navigate]);

  useEffect(() => {
    if (user) {
      form.setValue("email", user.email || "");
      form.setValue("name", user?.user_metadata?.username || "");
    }
  }, [user, form]);

  const onSubmit = (values: z.infer<typeof bookingSchema>) => {
    // Handle form submission
    console.log(values);
    setStep("select-seats");
  };

  const handleSeatSelect = (seatNumber: string) => {
    if (selectedSeats.includes(seatNumber)) {
      setSelectedSeats(selectedSeats.filter((seat) => seat !== seatNumber));
    } else {
      setSelectedSeats([...selectedSeats, seatNumber]);
    }
  };

  const proceedToConfirmation = () => {
    if (selectedSeats.length === 0) {
      toast({
        title: "No seats selected",
        description: "Please select at least one seat.",
        variant: "destructive"
      });
      return;
    }

    setIsPaymentOpen(true);
  };

  const confirmBooking = async () => {
    try {
      // In a real app, you would save the booking to Supabase
      // const { data, error } = await supabase
      //   .from('bookings')
      //   .insert({
      //     bus_id: id,
      //     user_id: user?.id,
      //     seats: selectedSeats,
      //     departure_date: departureDate,
      //     status: 'upcoming',
      //     price: bus?.price * selectedSeats.length
      //   });
      
      // if (error) throw error;
      
      setIsPaymentOpen(false);
      setStep("confirmation");
      
      toast({
        title: "Booking confirmed",
        description: "Your seats have been reserved successfully!"
      });
    } catch (error) {
      console.error("Error confirming booking:", error);
      toast({
        title: "Error",
        description: "There was an error processing your booking. Please try again.",
        variant: "destructive"
      });
    }
  };

  // Function to generate seat layout (example)
  const generateSeatLayout = () => {
    if (!bus) return [];
    
    const rows = ["A", "B", "C", "D"];
    const seatsPerRow = 4;
    const layout: JSX.Element[] = [];

    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      const seats: JSX.Element[] = [];
      for (let j = 1; j <= seatsPerRow; j++) {
        const seatNumber = `${row}${j}`;
        const isAvailable = bus.availableSeats > i * seatsPerRow + j - 1;
        seats.push(
          <TooltipProvider key={seatNumber}>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className={cn(
                    "rounded-none w-12 h-12 border-input hover:bg-accent hover:text-accent-foreground",
                    !isAvailable && "opacity-50 cursor-not-allowed",
                    selectedSeats.includes(seatNumber) && "bg-green-500 text-white hover:bg-green-600",
                  )}
                  disabled={!isAvailable}
                  onClick={() => handleSeatSelect(seatNumber)}
                >
                  {seatNumber}
                </Button>
              </TooltipTrigger>
              <TooltipContent className="text-xs">
                {isAvailable ? `Seat ${seatNumber}` : "Seat Unavailable"}
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        );
      }
      layout.push(
        <div key={row} className="flex justify-center gap-2">
          {seats}
        </div>
      );
    }
    return layout;
  };
  
  // Fix for the typeError on line 191
  const showSeatSelection = step === "select-seats";
  const showConfirmation = step === "confirmation";
  
  return (
    <div className="page-transition py-20 min-h-screen">
      <div className="container mx-auto px-4">
        {isLoading && <p>Loading bus details...</p>}
        {isError && <p>Error loading bus details.</p>}
        {!isLoading && !isError && bus && (
          <>
            <h1 className="text-2xl font-bold mb-4">
              Book {bus.name} from {bus.departureLocation} to {bus.arrivalLocation}
            </h1>

            {step === "contact-info" && (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input placeholder="johndoe@example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone</FormLabel>
                        <FormControl>
                          <Input placeholder="+15551234567" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Address</FormLabel>
                        <FormControl>
                          <Input placeholder="123 Main St" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="city"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>City</FormLabel>
                          <FormControl>
                            <Input placeholder="New York" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="state"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>State</FormLabel>
                          <FormControl>
                            <Input placeholder="NY" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="zip"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Zip Code</FormLabel>
                          <FormControl>
                            <Input placeholder="10001" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="country"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Country</FormLabel>
                          <FormControl>
                            <Input placeholder="USA" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <Button type="submit">Proceed to Select Seats</Button>
                </form>
              </Form>
            )}
            
            {showSeatSelection && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Select Your Seats</h2>
                <p>
                  Departure Date: {departureDate ? format(departureDate, "PPP") : "Not selected"}
                  <Button variant="link" size="sm" onClick={() => setIsCalendarOpen(true)}>
                    Change Date
                  </Button>
                </p>
                <Dialog open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
                  <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                      <DialogTitle>Select Departure Date</DialogTitle>
                      <DialogDescription>
                        Please select the date you wish to travel.
                      </DialogDescription>
                    </DialogHeader>
                    <Calendar
                      mode="single"
                      selected={departureDate}
                      onSelect={setDepartureDate}
                      className="rounded-md border"
                    />
                  </DialogContent>
                </Dialog>
                <div className="grid gap-4">
                  {generateSeatLayout()}
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="terms" />
                  <Label htmlFor="terms" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed flex items-center">
                    I agree to the <Button variant="link" size="sm" onClick={() => setIsTermsOpen(true)}>terms and conditions</Button>
                  </Label>
                  <Dialog open={isTermsOpen} onOpenChange={setIsTermsOpen}>
                    <DialogContent className="sm:max-w-[425px]">
                      <DialogHeader>
                        <DialogTitle>Terms and Conditions</DialogTitle>
                        <DialogDescription>
                          Please read and accept the terms and conditions before proceeding.
                        </DialogDescription>
                      </DialogHeader>
                      <p>
                        These terms and conditions govern your use of our service. By using our service, you agree to these terms and conditions.
                      </p>
                    </DialogContent>
                  </Dialog>
                </div>
                <Button onClick={proceedToConfirmation} disabled={selectedSeats.length === 0}>
                  Proceed to Payment
                </Button>
                <Sheet open={isPaymentOpen} onOpenChange={setIsPaymentOpen}>
                  <SheetContent>
                    <SheetHeader>
                      <SheetTitle>Payment Information</SheetTitle>
                    </SheetHeader>
                    <p>
                      Please enter your payment information to complete your booking.
                    </p>
                    <Button onClick={confirmBooking}>Confirm Payment</Button>
                  </SheetContent>
                </Sheet>
              </div>
            )}
            
            {showConfirmation && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Booking Confirmation</h2>
                <p>
                  Thank you for your booking! A confirmation email has been sent to your email address.
                </p>
                <p>
                  Selected Seats: {selectedSeats.join(", ")}
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Booking;
