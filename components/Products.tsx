
import React, { useState } from 'react';

interface Product {
  id: number;
  name: string;
  brand?: string;
  description: string;
  image: string;
  price: string;
  stock: number;
}

const products: Product[] = [
  {
    id: 1,
    name: 'Classic Denim Jacket',
    brand: 'AGEFASH Denim Co.',
    description: 'Jaket denim serbaguna dengan potongan modern, cocok untuk segala suasana. Terbuat dari bahan katun berkualitas tinggi yang nyaman dan tahan lama.',
    image: 'https://images.unsplash.com/photo-1604176354204-9268737828e4?q=80&w=600&h=800&auto=format&fit=crop&ixlib=rb-4.0.3',
    price: 'Rp 499.000',
    stock: 50,
  },
  {
    id: 2,
    name: 'Urban Graphic Tee',
    brand: 'Street Vibe',
    description: 'Kaos katun premium dengan sablon grafis eksklusif. Desain yang berani dan modern untuk mengekspresikan gaya urban Anda.',
    image: 'https://picsum.photos/600/800?random=22',
    price: 'Rp 189.000',
    stock: 120,
  },
  {
    id: 3,
    name: 'Comfort Cargo Pants',
    brand: 'Urban Explorer',
    description: 'Celana kargo fungsional dengan banyak kantong. Terbuat dari bahan ripstop yang ringan namun kuat, ideal untuk aktivitas sehari-hari.',
    image: 'https://picsum.photos/600/800?random=23',
    price: 'Rp 350.000',
    stock: 75,
  },
  {
    id: 4,
    name: 'Minimalist Hoodie',
    brand: 'Simple Wear',
    description: 'Hoodie pullover dengan desain minimalis tanpa logo. Bahan fleece yang lembut memberikan kehangatan dan kenyamanan maksimal.',
    image: 'https://picsum.photos/600/800?random=24',
    price: 'Rp 299.000',
    stock: 0,
  },
];

const Products: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const openModal = (product: Product) => {
    setSelectedProduct(product);
  };

  const closeModal = () => {
    setSelectedProduct(null);
  };

  return (
    <section id="produk" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Jelajahi Koleksi Kami</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Temukan produk unggulan yang kami desain dengan penuh semangat dan kreativitas.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer" onClick={() => openModal(product)}>
              <div className="overflow-hidden rounded-2xl mb-4 shadow-md">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-auto aspect-[3/4] object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              {product.brand && <p className="text-sm text-gray-500 mb-1">{product.brand}</p>}
              <h3 className="text-lg font-bold text-gray-800">{product.name}</h3>
              <p className="text-md text-gray-600">{product.price}</p>
            </div>
          ))}
        </div>
      </div>

      {selectedProduct && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4 transition-opacity duration-300"
          onClick={closeModal}
        >
          <div 
            className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col md:flex-row transform transition-transform duration-300 scale-95"
            onClick={(e) => e.stopPropagation()}
            style={{ animation: 'modal-appear 0.3s forwards' }}
          >
            <div className="md:w-1/2">
              <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none" />
            </div>
            <div className="md:w-1/2 p-8 flex flex-col">
              <div className="flex justify-between items-start mb-1">
                  <h2 className="text-3xl font-bold text-gray-900">{selectedProduct.name}</h2>
                  <button onClick={closeModal} className="text-gray-400 hover:text-gray-600 -mt-2 -mr-2 p-2 rounded-full">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                  </button>
              </div>
              {selectedProduct.brand && <p className="text-md text-gray-500 mb-4">{selectedProduct.brand}</p>}
              <p className="text-2xl font-bold text-gray-800 mb-4">{selectedProduct.price}</p>
              <p className="text-gray-600 mb-6 flex-grow">{selectedProduct.description}</p>
              <div className="mb-6">
                <span className={`inline-block px-3 py-1 text-sm font-semibold rounded-full ${selectedProduct.stock > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    Stok: {selectedProduct.stock > 0 ? selectedProduct.stock : 'Habis'}
                </span>
              </div>
              <button className="w-full bg-gray-800 text-white font-semibold py-3 px-6 rounded-full hover:bg-gray-900 transition-colors duration-300 disabled:bg-gray-400" disabled={selectedProduct.stock === 0}>
                {selectedProduct.stock > 0 ? 'Hubungi untuk Pesan' : 'Stok Habis'}
              </button>
            </div>
          </div>
        </div>
      )}
      <style>
        {`
          @keyframes modal-appear {
            from { transform: scale(0.95); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
          }
        `}
      </style>
    </section>
  );
};

export default Products;
