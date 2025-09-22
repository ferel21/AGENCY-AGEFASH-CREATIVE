
import React, { useState } from 'react';

const portfolioItems = [
  { id: 1, category: 'Desain Kaos', src: 'https://picsum.photos/500/500?random=3', alt: 'T-shirt design' },
  { id: 2, category: 'Fotografi', src: 'https://picsum.photos/500/500?random=4', alt: 'Woman shopping' },
  { id: 3, category: 'Mockup Produk', src: 'https://picsum.photos/500/500?random=5', alt: 'Sneakers' },
  { id: 4, category: 'Fotografi', src: 'https://picsum.photos/500/500?random=6', alt: 'Woman in blue coat' },
  { id: 5, category: 'Desain Kaos', src: 'https://picsum.photos/500/500?random=7', alt: 'Original t-shirt' },
  { id: 6, category: 'Kampanye Iklan', src: 'https://picsum.photos/500/500?random=8', alt: 'Clothes on a rack' },
  { id: 7, category: 'Desain Kaos', src: 'https://picsum.photos/500/500?random=9', alt: 'White t-shirt mockup' },
  { id: 8, category: 'Kampanye Iklan', src: 'https://picsum.photos/500/500?random=11', alt: 'Retail store interior' },
  { id: 9, category: 'Mockup Produk', src: 'https://picsum.photos/500/500?random=12', alt: 'Fashion accessories' },
  { id: 10, category: 'Fotografi', src: 'https://picsum.photos/500/500?random=13', alt: 'Woman in yellow hoodie' },
];

const categories = ['Semua', 'Desain Kaos', 'Kampanye Iklan', 'Mockup Produk', 'Fotografi'];

const Portfolio: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('Semua');

  const filteredItems = activeCategory === 'Semua'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === activeCategory);

  return (
    <section id="portfolio" className="py-20 bg-[#F9F7F5]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Inspirasi Gaya dari Kami</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Lihatlah hasil karya dan proyek yang telah kami selesaikan dengan bangga bersama klien kami.
          </p>
        </div>
        <div className="flex justify-center flex-wrap gap-3 mb-12">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-colors duration-300 ${
                activeCategory === category
                  ? 'bg-gray-800 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredItems.map(item => (
            <div key={item.id} className="group relative overflow-hidden rounded-2xl shadow-lg">
              <img src={item.src} alt={item.alt} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-500 flex items-end p-4">
                <p className="text-white font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-4 group-hover:translate-y-0">
                  {item.category}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
