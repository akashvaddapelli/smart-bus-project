
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Adding Telangana locations data
export const telanganaLocations = {
  hyderabad: [
    "Hyderabad",
    "Secunderabad",
    "Gachibowli",
    "HITEC City",
    "Kukatpally",
    "Miyapur",
    "Uppal",
    "Dilsukhnagar",
    "LB Nagar",
    "Mehdipatnam",
    "Ameerpet",
    "Begumpet",
    "Banjara Hills",
    "Jubilee Hills",
    "Shamshabad",
  ],
  otherDistricts: [
    "Warangal",
    "Nizamabad",
    "Karimnagar",
    "Khammam",
    "Nalgonda",
    "Mahabubnagar",
    "Rangareddy",
    "Medchal",
    "Sangareddy",
    "Siddipet",
  ]
};
