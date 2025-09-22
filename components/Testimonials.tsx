
import React, { useState } from 'react';

const testimonials = [
  {
    quote: 'Kerja sama dengan AGEFASH CREATIVE benar-benar mengubah cara kami memandang branding. Dari konsep hingga eksekusi, semuanya profesional dan hasilnya luar biasa. Brand kami sekarang jauh lebih kompetitif.',
    name: 'Ahmad Dhani',
    company: 'Founder, Local Pride Apparel',
    image: 'https://picsum.photos/400/400?random=14'
  },
  {
    quote: 'Desain kaosnya keren dan sesuai dengan target market kami. Proses revisi juga cepat dan mudah. Sangat direkomendasikan untuk brand streetwear baru.',
    name: 'Andi Wijaya',
    company: 'Owner, Streetwear Inc.',
    image: 'https://picsum.photos/400/400?random=15'
  },
  {
    quote: 'Manajemen Iklan Meta Ads yang mereka lakukan sangat efektif, ROI kami meningkat 200% dalam sebulan. Tim yang sangat data-driven dan kreatif.',
    name: 'Sari Pertiwi',
    company: 'Manager, Daily Fashion',
    image: 'https://picsum.photos/400/400?random=16'
  },
   {
    quote: 'Mockup produk yang diberikan sangat realistis dan membantu kami dalam presentasi ke calon distributor. Kualitasnya top-notch!',
    name: 'Budi Santoso',
    company: 'Founder, Kids Wear',
    image: 'https://picsum.photos/400/400?random=17'
  }
];

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1));
  };

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1));
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section id="testimoni" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8">
            <div className="md:w-1/3 flex-shrink-0">
              <img src={currentTestimonial.image} alt={currentTestimonial.name} className="w-48 h-48 md:w-full md:h-auto object-cover rounded-2xl mx-auto" />
            </div>
            <div className="relative md:w-2/3 text-center md:text-left">
              <svg className="absolute top-0 left-0 w-16 h-16 text-gray-100 transform -translate-x-4 -translate-y-4" fill="currentColor" viewBox="0 0 32 32">
                <path d="M9.333 22.667h-5.333v-10.667h10.667v10.667h-5.333zM28 22.667h-5.333v-10.667h10.667v10.667h-5.333z"></path>
              </svg>
              <p className="text-xl md:text-2xl italic text-gray-700 mb-6 relative z-10">"{currentTestimonial.quote}"</p>
              <p className="font-bold text-gray-900">{currentTestimonial.name}</p>
              <p className="text-gray-500">{currentTestimonial.company}</p>
              <div className="absolute -bottom-4 right-0 flex gap-2">
                <button onClick={prevTestimonial} className="bg-gray-100 hover:bg-gray-200 text-gray-800 p-2 rounded-full transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                </button>
                <button onClick={nextTestimonial} className="bg-gray-100 hover:bg-gray-200 text-gray-800 p-2 rounded-full transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
