
import { useState, useEffect } from "react";
import { Bus, MapPin, Clock, Calendar, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import SearchForm from "@/components/SearchForm";
import { Link } from "react-router-dom";
import { telanganaLocations } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/context/AuthContext";

const Index = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const { user } = useAuth();
  const [popularRoutes, setPopularRoutes] = useState([
    { id: "1", from: "Hyderabad", to: "Warangal", price: 350 },
    { id: "2", from: "Secunderabad", to: "Karimnagar", price: 290 },
    { id: "3", from: "HITEC City", to: "Nizamabad", price: 430 },
    { id: "4", from: "Gachibowli", to: "Khammam", price: 310 },
  ]);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoaded(true);
      console.log("Page loaded successfully");
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  // In a real implementation, fetch popular routes from Supabase
  useEffect(() => {
    const fetchPopularRoutes = async () => {
      try {
        // Example of fetching data from Supabase
        // const { data, error } = await supabase
        //   .from('routes')
        //   .select('*')
        //   .order('bookings_count', { ascending: false })
        //   .limit(4);
        // 
        // if (error) throw error;
        // if (data) setPopularRoutes(data);
      } catch (error) {
        console.error("Error fetching popular routes:", error);
      }
    };

    fetchPopularRoutes();
  }, []);

  const features = [
    {
      icon: <Bus className="h-5 w-5 text-primary" />,
      title: "Live Bus Tracking",
      description: "Track your bus in real-time with GPS precision",
    },
    {
      icon: <MapPin className="h-5 w-5 text-primary" />,
      title: "Route Optimization",
      description: "Always travel the fastest and most efficient routes",
    },
    {
      icon: <Clock className="h-5 w-5 text-primary" />,
      title: "Schedule Alerts",
      description: "Get notified about delays and schedule changes",
    },
    {
      icon: <Calendar className="h-5 w-5 text-primary" />,
      title: "Easy Booking",
      description: "Book tickets in seconds with our simple interface",
    },
  ];

  // Add console log to debug rendering
  console.log("Rendering Index page, isLoaded:", isLoaded);

  return (
    <div className={`min-h-screen transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      {/* Hero Section */}
      <section className="pt-24 pb-16 md:pt-32 md:pb-24 bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-background">
        <div className="container px-4 mx-auto">
          <div className="max-w-4xl mx-auto text-center mb-12 md:mb-16">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 animate-slide-down">
              Smart Bus Travel Made <span className="text-primary">Simple</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto animate-slide-up">
              Book tickets, track buses in real-time, and enjoy optimized routes for the perfect journey in Telangana.
            </p>
          </div>

          <SearchForm className="animate-fade-in" />

          <div className="mt-8 flex justify-center">
            <Link to="/buses">
              <Button variant="outline" className="flex items-center">
                <Search className="mr-2 h-4 w-4" />
                Browse All Routes
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Routes Section */}
      <section className="py-16 bg-white dark:bg-background">
        <div className="container px-4 mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">
            Popular Routes
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularRoutes.map((route) => (
              <Link to={`/buses?from=${route.from}&to=${route.to}`} key={route.id}>
                <div className="glass-card p-5 rounded-xl h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <Bus className="h-5 w-5 text-primary" />
                      </div>
                    </div>
                    <div className="text-lg font-bold">₹{route.price}</div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex">
                      <div className="w-8 mr-2">
                        <div className="w-2 h-2 rounded-full bg-primary mx-auto"></div>
                      </div>
                      <div>
                        <p className="font-medium">{route.from}</p>
                        <p className="text-xs text-muted-foreground">Departure</p>
                      </div>
                    </div>
                    
                    <div className="flex">
                      <div className="w-8 mr-2 flex flex-col items-center">
                        <div className="w-0.5 h-10 bg-gray-200"></div>
                      </div>
                      <div className="text-xs text-muted-foreground pt-2">
                        Direct route
                      </div>
                    </div>
                    
                    <div className="flex">
                      <div className="w-8 mr-2">
                        <div className="w-2 h-2 rounded-full bg-red-500 mx-auto"></div>
                      </div>
                      <div>
                        <p className="font-medium">{route.to}</p>
                        <p className="text-xs text-muted-foreground">Arrival</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900/30">
        <div className="container px-4 mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">
            Why Choose SmartBus
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={feature.title}
                className="glass-panel rounded-xl p-6 hover:shadow-glass transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-medium mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <h3 className="text-xl font-medium mb-4">
              Ready to experience better bus travel in Telangana?
            </h3>
            <Link to="/buses">
              <Button size="lg" className="mt-2">Get Started</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white dark:bg-background py-8 border-t">
        <div className="container px-4 mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <p className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600">
                SmartBus
              </p>
              <p className="text-sm text-muted-foreground">
                © 2023 SmartBus Telangana. All rights reserved.
              </p>
            </div>
            <div className="flex space-x-6">
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground">
                Terms
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground">
                Privacy
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground">
                Help
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground">
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
