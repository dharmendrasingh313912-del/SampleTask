import type { LucideIcon } from "lucide-react";
import {
  Apple,
  Baby,
  Beer,
  Bitcoin,
  Calendar,
  Car,
  Clock,
  Coffee,
  CreditCard,
  Dessert,
  Dog,
  DollarSign,
  ListOrdered,
  Moon,
  Music,
  Phone,
  Repeat,
  ShoppingBag,
  Smartphone,
  Sun,
  Truck,
  Users,
  Utensils,
  UtensilsCrossed,
  Wifi,
  Wine,
  Zap
} from "lucide-react";

export type AmenityConfig = {
  icon: LucideIcon;
  displayName: string;
};

export const amenityConfig: Record<string, AmenityConfig> = {
  wifi: {
    icon: Wifi,
    displayName: "Free WiFi"
  },
  outdoorSeating: {
    icon: Sun,
    displayName: "Outdoor Seating"
  },
  wheelchairAccessible: {
    icon: Users,
    displayName: "Wheelchair Accessible"
  },
  parking: {
    icon: Car,
    displayName: "Parking Available"
  },
  reservations: {
    icon: Calendar,
    displayName: "Accepts Reservations"
  },
  takeout: {
    icon: ShoppingBag,
    displayName: "Takeout Available"
  },
  delivery: {
    icon: Truck,
    displayName: "Delivery Available"
  },
  acceptsCreditCards: {
    icon: CreditCard,
    displayName: "Accepts Credit Cards"
  },
  goodForKids: {
    icon: Baby,
    displayName: "Good for Kids"
  },
  goodForGroups: {
    icon: Users,
    displayName: "Good for Groups"
  },
  petFriendly: {
    icon: Dog,
    displayName: "Pet Friendly"
  },
  goodForLunch: {
    icon: Utensils,
    displayName: "Good for Lunch"
  },
  goodForBreakfast: {
    icon: Coffee,
    displayName: "Good for Breakfast"
  },
  goodForBrunch: {
    icon: UtensilsCrossed,
    displayName: "Good for Brunch"
  },
  goodForDessert: {
    icon: Dessert,
    displayName: "Good for Dessert"
  },
  goodForHappyHour: {
    icon: Wine,
    displayName: "Good for Happy Hour"
  },
  goodForLateNight: {
    icon: Moon,
    displayName: "Good for Late Night"
  },
  fullBar: {
    icon: Wine,
    displayName: "Full Bar"
  },
  beerAndWineOnly: {
    icon: Beer,
    displayName: "Beer & Wine Only"
  },
  liveMusic: {
    icon: Music,
    displayName: "Live Music"
  },
  onlineOrdering: {
    icon: Smartphone,
    displayName: "Online Ordering"
  },
  onlineWaitlist: {
    icon: ListOrdered,
    displayName: "Online Waitlist"
  },
  acceptsApplePay: {
    icon: Apple,
    displayName: "Accepts Apple Pay"
  },
  fastDelivery: {
    icon: Zap,
    displayName: "Fast Delivery"
  },
  freeDelivery: {
    icon: DollarSign,
    displayName: "Free Delivery"
  },
  lowDeliveryFee: {
    icon: DollarSign,
    displayName: "Low Delivery Fee"
  },
  open24Hours: {
    icon: Clock,
    displayName: "Open 24 Hours"
  },
  acceptsCrypto: {
    icon: Bitcoin,
    displayName: "Accepts Crypto"
  },
  orderAgain: {
    icon: Repeat,
    displayName: "Order Again"
  },
  onlineAppointments: {
    icon: Phone,
    displayName: "Online Appointments"
  }
};
