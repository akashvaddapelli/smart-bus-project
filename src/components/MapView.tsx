
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { Locate } from "lucide-react";
import { Button } from "./ui/button";
import { useToast } from "@/hooks/use-toast";

// Fix Leaflet icon issues
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

// Default icon setup for Leaflet
let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

L.Marker.prototype.options.icon = DefaultIcon;

// Create a custom bus icon
const busIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  className: 'bus-icon',
});

// Create a user location icon
const userLocationIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  className: 'user-location-icon',
});

type Location = {
  lat: number;
  lng: number;
};

type MapViewProps = {
  busLocation: Location;
  busId: string;
  route: Location[];
  stops: {
    location: Location;
    name: string;
    arrivalTime: string;
  }[];
  className?: string;
};

// Component to handle location control functionality
const LocationControl = () => {
  const map = useMap();
  const { toast } = useToast();
  const [userLocation, setUserLocation] = useState<Location | null>(null);
  const watchIdRef = useRef<number | null>(null);

  useEffect(() => {
    // Set up location watching that updates every 3 seconds
    const setupWatchPosition = () => {
      if (!navigator.geolocation) {
        toast({
          title: "Error",
          description: "Geolocation is not supported by your browser",
          variant: "destructive",
        });
        return;
      }

      // Clear any existing watch
      if (watchIdRef.current) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }

      watchIdRef.current = navigator.geolocation.watchPosition(
        (position) => {
          const location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          setUserLocation(location);
          map.setView([location.lat, location.lng], 13);
          toast({
            title: "Location updated",
            description: "Your location is being tracked in real-time",
          });
        },
        (error) => {
          let errorMessage = "Unknown error occurred";
          switch (error.code) {
            case error.PERMISSION_DENIED:
              errorMessage = "Location permission denied";
              break;
            case error.POSITION_UNAVAILABLE:
              errorMessage = "Location information is unavailable";
              break;
            case error.TIMEOUT:
              errorMessage = "The request to get location timed out";
              break;
          }
          toast({
            title: "Error",
            description: errorMessage,
            variant: "destructive",
          });
        },
        { 
          enableHighAccuracy: true, 
          maximumAge: 0,
          timeout: 3000 // 3 seconds
        }
      );
    };

    return () => {
      // Clean up the watch when component unmounts
      if (watchIdRef.current) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
    };
  }, [map, toast]);

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      toast({
        title: "Error",
        description: "Geolocation is not supported by your browser",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Locating",
      description: "Finding your current location and enabling real-time tracking...",
    });

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const location = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };
        setUserLocation(location);
        map.setView([location.lat, location.lng], 13);
        
        // Start watching position after getting initial location
        const watchId = navigator.geolocation.watchPosition(
          (position) => {
            const updatedLocation = {
              lat: position.coords.latitude,
              lng: position.coords.longitude,
            };
            setUserLocation(updatedLocation);
          },
          (error) => {
            let errorMessage = "Unknown error occurred";
            switch (error.code) {
              case error.PERMISSION_DENIED:
                errorMessage = "Location permission denied";
                break;
              case error.POSITION_UNAVAILABLE:
                errorMessage = "Location information is unavailable";
                break;
              case error.TIMEOUT:
                errorMessage = "The request to get location timed out";
                break;
            }
            toast({
              title: "Error",
              description: errorMessage,
              variant: "destructive",
            });
          },
          { 
            enableHighAccuracy: true,
            maximumAge: 0,
            timeout: 3000 // Update every 3 seconds
          }
        );
        
        watchIdRef.current = watchId;
      },
      (error) => {
        let errorMessage = "Unknown error occurred";
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = "Location permission denied";
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = "Location information is unavailable";
            break;
          case error.TIMEOUT:
            errorMessage = "The request to get location timed out";
            break;
        }
        toast({
          title: "Error",
          description: errorMessage,
          variant: "destructive",
        });
      },
      { enableHighAccuracy: true }
    );
  };

  return (
    <div className="absolute bottom-4 left-4 z-[1000]">
      <Button 
        onClick={handleGetLocation}
        className="glass-panel rounded-lg flex items-center justify-center"
        variant="outline"
        size="sm"
      >
        <Locate className="h-4 w-4 mr-1" />
        Track My Location
      </Button>

      {userLocation && (
        <Marker 
          position={[userLocation.lat, userLocation.lng]} 
          icon={userLocationIcon}
        >
          <Popup>
            You are here
          </Popup>
        </Marker>
      )}
    </div>
  );
};

const MapView = ({ busLocation, busId, route, stops, className }: MapViewProps) => {
  const [isLoaded, setIsLoaded] = useState(false);

  // Simulate map loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Calculate center position for the map
  const center = busLocation || { lat: 17.3850, lng: 78.4867 }; // Default to Hyderabad

  return (
    <div className={cn("relative h-full rounded-xl overflow-hidden", className)}>
      {!isLoaded ? (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-8 w-8 rounded-full border-2 border-primary border-t-transparent animate-spin"></div>
        </div>
      ) : (
        <div className="absolute inset-0">
          <MapContainer 
            className="h-full w-full"
            center={[center.lat, center.lng]}
            zoom={10} 
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />
            
            {/* Route line */}
            <Polyline 
              pathOptions={{ color: "rgba(59, 130, 246, 0.5)", weight: 8 }}
              positions={route.map(point => [point.lat, point.lng])} 
            />
            
            {/* Bus location marker */}
            <Marker position={[busLocation.lat, busLocation.lng]}>
              <Popup>
                Bus #{busId} <br />
                Current Location
              </Popup>
            </Marker>
            
            {/* Stop markers */}
            {stops.map((stop, index) => (
              <Marker 
                key={index}
                position={[stop.location.lat, stop.location.lng]}
              >
                <Popup>
                  {stop.name} <br />
                  Arrival: {stop.arrivalTime}
                </Popup>
              </Marker>
            ))}
            
            {/* Add location control to map */}
            <LocationControl />
          </MapContainer>
          
          {/* Map info overlay */}
          <div className="absolute top-4 left-4 z-[1000] glass-panel rounded-lg p-3 text-sm">
            <div className="font-medium mb-1">Bus #{busId}</div>
            <div className="text-muted-foreground text-xs">Live tracking enabled</div>
          </div>
        </div>
      )}
      
      {/* Map controls would typically interact with the Leaflet map through useMap hook in real implementation */}
      <div className="absolute bottom-4 right-4 z-[1000] flex flex-col space-y-2">
        <button className="glass-panel h-10 w-10 rounded-lg flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m3 11 8-8 8 8"></path>
            <path d="m3 20 8-8 8 8"></path>
          </svg>
        </button>
        <button className="glass-panel h-10 w-10 rounded-lg flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m3 4 8 8-8 8"></path>
            <path d="m12 4 8 8-8 8"></path>
          </svg>
        </button>
        <button className="glass-panel h-10 w-10 rounded-lg flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" x2="12" y1="8" y2="16"></line>
            <line x1="8" x2="16" y1="12" y2="12"></line>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default MapView;
