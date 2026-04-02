import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { products } from '../data/mockData';
import ProductCard from '../components/ProductCard';
import Header from '../components/Header';
import Footer from '../components/Footer';

const CategoryPage: React.FC = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [categoryId]);
  
  // Format categoryId like "lawn-collection" into a readable form
  const categoryName = categoryId
    ? categoryId.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
    : 'Category';

  const categoryProducts = products.filter(p => {
    if (categoryName === 'New Arrivals') return p.featured;
    if (categoryName === 'Sale') return !!p.originalPrice;
    
    // Check if category name words match
    const cNameLower = categoryName.toLowerCase();
    const pCatLower = p.category.toLowerCase();
    
    // Example: categoryId is "lawn-collection"
    return pCatLower.includes(cNameLower) || cNameLower.includes(pCatLower) ||
           (cNameLower.includes('chiffon') && pCatLower.includes('chiffon')) ||
           (cNameLower.includes('lawn') && pCatLower.includes('lawn')) ||
           (cNameLower.includes('casual') && pCatLower.includes('casual')) ||
           (cNameLower.includes('party') && pCatLower.includes('party')) ||
           (cNameLower.includes('formal') && pCatLower.includes('formal')) ||
           (cNameLower.includes('bridal') && pCatLower.includes('bridal'));
  });

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 min-h-[60vh]">
        <h1 className="text-4xl font-playfair font-bold text-gray-900 mb-8">{categoryName}</h1>
        {categoryProducts.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {categoryProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="text-gray-600 font-inter">No products found for this category at the moment.</p>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default CategoryPage;
