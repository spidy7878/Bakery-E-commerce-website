import { Product, Category, Testimonial } from "../types";

export const products: Product[] = [
  {
    id: 1,
    name: "Chocolate Croissant",
    price: 4.99,
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=300&fit=crop",
    category: "pastries",
  },
  {
    id: 2,
    name: "Red Velvet Cake",
    price: 32.99,
    image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=400&h=300&fit=crop",
    category: "cakes",
  },
  {
    id: 3,
    name: "Chocolate Chip Cookies",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=300&fit=crop",
    category: "cookies",
  },
  {
    id: 4,
    name: "Blueberry Muffin",
    price: 3.99,
    image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=400&h=300&fit=crop",
    category: "pastries",
  },
  {
    id: 5,
    name: "Strawberry Cheesecake",
    price: 28.99,
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&h=300&fit=crop",
    category: "cakes",
  },
  {
    id: 6,
    name: "Macarons Box",
    price: 18.99,
    image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=400&h=300&fit=crop",
    category: "cookies",
  },
];

export const categories: Category[] = [
  {
    id: 1,
    name: "Cakes",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
    description: "Delicious handcrafted cakes for every occasion",
  },
  {
    id: 2,
    name: "Cookies",
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=300&fit=crop",
    description: "Fresh-baked cookies made with love",
  },
  {
    id: 3,
    name: "Pastries",
    image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=400&h=300&fit=crop",
    description: "Flaky, buttery pastries baked fresh daily",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Regular Customer",
    content:
      "The best bakery in town! Their chocolate croissants are absolutely divine. I order from them every weekend for our family breakfast.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    rating: 5,
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Food Blogger",
    content:
      "As a food blogger, I've tried countless bakeries. Sweet Delights stands out for their quality ingredients and authentic flavors. Highly recommended!",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    rating: 5,
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Event Planner",
    content:
      "I always choose Sweet Delights for my clients' events. Their custom cakes are stunning and taste even better than they look!",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    rating: 5,
  },
];
