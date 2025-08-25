import { Product } from '@/types/product';
import headphonesImg from '@/assets/headphones.jpg';
import smartwatchImg from '@/assets/smartwatch.jpg';
import laptopImg from '@/assets/laptop.jpg';
import smartphoneImg from '@/assets/smartphone.jpg';
import keyboardImg from '@/assets/keyboard.jpg';
import mouseImg from '@/assets/mouse.jpg';

export const products: Product[] = [
  {
    id: '1',
    name: 'Premium Wireless Headphones',
    description: 'Experience crystal-clear audio with active noise cancellation and 30-hour battery life.',
    price: 299.99,
    originalPrice: 349.99,
    image: headphonesImg,
    category: 'Audio',
    rating: 4.8,
    reviewCount: 2847,
    inStock: true,
    features: ['Active Noise Cancellation', '30-hour battery', 'Wireless charging case', 'Hi-Res Audio']
  },
  {
    id: '2',
    name: 'Smart Fitness Watch',
    description: 'Track your health and fitness goals with advanced sensors and GPS functionality.',
    price: 399.99,
    image: smartwatchImg,
    category: 'Wearables',
    rating: 4.6,
    reviewCount: 1523,
    inStock: true,
    features: ['Heart rate monitor', 'GPS tracking', 'Water resistant', '7-day battery life']
  },
  {
    id: '3',
    name: 'Ultra-Portable Laptop',
    description: 'Powerful performance in a sleek, lightweight design perfect for work and creativity.',
    price: 1299.99,
    image: laptopImg,
    category: 'Computers',
    rating: 4.9,
    reviewCount: 892,
    inStock: true,
    features: ['Intel Core i7', '16GB RAM', '512GB SSD', '14-inch display']
  },
  {
    id: '4',
    name: 'Professional Smartphone',
    description: 'Capture life in stunning detail with advanced camera technology and all-day battery.',
    price: 899.99,
    originalPrice: 999.99,
    image: smartphoneImg,
    category: 'Mobile',
    rating: 4.7,
    reviewCount: 3241,
    inStock: true,
    features: ['108MP camera', '5G connectivity', 'Fast wireless charging', '256GB storage']
  },
  {
    id: '5',
    name: 'Gaming Mechanical Keyboard',
    description: 'Responsive mechanical switches with customizable RGB lighting for the ultimate gaming experience.',
    price: 149.99,
    image: keyboardImg,
    category: 'Gaming',
    rating: 4.5,
    reviewCount: 1876,
    inStock: true,
    features: ['Mechanical switches', 'RGB backlighting', 'Programmable keys', 'USB-C connection']
  },
  {
    id: '6',
    name: 'Wireless Gaming Mouse',
    description: 'Precision gaming with ultra-low latency wireless technology and ergonomic design.',
    price: 79.99,
    originalPrice: 99.99,
    image: mouseImg,
    category: 'Gaming',
    rating: 4.4,
    reviewCount: 2156,
    inStock: true,
    features: ['16000 DPI sensor', 'Wireless charging', 'Ergonomic design', 'Ultra-low latency']
  }
];

export const categories = [
  'All',
  'Audio',
  'Wearables', 
  'Computers',
  'Mobile',
  'Gaming'
];