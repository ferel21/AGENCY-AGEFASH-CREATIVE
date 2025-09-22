
import React, { useState } from 'react';

interface FaqItemProps {
  question: string;
  answer: string;
}

const faqs: FaqItemProps[] = [
  {
    question: 'Apa saja layanan utama yang ditawarkan oleh AGEFASH CREATIVE?',
    answer: 'Kami menawarkan layanan lengkap mulai dari desain grafis untuk kaos dan merchandise, pembuatan mockup produk, manajemen kampanye iklan digital (Meta Ads), hingga sesi foto produk dan konsultasi strategi branding secara keseluruhan.'
  },
  {
    question: 'Berapa lama waktu yang dibutuhkan untuk menyelesaikan satu proyek desain?',
    answer: 'Waktu penyelesaian bervariasi tergantung pada kompleksitas proyek. Proyek desain kaos sederhana bisa memakan waktu 3-5 hari kerja, sementara paket yang lebih komprehensif bisa memakan waktu 2-4 minggu.'
  },
  {
    question: 'Apakah saya bisa meminta revisi desain?',
    answer: 'Tentu saja. Setiap paket layanan kami mencakup sejumlah sesi revisi. Kami percaya pada kolaborasi dan akan bekerja sama dengan Anda sampai Anda puas dengan hasilnya.'
  },
  {
    question: 'Bagaimana proses pembayaran dilakukan?',
    answer: 'Kami menerapkan sistem pembayaran 50% di muka sebagai tanda jadi, dan 50% sisanya dilunasi setelah proyek selesai dan disetujui oleh Anda.'
  },
  {
    question: 'Apakah AGEFASH CREATIVE juga melayani produksi fisik kaos?',
    answer: 'Fokus utama kami adalah pada layanan desain dan marketing digital. Namun, kami memiliki jaringan partner produksi terpercaya dan dapat membantu mengkoordinasikan proses produksi jika diperlukan.'
  }
];

const FaqItem: React.FC<{ question: string; answer: string; }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200 py-6">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left text-lg font-semibold text-gray-800"
      >
        <span>{question}</span>
        <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-45' : 'rotate-0'}`}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
        </span>
      </button>
      <div
        className={`grid transition-all duration-500 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
      >
        <div className="overflow-hidden">
          <p className="pt-4 text-gray-600">{answer}</p>
        </div>
      </div>
    </div>
  );
};


const Faq: React.FC = () => {
  return (
    <section id="faq" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Pertanyaan yang Sering Diajukan</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Tidak menemukan jawaban yang Anda cari? Hubungi kami langsung.
          </p>
        </div>
        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <FaqItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
