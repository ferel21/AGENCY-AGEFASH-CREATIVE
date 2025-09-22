
import React from 'react';

interface PricingPlanProps {
  title: string;
  price: string;
  features: string[];
  popular?: boolean;
  buttonText: string;
}

const CheckIcon = () => (
  <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
  </svg>
);

const PricingCard: React.FC<PricingPlanProps> = ({ title, price, features, popular, buttonText }) => {
  const cardClasses = popular 
    ? "bg-gray-800 text-white border-gray-800 scale-105" 
    : "bg-white text-gray-800 border-gray-200";
  const buttonClasses = popular 
    ? "bg-white text-gray-800 hover:bg-gray-200"
    : "bg-gray-800 text-white hover:bg-gray-900";

  return (
    <div className={`relative border rounded-2xl p-8 flex flex-col transition-transform duration-300 ${cardClasses}`}>
      {popular && (
        <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-yellow-400 text-gray-800 text-xs font-bold px-3 py-1 rounded-full uppercase">Paling Populer</span>
      )}
      <h3 className="text-sm font-semibold uppercase tracking-wider mb-2">{title}</h3>
      <p className="text-5xl font-extrabold mb-6">{price}</p>
      <ul className="space-y-4 mb-8 flex-grow">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start">
            <CheckIcon />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <button className={`w-full font-semibold py-3 px-6 rounded-full transition-colors duration-300 ${buttonClasses}`}>
        {buttonText}
      </button>
    </div>
  );
};

const Pricing: React.FC = () => {
  const plans: PricingPlanProps[] = [
    {
      title: 'Starter Style',
      price: 'Rp 1.500.000',
      features: [
        '3 Desain Kaos Eksklusif',
        '5 Mockup Produk Profesional',
        'Setup Kampanye Iklan (Meta Ads)',
        'Konsultasi Strategi 1 Sesi'
      ],
      buttonText: 'Pilih Paket STARTER'
    },
    {
      title: 'Growth Collection',
      price: 'Rp 3.500.000',
      features: [
        '8 Desain Kaos Eksklusif',
        '12 Mockup Produk & Marketing Kit',
        'Manajemen Konten 2 Minggu',
        'Produksi 1 Konten Video',
        'Konsultasi Strategi 2 Sesi'
      ],
      popular: true,
      buttonText: 'Pilih Paket GROWTH'
    },
    {
      title: 'Runway Domination',
      price: 'Rp 7.000.000',
      features: [
        '15 Desain Kaos Eksklusif',
        '22 Mockup Produk & Marketing Kit',
        'Manajemen Iklan 1 Bulan Penuh',
        'Pembuatan lookbook (15 foto)',
        'Sesi Foto Produk (Opsional)',
        'Konsultasi & Reporting Bulanan'
      ],
      buttonText: 'Pilih Paket RUNWAY'
    }
  ];

  return (
    <section id="paket-harga" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Paket Kolaborasi Marketing & Visual</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Pilih paket yang paling sesuai dengan kebutuhan dan visi brand Anda. Kami siap membantu Anda bertumbuh.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
          {plans.map(plan => <PricingCard key={plan.title} {...plan} />)}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
