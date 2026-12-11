export const requestStatuses = [
  "Submitted",
  "Under Review",
  "Added to Catalog",
  "Not Planned",
] as const;

export type RequestStatus = (typeof requestStatuses)[number];

export type CustomerRequest = {
  id: string;
  product: string;
  description: string;
  brand: string;
  customer: string;
  email: string;
  phone: string;
  date: string;
  status: RequestStatus;
  notes: string;
};

export type WishlistItem = {
  id: string;
  product: string;
  category: string;
  saves: number;
};

export const adminRequests: CustomerRequest[] = [
  { id: "r-24", product: "Imported Strawberry Candy", description: "Japanese-style strawberry gummies, if available.", brand: "", customer: "Sarah Johnson", email: "sarah.j@example.com", phone: "(555) 123-4567", date: "2026-12-02", status: "Under Review", notes: "Checked with supplier — possible to source next month. Will follow up with customer." },
  { id: "r-23", product: "Organic Almond Milk", description: "Unsweetened, 1L carton", brand: "", customer: "Sarah Johnson", email: "sarah.j@example.com", phone: "(555) 123-4567", date: "2026-11-25", status: "Added to Catalog", notes: "" },
  { id: "r-22", product: "Gluten-Free Crackers", description: "Seed-based preferred", brand: "", customer: "David Kim", email: "d.kim@mail.com", phone: "(555) 234-5678", date: "2026-11-18", status: "Submitted", notes: "" },
  { id: "r-21", product: "Spicy Mango Salsa", description: "Fruity, spicy dipping sauce", brand: "", customer: "Sarah Johnson", email: "sarah.j@example.com", phone: "(555) 123-4567", date: "2026-11-10", status: "Not Planned", notes: "Supplier minimum order is too high." },
  { id: "r-20", product: "Korean Seaweed Snacks", description: "Roasted, lightly salted", brand: "gimMe", customer: "Michael Chen", email: "m.chen@mail.com", phone: "(555) 345-6789", date: "2026-11-05", status: "Under Review", notes: "" },
  { id: "r-19", product: "Coconut Water", description: "Unsweetened, 500ml", brand: "Vita Coco", customer: "Priya Patel", email: "priya.p@mail.com", phone: "(555) 456-7890", date: "2026-10-28", status: "Added to Catalog", notes: "" },
  { id: "r-18", product: "Oat Milk Barista Blend", description: "Works well in coffee", brand: "Oatly", customer: "Emma Rodriguez", email: "emma.r@mail.com", phone: "(555) 567-8901", date: "2026-10-26", status: "Submitted", notes: "" },
  { id: "r-17", product: "Dark Chocolate Almonds", description: "70% cacao, resealable bag", brand: "", customer: "Olivia Brown", email: "olivia.b@mail.com", phone: "(555) 678-9012", date: "2026-10-24", status: "Under Review", notes: "" },
  { id: "r-16", product: "Instant Ramen Variety Pack", description: "Mild flavors for kids", brand: "Nissin", customer: "Liam Nguyen", email: "liam.n@mail.com", phone: "(555) 789-0123", date: "2026-10-22", status: "Added to Catalog", notes: "" },
  { id: "r-15", product: "Sparkling Water", description: "Lemon or lime, 12 pack", brand: "", customer: "Ava Martinez", email: "ava.m@mail.com", phone: "(555) 890-1234", date: "2026-10-20", status: "Submitted", notes: "" },
  { id: "r-14", product: "Basmati Rice", description: "5 lb bag, aged", brand: "", customer: "Noah Davis", email: "noah.d@mail.com", phone: "(555) 901-2345", date: "2026-10-18", status: "Under Review", notes: "" },
  { id: "r-13", product: "Whole Wheat Tortillas", description: "Large size, 10 count", brand: "", customer: "Isabella Lee", email: "isabella.l@mail.com", phone: "(555) 012-3456", date: "2026-10-16", status: "Added to Catalog", notes: "" },
  { id: "r-12", product: "Peanut Butter Cups", description: "Mini size, bulk bag", brand: "", customer: "Ethan Walker", email: "ethan.w@mail.com", phone: "(555) 111-2222", date: "2026-10-14", status: "Not Planned", notes: "Already covered by existing chocolate range." },
  { id: "r-11", product: "Green Tea Bags", description: "Jasmine, 40 count", brand: "", customer: "Mia Hall", email: "mia.h@mail.com", phone: "(555) 222-3333", date: "2026-10-12", status: "Under Review", notes: "" },
  { id: "r-10", product: "Baby Wipes Sensitive", description: "Fragrance free, 80 count", brand: "", customer: "Lucas Young", email: "lucas.y@mail.com", phone: "(555) 333-4444", date: "2026-10-10", status: "Under Review", notes: "" },
  { id: "r-09", product: "Hummus Single Serve", description: "Classic, grab-and-go cups", brand: "", customer: "Sophia King", email: "sophia.k@mail.com", phone: "(555) 444-5555", date: "2026-10-08", status: "Submitted", notes: "" },
  { id: "r-08", product: "Protein Bars", description: "Low sugar, chocolate flavor", brand: "", customer: "Mason Wright", email: "mason.w@mail.com", phone: "(555) 555-6666", date: "2026-10-06", status: "Under Review", notes: "" },
  { id: "r-07", product: "Rose Syrup", description: "For drinks and desserts", brand: "", customer: "Amelia Scott", email: "amelia.s@mail.com", phone: "(555) 666-7777", date: "2026-10-04", status: "Not Planned", notes: "Too niche for now." },
  { id: "r-06", product: "Frozen Paratha", description: "Plain, 5 count", brand: "", customer: "Priya Patel", email: "priya.p@mail.com", phone: "(555) 456-7890", date: "2026-10-02", status: "Submitted", notes: "" },
  { id: "r-05", product: "Mango Pickle", description: "Medium spice, glass jar", brand: "", customer: "Logan Green", email: "logan.g@mail.com", phone: "(555) 777-8888", date: "2026-09-30", status: "Under Review", notes: "" },
  { id: "r-04", product: "Lactose-Free Milk", description: "Half gallon", brand: "", customer: "Harper Adams", email: "harper.a@mail.com", phone: "(555) 888-9999", date: "2026-09-28", status: "Added to Catalog", notes: "" },
  { id: "r-03", product: "Mixed Nuts Unsalted", description: "16 oz resealable", brand: "", customer: "Jacob Baker", email: "jacob.b@mail.com", phone: "(555) 999-0000", date: "2026-09-26", status: "Submitted", notes: "" },
  { id: "r-02", product: "Dish Soap Lemon", description: "Concentrated, 24 oz", brand: "", customer: "Evelyn Clark", email: "evelyn.c@mail.com", phone: "(555) 101-2020", date: "2026-09-24", status: "Under Review", notes: "" },
  { id: "r-01", product: "Honey Roasted Cashews", description: "Small snack pack", brand: "", customer: "Henry Lewis", email: "henry.l@mail.com", phone: "(555) 303-4040", date: "2026-09-22", status: "Submitted", notes: "" },
];

export const adminWishlist: WishlistItem[] = [
  { id: "w-1", product: "Classic Chocolate Bar", category: "Chocolates", saves: 18 },
  { id: "w-2", product: "Fresh Smoothie", category: "Drinks", saves: 14 },
  { id: "w-3", product: "Baby Diapers", category: "Baby Essentials", saves: 11 },
  { id: "w-4", product: "Deli Sandwich", category: "Fresh Deli", saves: 9 },
  { id: "w-5", product: "Sour Candy", category: "Snacks", saves: 7 },
  { id: "w-6", product: "Whole Milk", category: "Groceries", saves: 5 },
];