import { faker } from '@faker-js/faker';
import { Product, Category } from '../types';

const authenticImages = [
  'https://images.unsplash.com/photo-1550617931-e17a7ac75908?q=80&w=600&auto=format&fit=crop', // 1
  'https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?q=80&w=600&auto=format&fit=crop', // 2
  'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=600&auto=format&fit=crop', // 3
  'https://images.unsplash.com/photo-1601614777598-f86a07f354ff?q=80&w=600&auto=format&fit=crop', // 4
  'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=600&auto=format&fit=crop', // 5
  'https://images.unsplash.com/photo-1610486027581-2a990bb7a783?q=80&w=600&auto=format&fit=crop', // 6
  'https://images.unsplash.com/photo-1618221195710-dd6b1424ff96?q=80&w=600&auto=format&fit=crop', // 7
  'https://images.unsplash.com/photo-1608228068998-58064b88de3a?q=80&w=600&auto=format&fit=crop', // 8
  
  // Extra images to ensure no duplicates for 20 products
  'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?q=80&w=600&auto=format&fit=crop', // 9
  'https://images.unsplash.com/photo-1631541909061-71e34ddf0bb5?q=80&w=600&auto=format&fit=crop', // 10
  'https://images.unsplash.com/photo-1623126749363-2f08af3cf1a8?q=80&w=600&auto=format&fit=crop', // 11
  'https://images.unsplash.com/photo-1613915617430-8ab0fd7c6baf?q=80&w=600&auto=format&fit=crop', // 12
  'https://images.unsplash.com/photo-1502716115624-b73ce9dc96f3?q=80&w=600&auto=format&fit=crop', // 13
  'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=600&auto=format&fit=crop', // 14
  'https://images.unsplash.com/photo-1584273143981-41c073dfe8f8?q=80&w=600&auto=format&fit=crop', // 15
  'https://images.unsplash.com/photo-1574847367335-51db3699ceb3?q=80&w=600&auto=format&fit=crop', // 16
  'https://images.unsplash.com/photo-1560243563-062bfc001d68?q=80&w=600&auto=format&fit=crop', // 17
  'https://images.unsplash.com/photo-1596783046200-a4df957cc142?q=80&w=600&auto=format&fit=crop', // 18
  'https://images.unsplash.com/photo-1576408220023-3bdf7b6eb4e0?q=80&w=600&auto=format&fit=crop', // 19
  'https://images.unsplash.com/photo-1601614838612-4c28fdb71ecb?q=80&w=600&auto=format&fit=crop'  // 20
];

export const categories: Category[] = [
  {
    id: '1',
    name: 'Lawn Suits',
    image: authenticImages[3],
    description: 'Premium quality lawn suits perfect for summer'
  },
  {
    id: '2',
    name: 'Chiffon Collection',
    image: authenticImages[4],
    description: 'Elegant chiffon dresses for special occasions'
  },
  {
    id: '3',
    name: 'Formal Wear',
    image: authenticImages[5],
    description: 'Sophisticated formal wear for professional occasions'
  },
  {
    id: '4',
    name: 'Bridal Collection',
    image: authenticImages[6],
    description: 'Exquisite bridal dresses for your special day'
  },
  {
    id: '5',
    name: 'Casual Wear',
    image: authenticImages[1],
    description: 'Comfortable and stylish casual dresses'
  },
  {
    id: '6',
    name: 'Party Wear',
    image: authenticImages[2],
    description: 'Glamorous party dresses to make you shine'
  }
];

const generateProducts = (): Product[] => {
  const products: Product[] = [];
  const productNames = [
    'Embroidered Lawn Suit',
    'Chiffon Party Dress',
    'Silk Formal Dress',
    'Cotton Casual Kurta',
    'Velvet Winter Dress',
    'Georgette Evening Gown',
    'Linen Summer Dress',
    'Organza Bridal Dress',
    'Crepe Casual Dress',
    'Satin Formal Suit'
  ];

  const colors = ['Maroon', 'Pink', 'Green', 'Blue', 'Black', 'White', 'Red', 'Purple', 'Yellow', 'Orange'];
  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

  for (let i = 0; i < 20; i++) {
    const price = faker.number.int({ min: 2000, max: 15000 });
    const originalPrice = faker.datatype.boolean() ? price + faker.number.int({ min: 500, max: 3000 }) : undefined;
    
    const mainImage = authenticImages[i % authenticImages.length];
    const secondImage = authenticImages[(i + 5) % authenticImages.length];
    const thirdImage = authenticImages[(i + 10) % authenticImages.length];
    
    products.push({
      id: faker.string.uuid(),
      name: `${productNames[i % productNames.length]} ${faker.color.human()}`,
      price: price,
      originalPrice: originalPrice,
      image: mainImage,
      images: [mainImage, secondImage, thirdImage],
      category: categories[i % categories.length].name,
      description: `Beautiful ${productNames[i % productNames.length].toLowerCase()} made with premium quality fabric. Perfect for special occasions and daily wear.`,
      sizes: sizes.slice(0, faker.number.int({ min: 3, max: 6 })),
      colors: colors.slice(0, faker.number.int({ min: 2, max: 5 })),
      inStock: faker.datatype.boolean(0.9),
      featured: faker.datatype.boolean(0.3),
      rating: faker.number.float({ min: 3.5, max: 5.0, fractionDigits: 1 }),
      reviews: faker.number.int({ min: 5, max: 150 })
    });
  }

  return products;
};

export const products = generateProducts();
export const featuredProducts = products.filter(p => p.featured);
