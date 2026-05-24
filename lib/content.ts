export type Product = {
  id: string;
  name: string;
  category: string;
  price: string;
  image: string;
  rating: number;
  description: string;
  benefits: string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  author: string;
  readingTime: string;
  image: string;
  content: string;
};

export const products: Product[] = [
  {
    id: 'agri-glow',
    name: 'Agri Glow Fertility Mix',
    category: 'Agro Care',
    price: '₹1299',
    image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80',
    rating: 4.9,
    description: 'Strengthen crop vitality and protect the harvest with a sustainable agro care formulation.',
    benefits: ['Soil health boost', 'Fast germination', 'Eco friendly']
  },
  {
    id: 'wellness-shield',
    name: 'Wellness Shield Daily Tablets',
    category: 'Health Care',
    price: '₹749',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80',
    rating: 4.8,
    description: 'Nutrition-rich daily support tablets designed for modern families and busy professionals.',
    benefits: ['Immune support', 'Energy balance', 'Natural ingredients']
  },
  {
    id: 'pure-radiance',
    name: 'Pure Radiance Skin Serum',
    category: 'Personal Care',
    price: '₹999',
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80',
    rating: 4.7,
    description: 'A gentle glow serum created with botanical extracts for nourished, radiant skin.',
    benefits: ['Hydration', 'Glow boost', 'Safe for daily use']
  },
  {
    id: 'organic-e-nector',
    name: 'Organic E-Nector Meal Formula',
    category: 'Nutrition',
    price: '₹1199',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80',
    rating: 4.6,
    description: 'Complete nutrition formula for wellness, energy and digestive balance.',
    benefits: ['Plant protein', 'Vitamins rich', 'Digestive care']
  },
  {
    id: 'wellness-harmony',
    name: 'Wellness Harmony Essential Oil',
    category: 'Wellness',
    price: '₹549',
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=900&q=80',
    rating: 4.5,
    description: 'A calming aroma blend for balanced moods, restful sleep and better focus.',
    benefits: ['Calming effect', 'Natural fragrance', 'Stress relief']
  }
];

export const faqs = [
  {
    question: 'How do I become a distributor?',
    answer: 'Complete the registration journey, submit KYC documents, and receive your distributor ID within 48 hours, then start placing orders and building your team.'
  },
  {
    question: 'What is the earning plan?',
    answer: 'Our income model includes retail bonuses, team commissions, leadership rewards and product launch incentives designed for long-term growth.'
  },
  {
    question: 'Can I order products online?',
    answer: 'Yes, our catalog and mobile app provide a complete shopping experience with secure checkout, delivery tracking and customer support.'
  },
  {
    question: 'Do you offer training for distributors?',
    answer: 'We provide onboarding webinars, regional workshops, digital marketing assets and mentor-led sessions for every distributor.'
  },
  {
    question: 'What are the product categories?',
    answer: 'Our portfolio includes Health Care, Personal Care, Agro Care, Nutrition, Wellness, Organic Products and Daily Essentials.'
  }
];

export const blogPosts: BlogPost[] = [
  {
    slug: 'direct-selling-growth-2026',
    title: 'Direct Selling for Indian Entrepreneurs: The Growth Path Ahead',
    category: 'Business Growth',
    excerpt: 'Explore why direct selling is emerging as a powerful income model for Indian professionals and how wellness brands are leading the shift.',
    date: 'May 18, 2026',
    author: 'Riya Kapoor',
    readingTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=900&q=80',
    content: 'Direct selling builds wealth through relationships, real products, and a trusted community. In India, a new generation of distributors is choosing wellness portfolios that blend quality with ethical marketing. When you partner with a brand that offers strong training, mobile tools and a supportive team, growth becomes predictable. Our platform helps you convert local networks into sustainable income with clear rewards for every step of your journey.'
  },
  {
    slug: 'wellness-at-work',
    title: 'Wellness Habits for Busy Leaders',
    category: 'Wellness',
    excerpt: 'Simple daily routines that boost energy, mind clarity and professional performance for corporate leaders and entrepreneurs.',
    date: 'April 28, 2026',
    author: 'Ankit Sharma',
    readingTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
    content: 'Strong wellness habits start with consistency: nutrient-rich meals, hydration, and short breaks for movement. Branded health supplements can support immunity and focus, while mindful self-care routines help leaders sustain momentum. We recommend a balanced plan that includes organic nutrition, herbal formulas, and team accountability to keep every distributor at peak performance.'
  },
  {
    slug: 'building-with-integrity',
    title: 'How to Build a Direct Selling Business with Integrity',
    category: 'Ethics',
    excerpt: 'Ethical customer care, transparent communication and product excellence are the foundation of a sustainable distributor network.',
    date: 'March 12, 2026',
    author: 'Priya Mehra',
    readingTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=80',
    content: 'Integrity in direct selling means putting customer needs first, sharing accurate product benefits, and supporting every team member. With the right corporate culture, distributors earn loyalty from customers and respect from their peers. Our business model rewards honest recommendations and long-term relationships above quick sales.'
  }
];
