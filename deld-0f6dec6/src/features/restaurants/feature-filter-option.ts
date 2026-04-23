const FEATURE_FILTER_OPTIONS = {
  acceptsApplePay: "Accepts Apple Pay",
  acceptsCreditCards: "Accepts Credit Cards",
  acceptsCrypto: "Accepts Crypto",
  beerAndWineOnly: "Beer and Wine Only",
  delivery: "Delivery",
  fastDelivery: "Fast Delivery",
  freeDelivery: "Free Delivery",
  fullBar: "Full Bar",
  goodForBreakfast: "Good for Breakfast",
  goodForBrunch: "Good for Brunch",
  goodForDessert: "Good for Dessert",
  goodForDinner: "Good for Dinner",
  goodForGroups: "Good for Groups",
  goodForHappyHour: "Good for Happy Hour",
  goodForKids: "Good for Kids",
  goodForLateNight: "Good for Late Night",
  goodForLunch: "Good for Lunch",
  liveMusic: "Live Music",
  lowDeliveryFee: "Low Delivery Fee",
  onlineAppointments: "Online Appointments",
  onlineOrdering: "Online Ordering",
  onlineWaitlist: "Online Waitlist",
  open24Hours: "Open 24 Hours",
  orderAgain: "Order Again",
  outdoorSeating: "Outdoor Seating",
  parking: "Parking",
  petFriendly: "Pet Friendly",
  reservations: "Reservations",
  takeout: "Takeout",
  wheelchairAccessible: "Wheelchair Accessible",
  wifi: "WiFi"
} as const satisfies Record<string, string>;

const FEATURE_FILTER_VALUES = Object.keys(FEATURE_FILTER_OPTIONS) as readonly (keyof typeof FEATURE_FILTER_OPTIONS)[];

export { FEATURE_FILTER_OPTIONS, FEATURE_FILTER_VALUES };
