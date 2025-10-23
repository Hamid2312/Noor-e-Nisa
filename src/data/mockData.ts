import { faker } from '@faker-js/faker';
import { Product, Category } from '../types';

export const categories: Category[] = [
  {
    id: '1',
    name: 'Lawn Suits',
    image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=500&h=600&fit=crop',
    description: 'Premium quality lawn suits perfect for summer'
  },
  {
    id: '2',
    name: 'Chiffon Collection',
    image: 'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=500&h=600&fit=crop',
    description: 'Elegant chiffon dresses for special occasions'
  },
  {
    id: '3',
    name: 'Formal Wear',
    image: 'https://images.unsplash.com/photo-1566479179817-c8369c9b0d33?w=500&h=600&fit=crop',
    description: 'Sophisticated formal wear for professional occasions'
  },
  {
    id: '4',
    name: 'Bridal Collection',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=600&fit=crop',
    description: 'Exquisite bridal dresses for your special day'
  },
  {
    id: '5',
    name: 'Casual Wear',
    image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=500&h=600&fit=crop',
    description: 'Comfortable and stylish casual dresses'
  },
  {
    id: '6',
    name: 'Party Wear',
    image: 'https://images.unsplash.com/photo-1582119394485-3146bfb36c4c?w=500&h=600&fit=crop',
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
    
    products.push({
      id: faker.string.uuid(),
      name: `${productNames[i % productNames.length]} ${faker.color.human()}`,
      price: price,
      originalPrice: originalPrice,
      image: `https://images.unsplash.com/photo-${1583391733956 + i}?w=400&h=500&fit=crop`,
      images: [
        `https://images.unsplash.com/photo-${1583391733956 + i}?w=400&h=500&fit=crop`,
        `https://images.unsplash.com/photo-${1594736797933 + i}?w=400&h=500&fit=crop`,
        `https://images.unsplash.com/photo-${1566479179817 + i}?w=400&h=500&fit=crop`
      ],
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
