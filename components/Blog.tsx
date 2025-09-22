
import React from 'react';

interface BlogPost {
  category: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
}

const posts: BlogPost[] = [
  {
    category: 'Desain',
    title: '5 Tren Desain Kaos yang Akan Mendominasi di 2024',
    excerpt: 'Tetap terdepan dalam persaingan dengan memahami tren desain yang akan datang. Dari grafis retro hingga minimalisme modern...',
    date: '15 Juli 2024',
    image: 'https://picsum.photos/600/400?random=18'
  },
  {
    category: 'Marketing',
    title: 'Rahasia Sukses Kampanye Iklan Meta untuk Brand Fashion',
    excerpt: 'Pelajari cara menargetkan audiens yang tepat, membuat visual yang menarik, dan mengoptimalkan anggaran iklan Anda di platform Meta.',
    date: '10 Juli 2024',
    image: 'https://picsum.photos/600/400?random=19'
  },
  {
    category: 'Branding',
    title: 'Pentingnya Mockup Produk yang Realistis untuk Penjualan',
    excerpt: 'Mockup bukan hanya soal visual, tapi soal meyakinkan pelanggan. Lihat bagaimana mockup berkualitas tinggi dapat meningkatkan konversi.',
    date: '5 Juli 2024',
    image: 'https://picsum.photos/600/400?random=20'
  }
];

const BlogCard: React.FC<BlogPost> = ({ category, title, excerpt, date, image }) => (
  <div className="bg-white rounded-2xl shadow-md overflow-hidden group hover:shadow-xl transition-shadow duration-300 flex flex-col">
    <div className="overflow-hidden">
        <img src={image} alt={title} className="w-full h-48 object-cover transform group-hover:scale-105 transition-transform duration-500" />
    </div>
    <div className="p-6 flex flex-col flex-grow">
      <p className="text-sm font-semibold text-yellow-600 mb-2">{category}</p>
      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 mb-4 flex-grow">{excerpt}</p>
      <div className="flex justify-between items-center text-sm text-gray-500 mt-auto">
        <span>{date}</span>
        <a href="#" className="font-semibold text-gray-800 hover:text-gray-900 flex items-center">
          Baca Selengkapnya
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
        </a>
      </div>
    </div>
  </div>
);

const Blog: React.FC = () => {
  return (
    <section id="blog" className="py-20 bg-[#F9F7F5]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Wawasan & Inspirasi</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Dapatkan tips, tren, dan studi kasus terbaru dari dunia branding dan fashion langsung dari tim kami.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {posts.map(post => <BlogCard key={post.title} {...post} />)}
        </div>
      </div>
    </section>
  );
};

export default Blog;
