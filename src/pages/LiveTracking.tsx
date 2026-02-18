import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Bus, Clock, Info, MapPin, AlertTriangle, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import MapView from "@/components/MapView";

// Mock data with Indian locations
const mockBusDetails = {
  id: "1",
  name: "Telangana Express",
  type: "Executive Coach",
  departureTime: "08:30",
  arrivalTime: "11:45",
  duration: "3h 15m",
  departureLocation: "Hyderabad",
  arrivalLocation: "Warangal",
  departureDate: "2023-07-15",
  currentLocation: { lat: 17.3850, lng: 78.4867 }, // Hyderabad coordinates
  status: "on-time",
  driver: "Rajesh Kumar",
  estimatedArrival: "11:45 AM (On time)",
  delays: [],
  stops: [
    {
      name: "Hyderabad Central Bus Station",
      location: { lat: 17.3850, lng: 78.4867 },
      time: "08:30",
      status: "completed"
    },
    {
      name: "Secunderabad",
      location: { lat: 17.4399, lng: 78.4983 },
      time: "09:15",
      status: "upcoming"
    },
    {
      name: "Warangal Bus Station",
      location: { lat: 17.9689, lng: 79.5941 },
      time: "11:45",
      status: "upcoming"
    }
  ],
  route: [
    { lat: 17.3850, lng: 78.4867 }, // Hyderabad
    { lat: 17.4399, lng: 78.4983 }, // Secunderabad
    { lat: 17.9689, lng: 79.5941 }, // Warangal
  ],
  lastUpdated: "2 mins ago",
  currentSpeed: "65 km/h",
  nextStop: "Secunderabad",
  nextStopEta: "09:15 AM",
  notifications: [
    { type: "info", message: "Bus departed from Hyderabad on time", time: "08:30 AM" },
  ]
};

