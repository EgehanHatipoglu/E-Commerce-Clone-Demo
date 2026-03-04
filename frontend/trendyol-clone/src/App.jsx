import React, { useState } from 'react';
import Navbar from './components/Navbar/Navbar';
import SidebarFilter from './components/SidebarFilter/SidebarFilter';
import ProductCard from './components/ProductCard/ProductCard';
import './App.css';

// Using realistic high-quality placeholder images for clothes
const MOCK_PRODUCTS = [
  {
    id: 1,
    brand: 'Trendyol Man',
    title: 'Siyah Erkek Bisiklet Yaka T-Shirt',
    price: 149.99,
    oldPrice: 199.99,
    rating: 4.5,
    reviews: 12450,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 2,
    brand: 'DeFacto',
    title: 'Slim Fit Jean Pantolon - Açık Mavi',
    price: 349.99,
    rating: 4.2,
    reviews: 8320,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 3,
    brand: 'Koton',
    title: 'Erkek Ekose Desenli Gömlek',
    price: 249.99,
    oldPrice: 299.99,
    rating: 4.0,
    reviews: 3120,
    image: 'https://images.unsplash.com/photo-1596755094514-f87e32f85e2c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 4,
    brand: 'Mavi',
    title: 'Kapüşonlu Sweatshirt Siyah',
    price: 499.99,
    rating: 4.8,
    reviews: 9550,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 5,
    brand: 'Avva',
    title: 'Polo Yaka T-Shirt Beyaz',
    price: 199.99,
    oldPrice: 249.99,
    rating: 4.3,
    reviews: 2100,
    image: 'https://images.unsplash.com/photo-1618354691438-25af04c5119f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 6,
    brand: 'Colin\'s',
    title: 'Denim Ceket Koyu Mavi',
    price: 599.99,
    rating: 4.6,
    reviews: 4200,
    image: 'https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 7,
    brand: 'Altınyıldız Classics',
    title: 'Slim Fit Chino Pantolon Bej',
    price: 399.99,
    oldPrice: 499.99,
    rating: 4.7,
    reviews: 6300,
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 8,
    brand: 'Kiğılı',
    title: 'Erkek Triko Kazak Gri',
    price: 299.99,
    oldPrice: 399.99,
    rating: 4.4,
    reviews: 1850,
    image: 'https://images.unsplash.com/photo-1610652492500-dea05f8aa014?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 9,
    brand: 'Pull & Bear',
    title: 'Baskılı Oversize T-Shirt',
    price: 259.90,
    rating: 4.5,
    reviews: 5800,
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 10,
    brand: 'Zara',
    title: 'Dokulu Kumaş Ceket Haki',
    price: 1290.00,
    rating: 4.9,
    reviews: 1200,
    image: 'https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 11,
    brand: 'Mango Man',
    title: 'Keten Karişimli Gömlek Beyaz',
    price: 450.00,
    oldPrice: 600.00,
    rating: 4.1,
    reviews: 950,
    image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 12,
    brand: 'Jack & Jones',
    title: 'Basic V Yaka T-Shirt Lacivert',
    price: 189.90,
    rating: 4.4,
    reviews: 3400,
    image: 'https://images.unsplash.com/photo-1527719327859-c6ce80353573?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 13,
    brand: 'LC Waikiki',
    title: 'Jogger Eşofman Altı Siyah',
    price: 229.99,
    oldPrice: 279.99,
    rating: 4.6,
    reviews: 14500,
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 14,
    brand: 'Tommy Hilfiger',
    title: 'Logolu Sweatshirt Kırmızı',
    price: 1850.00,
    rating: 4.8,
    reviews: 210,
    image: 'https://images.unsplash.com/photo-1556821840-a353f5ba3fcf?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 15,
    brand: 'US Polo Assn',
    title: 'Polo Yaka T-Shirt Çizgili',
    price: 349.00,
    oldPrice: 499.00,
    rating: 4.5,
    reviews: 4200,
    image: 'https://images.unsplash.com/photo-1586363104862-3a5e222ee20ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 16,
    brand: 'Levi\'s',
    title: '501 Original Fit Erkek Jean',
    price: 1499.90,
    rating: 4.7,
    reviews: 8900,
    image: 'https://images.unsplash.com/photo-1475178626620-a4d074967452?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
  }
];

function App() {
  const [products] = useState(MOCK_PRODUCTS);

  return (
    <div className="app">
      <Navbar />

      <main className="main-content container">
        <div className="layout-grid">
          <SidebarFilter />

          <div className="products-container">
            <div className="product-grid">
              {products.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
