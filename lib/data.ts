
export interface Category {
  id: string;
  title: string;
  description: string;
  image: string; // URL
  slug: string;
}

export interface Item {
  id: string;
  title: string;
  categoryId: string;
  description: string;
  longDescription: string;
  images: string[]; // URLs
  price: number;
  featured?: boolean;
  specifications: {
    size?: string;
    colors?: string[];
    material?: string;
  };
  video?: string; // URL for Rangoli
}

export interface Review {
  id: string;
  author: string;
  rating: number; // 1-5
  text: string;
  image?: string; // Optional user image or product image with review
}

export const CATEGORIES: Category[] = [
  {
    id: 'c1',
    title: 'Rangoli',
    description: 'Intricate, handmade rangoli designs to brighten your home.',
    image: '/images/cat_rangoli.png', 
    slug: 'rangoli',
  },
  {
    id: 'c2',
    title: 'Woolen Mats',
    description: 'Soft, handcrafted woolen mats for a cozy touch.',
    image: '/images/cat_woolen_mat.png',
    slug: 'woolen-mats',
  },
  {
    id: 'c3',
    title: 'Handmade Gifts',
    description: 'Unique gifts made with love for your special ones.',
    image: '/images/cat_gifts.png',
    slug: 'handmade-gifts',
  },
  {
    id: 'c4',
    title: 'Portraits',
    description: 'Lifelike portraits capturing your most cherished memories.',
    image: '/images/cat_portrait.png',
    slug: 'portraits',
  },
];

export const ITEMS: Item[] = [
  // RANGOLI
  {
    id: 'r1',
    title: 'Peacock Rangoli',
    categoryId: 'c1',
    description: 'Vibrant peacock design for festive occasions.',
    longDescription: 'A stunning, handcrafted peacock rangoli made with precision and care. Perfect for Diwali, weddings, and housewarming ceremonies. The colors are vibrant and long-lasting.',
    images: [
      '/images/item_peacock.png',
      '/images/cat_rangoli.png',
    ],
    price: 1500,
    featured: true,
    specifications: {
      size: '24x24 inches',
      colors: ['Blue', 'Green', 'Gold'],
      material: 'Acrylic base with beads',
    },
    video: 'https://www.w3schools.com/html/mov_bbb.mp4', // Dummy video
  },
  {
    id: 'r2',
    title: 'Floral Mandala',
    categoryId: 'c1',
    description: 'Intricate floral patterns for daily decor.',
    longDescription: 'This floral mandala rangoli is designed to bring positive energy to your entrance. Easy to place and maintain.',
    images: [
      '/images/cat_rangoli.png',
    ],
    price: 800,
    specifications: {
      size: '18x18 inches',
      colors: ['Pink', 'White', 'Yellow'],
      material: 'Kundan stones on plastic',
    },
     video: 'https://www.w3schools.com/html/mov_bbb.mp4',
  },
  
  // WOOLEN MATS
  {
    id: 'w1',
    title: 'Sunflower Woolen Mat',
    categoryId: 'c2',
    description: 'Bright and soft sunflower shaped mat.',
    longDescription: 'Hand-knitted woolen mat in the shape of a sunflower. Adds a pop of color to any room and is super soft to touch.',
    images: [
        '/images/cat_woolen_mat.png'
    ],
    price: 1200,
    specifications: {
      size: '30 inch diameter',
      colors: ['Yellow', 'Brown'],
      material: 'Premium Wool',
    },
  },

  // HANDMADE GIFTS
  {
    id: 'g1',
    title: 'Custom Name Hoop',
    categoryId: 'c3',
    description: 'Embroidery hoop with personalized name.',
    longDescription: 'Beautiful embroidery hoop art customized with names and floral patterns. A perfect keepsake for birthdays and anniversaries.',
    images: [
      '/images/item_hoop.png',
      '/images/cat_gifts.png'
    ],
    price: 950,
    specifications: {
      size: '10 inch hoop',
      colors: ['Customizable'],
      material: 'Cotton Fabric, Wooden Hoop',
    },
  },

  // PORTRAITS
  {
    id: 'p1',
    title: 'Charcoal Sketch (A4)',
    categoryId: 'c4',
    description: 'Realistic charcoal sketch from your photo.',
    longDescription: 'Get a timeless charcoal sketch of your loved ones. Hand-drawn by expert artists using high-quality charcoal on acid-free paper.',
    images: [
      '/images/cat_portrait.png',
    ],
    price: 2000,
    specifications: {
      size: 'A4',
      colors: ['Black & White'],
      material: 'Charcoal on Paper',
    },
  },
];

export const REVIEWS: Review[] = [
  {
    id: 'rev1',
    author: 'Aditi Sharma',
    rating: 5,
    text: 'Absolutely in love with the rangoli! It made my Diwali decorations stand out. Highly recommended!',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2670&auto=format&fit=crop',
  },
  {
    id: 'rev2',
    author: 'Rahul Verma',
    rating: 5,
    text: 'The best portraits I have seen. The detailing is incredible. Gifted it to my wife and she loved it.',
     image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=2574&auto=format&fit=crop',
  },
  {
    id: 'rev3',
    author: 'Sneha Gupta',
    rating: 4,
    text: 'Beautiful woolen mats. Very soft and colorful. Delivery was also prompt.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=2576&auto=format&fit=crop',
  },
];