const LiveTracking = () => {
  const { id } = useParams<{ id: string }>();
  const [busDetails, setBusDetails] = useState(mockBusDetails);
  const [activeTab, setActiveTab] = useState("map");
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate loading data
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Calculate journey progress
    const calculateProgress = () => {
      // In a real app, this would be based on actual route progress
      // For now, we'll simulate it based on time
      const now = new Date();
      const departureTime = new Date();
      departureTime.setHours(8, 30, 0);
      
      const arrivalTime = new Date();
      arrivalTime.setHours(11, 45, 0);
      
      if (now < departureTime) return 0;
      if (now > arrivalTime) return 100;
      
      const totalDuration = arrivalTime.getTime() - departureTime.getTime();
      const elapsedDuration = now.getTime() - departureTime.getTime();
      
      return Math.min(100, Math.round((elapsedDuration / totalDuration) * 100));
    };
    
    setProgress(calculateProgress());
    
    const interval = setInterval(() => {
      setProgress(calculateProgress());
    }, 60000); // Update every minute
    
    return () => clearInterval(interval);
  }, []);

  const statusColor = () => {
    switch (busDetails.status) {
      case "on-time": return "bg-green-500";
      case "delayed": return "bg-amber-500";
      case "very-delayed": return "bg-red-500";
      default: return "bg-gray-500";
    }
  };

  const statusText = () => {
    switch (busDetails.status) {
      case "on-time": return "On Time";
      case "delayed": return "Slightly Delayed";
      case "very-delayed": return "Significantly Delayed";
      default: return "Unknown";
    }
  };

  return (
    <div className="page-transition pt-24 pb-12 min-h-screen">
      <div className="container px-4 mx-auto">
        <div className="mb-6">
          <Link 
            to={-1 as any}
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back
          </Link>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold flex items-center">
                Live Tracking
                <Badge className="ml-3" variant="outline">
                  <span className={`h-2 w-2 rounded-full ${statusColor()} mr-1 animate-pulse`}></span>
                  {statusText()}
                </Badge>
              </h1>
              <p className="text-muted-foreground">
                {busDetails.departureLocation} to {busDetails.arrivalLocation} • Last updated: {busDetails.lastUpdated}
              </p>
            </div>
          </div>
        </div>

        <Tabs defaultValue="map" className="space-y-6" onValueChange={setActiveTab}>
          <div className="flex justify-between items-center">
            <TabsList>
              <TabsTrigger value="map">Map View</TabsTrigger>
              <TabsTrigger value="details">Journey Details</TabsTrigger>
              <TabsTrigger value="updates">Updates</TabsTrigger>
            </TabsList>
            
            <div className="hidden md:block">
              <Button variant="outline" size="sm" className="mr-2">
                <MessageCircle className="h-4 w-4 mr-1" />
                Contact Driver
              </Button>
              <Button size="sm">
                <AlertTriangle className="h-4 w-4 mr-1" />
                Report Issue
              </Button>
            </div>
          </div>
        
          <TabsContent value="map" className="animate-fade-in">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 order-2 lg:order-1">
                {isLoading ? (
                  <div className="h-[500px] glass-card rounded-xl flex items-center justify-center">
                    <div className="h-16 w-16 rounded-full border-t-4 border-b-4 border-primary animate-spin"></div>
                  </div>
                ) : (
                  <div className="h-[500px] glass-card rounded-xl overflow-hidden">
                    <MapView 
                      busLocation={busDetails.currentLocation}
                      busId={busDetails.id}
                      route={busDetails.route}
                      stops={busDetails.stops.map(stop => ({
                        location: stop.location,
                        name: stop.name,
                        arrivalTime: stop.time
                      }))}
                    />
                  </div>
                )}
              </div>
              
              <div className="order-1 lg:order-2">
                <Card className="glass-card">
                  <CardContent className="py-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2.5 rounded-full bg-primary/10">
                        <Bus className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-medium">{busDetails.name}</h3>
                        <p className="text-xs text-muted-foreground">{busDetails.type}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 text-muted-foreground mr-2" />
                        <div>
                          <p className="text-sm font-medium">Current Speed</p>
                          <p className="text-xs text-muted-foreground">{busDetails.currentSpeed}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 text-muted-foreground mr-2" />
                        <div>
                          <p className="text-sm font-medium">Next Stop</p>
                          <p className="text-xs text-muted-foreground">{busDetails.nextStop} ({busDetails.nextStopEta})</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 text-muted-foreground mr-2" />
                        <div>
                          <p className="text-sm font-medium">Est. Arrival</p>
                          <p className="text-xs text-muted-foreground">{busDetails.estimatedArrival}</p>
                        </div>
                      </div>
                    </div>
                    
                    <Separator className="my-4" />
                    
                    <div className="space-y-4">
                      <h3 className="font-medium text-sm">Journey Progress</h3>
                      
                      <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary transition-all duration-500" 
                          style={{ width: `${progress}%` }} 
                        />
                      </div>
                      
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>{busDetails.departureLocation}</span>
                        <span>{progress}%</span>
                        <span>{busDetails.arrivalLocation}</span>
                      </div>
                    </div>
                    
                    <Separator className="my-4" />
                    
                    <div className="space-y-4">
                      <h3 className="font-medium text-sm">Stops</h3>
                      
                      <div className="space-y-2">
                        {busDetails.stops.map((stop, index) => (
                          <div key={index} className="flex">
                            <div className="w-6 mr-2 flex flex-col items-center">
                              <div 
                                className={cn(
                                  "w-2 h-2 rounded-full",
                                  stop.status === "completed" ? "bg-primary" : "bg-gray-300"
                                )}
                              ></div>
                              {index < busDetails.stops.length - 1 && (
                                <div 
                                  className={cn(
                                    "w-0.5 h-10",
                                    busDetails.stops[index + 1].status === "completed" 
                                      ? "bg-primary" 
                                      : "bg-gray-200"
                                  )}
                                ></div>
                              )}
                            </div>
                            <div>
                              <p className="text-sm font-medium">{stop.name}</p>
                              <div className="flex items-center text-xs text-muted-foreground">
                                <Clock className="h-3 w-3 mr-1" />
                                <span>{stop.time}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <div className="mt-4 md:hidden">
                  <Button variant="outline" size="sm" className="mr-2">
                    <MessageCircle className="h-4 w-4 mr-1" />
                    Contact Driver
                  </Button>
                  <Button size="sm">
                    <AlertTriangle className="h-4 w-4 mr-1" />
                    Report Issue
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="details" className="animate-fade-in">
            <Card className="glass-card">
              <CardContent className="py-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div>
                    <h3 className="font-medium mb-4">Bus Information</h3>
                    <dl className="space-y-2">
                      <div className="flex justify-between">
                        <dt className="text-sm text-muted-foreground">Bus Name</dt>
                        <dd className="text-sm font-medium">{busDetails.name}</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-sm text-muted-foreground">Bus Type</dt>
                        <dd className="text-sm font-medium">{busDetails.type}</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-sm text-muted-foreground">Driver</dt>
                        <dd className="text-sm font-medium">{busDetails.driver}</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-sm text-muted-foreground">Current Speed</dt>
                        <dd className="text-sm font-medium">{busDetails.currentSpeed}</dd>
                      </div>
                    </dl>
                  </div>
                  
                  <div>
                    <h3 className="font-medium mb-4">Journey Details</h3>
                    <dl className="space-y-2">
                      <div className="flex justify-between">
                        <dt className="text-sm text-muted-foreground">Departure</dt>
                        <dd className="text-sm font-medium">{busDetails.departureTime}</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-sm text-muted-foreground">From</dt>
                        <dd className="text-sm font-medium">{busDetails.departureLocation}</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-sm text-muted-foreground">Arrival</dt>
                        <dd className="text-sm font-medium">{busDetails.arrivalTime}</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-sm text-muted-foreground">To</dt>
                        <dd className="text-sm font-medium">{busDetails.arrivalLocation}</dd>
                      </div>
                    </dl>
                  </div>
                  
                  <div>
                    <h3 className="font-medium mb-4">Status Information</h3>
                    <dl className="space-y-2">
                      <div className="flex justify-between">
                        <dt className="text-sm text-muted-foreground">Current Status</dt>
                        <dd className="text-sm font-medium flex items-center">
                          <span className={`h-2 w-2 rounded-full ${statusColor()} mr-1`}></span>
                          {statusText()}
                        </dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-sm text-muted-foreground">Est. Arrival</dt>
                        <dd className="text-sm font-medium">{busDetails.estimatedArrival}</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-sm text-muted-foreground">Next Stop</dt>
                        <dd className="text-sm font-medium">{busDetails.nextStop}</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-sm text-muted-foreground">Last Updated</dt>
                        <dd className="text-sm font-medium">{busDetails.lastUpdated}</dd>
                      </div>
                    </dl>
                  </div>
                </div>
                
                <Separator className="my-6" />
                
                <div>
                  <h3 className="font-medium mb-4">Detailed Route Information</h3>
                  
                  <div className="space-y-6">
                    {busDetails.stops.map((stop, index) => (
                      <div key={index} className="flex">
                        <div className="w-8 mr-3 flex flex-col items-center">
                          <div 
                            className={cn(
                              "w-3 h-3 rounded-full border-2",
                              stop.status === "completed" 
                                ? "bg-primary border-primary" 
                                : "bg-white border-gray-300"
                            )}
                          ></div>
                          {index < busDetails.stops.length - 1 && (
                            <div 
                              className={cn(
                                "w-0.5 h-24",
                                busDetails.stops[index + 1].status === "completed" 
                                  ? "bg-primary" 
                                  : "bg-gray-200"
                              )}
                            ></div>
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                            <div>
                              <h4 className="font-medium">{stop.name}</h4>
                              <p className="text-sm text-muted-foreground">
                                Scheduled: {stop.time}
                              </p>
                            </div>
                            <Badge 
                              variant="outline" 
                              className={cn(
                                "mt-2 sm:mt-0",
                                stop.status === "completed" ? "bg-primary/10 text-primary" : ""
                              )}
                            >
                              {stop.status === "completed" ? "Completed" : "Upcoming"}
                            </Badge>
                          </div>
                          
                          {index < busDetails.stops.length - 1 && (
                            <div className="ml-2 text-sm text-muted-foreground">
                              <p>Distance to next stop: {index === 0 ? "42 miles" : "38 miles"}</p>
                              <p>Estimated travel time: {index === 0 ? "1h 45m" : "1h 30m"}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="updates" className="animate-fade-in">
            <Card className="glass-card">
              <CardContent className="py-6">
                <div className="flex items-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-md border border-blue-200 dark:border-blue-700 mb-6">
                  <Info className="h-5 w-5 text-blue-600 dark:text-blue-400 mr-2" />
                  <p className="text-sm text-blue-800 dark:text-blue-300">
                    You'll receive real-time notifications here about your journey
                  </p>
                </div>
                
                <div className="space-y-6">
                  {busDetails.notifications.length > 0 ? (
                    busDetails.notifications.map((notification, index) => (
                      <div 
                        key={index} 
                        className="flex p-4 border rounded-lg"
                      >
                        <div className="w-10 mr-3">
                          <div className={cn(
                            "w-8 h-8 rounded-full flex items-center justify-center",
                            notification.type === "info" ? "bg-blue-100 text-blue-600" :
                            notification.type === "warning" ? "bg-amber-100 text-amber-600" :
                            "bg-red-100 text-red-600"
                          )}>
                            {notification.type === "info" ? (
                              <Info className="h-4 w-4" />
                            ) : (
                              <AlertTriangle className="h-4 w-4" />
                            )}
                          </div>
                        </div>
                        <div>
                          <div className="flex items-center">
                            <p className="font-medium text-sm">{notification.message}</p>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">{notification.time}</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center p-10">
                      <div className="mx-auto w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-3">
                        <Info className="h-6 w-6 text-muted-foreground" />
                      </div>
                      <h3 className="font-medium mb-1">No updates yet</h3>
                      <p className="text-sm text-muted-foreground">
                        Updates about your journey will appear here
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default LiveTracking;
