import React from 'react';

// fix: Cannot find namespace 'JSX'. Replaced JSX.Element with React.ReactElement.
const StrategyCard: React.FC<{ title: string; description: string; icon: React.ReactElement }> = ({ title, description, icon }) => (
    <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300">
        <div className="flex items-center mb-4">
            <div className="bg-gray-800 text-white p-3 rounded-full mr-4">
                {icon}
            </div>
            <h4 className="text-xl font-bold text-gray-900">{title}</h4>
        </div>
        <p className="text-gray-600">{description}</p>
    </div>
);

const ProductManagement: React.FC = () => {
    return (
        <section id="product-management" className="py-20 bg-[#F9F7F5]">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Desain Manajemen Produk & Katalog Digital</h2>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                        Sebuah solusi komprehensif untuk e-commerce yang kami rancang untuk mengelola dan menampilkan produk Anda secara efektif dan menarik.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
                    <div>
                        <h3 className="text-3xl font-bold text-gray-900 mb-6">Elemen Kunci Katalog Digital</h3>
                        <p className="text-gray-600 mb-8">
                            Fondasi dari setiap katalog digital yang sukses adalah data produk yang terstruktur dengan baik. Kami memastikan setiap elemen dioptimalkan untuk pengalaman pengguna dan konversi.
                        </p>
                        <div className="space-y-4">
                            {['Nama Produk', 'Deskripsi Produk', 'Gambar Produk', 'Harga Produk', 'Stok Produk'].map((item) => (
                                <div key={item} className="flex items-center">
                                    <svg className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                    <span className="text-gray-700 font-medium">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-lg">
                         <img src="https://picsum.photos/500/350?random=10" alt="Product" className="w-full h-48 object-cover rounded-lg mb-4"/>
                         <h4 className="text-xl font-bold text-gray-800">Classic Denim Jacket</h4>
                         <p className="text-gray-500 text-sm mt-1 mb-3">Jaket denim serbaguna dengan potongan modern, cocok untuk segala suasana. Terbuat dari bahan katun berkualitas tinggi.</p>
                         <div className="flex justify-between items-center">
                            <p className="text-2xl font-bold text-gray-900">Rp 499.000</p>
                            <span className="bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full">Stok: 50</span>
                         </div>
                    </div>
                </div>

                <div>
                    <h3 className="text-3xl font-bold text-gray-900 mb-10 text-center">Strategi Pengembangan Katalog</h3>
                    <div className="grid md:grid-cols-3 gap-8">
                        <StrategyCard 
                            title="Display Produk & Visual"
                            description="Menggunakan gambar resolusi tinggi, video produk 360°, dan layout yang konsisten untuk menciptakan etalase digital yang menarik dan membangun kepercayaan pelanggan."
                            icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>}
                        />
                        <StrategyCard 
                            title="Bundling & Penawaran"
                            description="Menciptakan paket produk komplementer (misal: 'Starter Kit') atau penawaran 'beli 2 gratis 1' untuk meningkatkan nilai pesanan rata-rata dan memperkenalkan produk baru."
                            icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>}
                        />
                        <StrategyCard 
                            title="SEO untuk Katalog"
                            description="Mengoptimalkan nama produk, deskripsi, dan URL dengan kata kunci relevan. Menggunakan data terstruktur (Schema) agar produk tampil menonjol di hasil pencarian Google."
                            icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProductManagement;