import type { Deal } from "../types";

export const deals: Deal[] = [
  {
    id: "deal-001",
    type: "Closed",
    propertyDescription: "3 BHK Villa sold",
    location: "Gangapur Road",
    valueRange: "₹ 1.8 – 2.1 Cr",
    timestamp: "2 hours ago",
    isCompleted: true,
    imageUrl:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=100&q=70",
  },
  {
    id: "deal-002",
    type: "In Progress",
    propertyDescription: "Commercial showroom lease in progress",
    location: "College Road",
    valueRange: "₹ 65,000/mo",
    timestamp: "5 hours ago",
    isCompleted: false,
    imageUrl:
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=100&q=70",
  },
  {
    id: "deal-003",
    type: "Closed",
    propertyDescription: "2 BHK apartment rental closed",
    location: "Indira Nagar",
    valueRange: "₹ 28,000/mo",
    timestamp: "Yesterday",
    isCompleted: true,
    imageUrl:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=100&q=70",
  },
  {
    id: "deal-004",
    type: "Closed",
    propertyDescription: "Premium plot sale closed",
    location: "Pathardi Phata",
    valueRange: "₹ 45 – 55 Lakh",
    timestamp: "2 days ago",
    isCompleted: true,
    imageUrl:
      "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=100&q=70",
  },
];
